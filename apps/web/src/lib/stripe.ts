import "server-only";
import { createHmac, timingSafeEqual } from "node:crypto";

/**
 * Stripe (assinaturas em EUR e BRL), sem SDK: a API REST com form-encoding e a verificação da assinatura dos webhooks
 * (cabeçalho Stripe-Signature, HMAC-SHA256 de "timestamp.corpo"). Chaves só no servidor:
 * STRIPE_SECRET_KEY e STRIPE_WEBHOOK_SECRET. Sem chaves, a ANEN diz que o pagamento não está disponível.
 */
const API = "https://api.stripe.com/v1";
const TOLERANCE_SECONDS = 300;

export function stripeConfigured(): boolean {
  return Boolean(process.env.STRIPE_SECRET_KEY && process.env.STRIPE_WEBHOOK_SECRET && process.env.BILLING_SECRET);
}

/** { a: { b: [1, 2] } } → "a[b][0]=1&a[b][1]=2" (formato da API do Stripe). */
export function formEncode(value: unknown, prefix = ""): string[] {
  if (value === undefined || value === null) return [];
  if (Array.isArray(value)) return value.flatMap((v, i) => formEncode(v, `${prefix}[${i}]`));
  if (typeof value === "object") {
    return Object.entries(value as Record<string, unknown>).flatMap(([k, v]) => formEncode(v, prefix ? `${prefix}[${k}]` : k));
  }
  return [`${encodeURIComponent(prefix)}=${encodeURIComponent(String(value))}`];
}

async function stripe<T>(method: "GET" | "POST", path: string, body?: Record<string, unknown>, fetchImpl: typeof fetch = fetch): Promise<T | null> {
  const key = process.env.STRIPE_SECRET_KEY;
  if (!key) return null;
  const res = await fetchImpl(`${API}${path}`, {
    method,
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/x-www-form-urlencoded" },
    ...(body ? { body: formEncode(body).join("&") } : {}),
    signal: AbortSignal.timeout(15_000),
  }).catch(() => null);
  if (!res || !res.ok) return null;
  return (await res.json()) as T;
}

export async function createStripeCheckout(input: {
  orderNsu: string;
  currency: "EUR" | "BRL";
  amountMinor: bigint;
  months: 1 | 12;
  productName: string;
  customerEmail: string;
  customerId: string | null;
  locale: "pt" | "pt-BR";
  successUrl: string;
  cancelUrl: string;
}): Promise<string | null> {
  const session = await stripe<{ url?: string }>("POST", "/checkout/sessions", {
    mode: "subscription",
    client_reference_id: input.orderNsu,
    ...(input.customerId ? { customer: input.customerId } : { customer_email: input.customerEmail }),
    locale: input.locale,
    success_url: input.successUrl,
    cancel_url: input.cancelUrl,
    line_items: [
      {
        quantity: 1,
        price_data: {
          currency: input.currency.toLowerCase(),
          unit_amount: input.amountMinor.toString(),
          recurring: { interval: input.months === 12 ? "year" : "month" },
          product_data: { name: input.productName },
        },
      },
    ],
    metadata: { order_nsu: input.orderNsu },
    subscription_data: { metadata: { order_nsu: input.orderNsu } },
  });
  return session?.url ?? null;
}

/** Portal do cliente do Stripe: mudar o cartão, ver faturas, cancelar. */
export async function createStripePortal(customerId: string, returnUrl: string): Promise<string | null> {
  const s = await stripe<{ url?: string }>("POST", "/billing_portal/sessions", { customer: customerId, return_url: returnUrl });
  return s?.url ?? null;
}

/** Fim do período em curso (as versões recentes da API põem-no no item da subscrição). */
export async function stripeSubscriptionPeriodEnd(subscriptionId: string): Promise<string | null> {
  const s = await stripe<{ current_period_end?: number; items?: { data?: { current_period_end?: number }[] } }>(
    "GET",
    `/subscriptions/${encodeURIComponent(subscriptionId)}`,
  );
  const end = s?.items?.data?.[0]?.current_period_end ?? s?.current_period_end;
  return end ? new Date(end * 1000).toISOString() : null;
}

/** Verifica a assinatura do webhook. Devolve o evento ou null (assinatura inválida, expirada ou corpo inválido). */
export function verifyStripeWebhook(payload: string, header: string | null, secret: string, nowSeconds = Math.floor(Date.now() / 1000)): StripeEvent | null {
  if (!header || !secret) return null;
  const parts = header.split(",").map((p) => p.split("=") as [string, string]);
  const t = Number(parts.find(([k]) => k === "t")?.[1]);
  const signatures = parts.filter(([k]) => k === "v1").map(([, v]) => v);
  if (!Number.isFinite(t) || signatures.length === 0 || Math.abs(nowSeconds - t) > TOLERANCE_SECONDS) return null;
  const expected = createHmac("sha256", secret).update(`${t}.${payload}`, "utf8").digest();
  const ok = signatures.some((s) => {
    const got = Buffer.from(s, "hex");
    return got.length === expected.length && timingSafeEqual(got, expected);
  });
  if (!ok) return null;
  try {
    return JSON.parse(payload) as StripeEvent;
  } catch {
    return null;
  }
}

export interface StripeEvent {
  id: string;
  type: string;
  data: { object: Record<string, unknown> };
}

/** O que fazer com um evento (puro, para testar): ativar, renovar, terminar ou ignorar. */
export type StripeAction =
  | { kind: "paid"; orderNsu: string; paidMinor: number; ref: string; customer: string; subscription: string }
  | { kind: "renewed"; subscription: string; periodEnd: string }
  | { kind: "ended"; subscription: string; endsAt: string }
  | { kind: "ignore" };

const str = (v: unknown) => (typeof v === "string" ? v : "");
const num = (v: unknown) => (typeof v === "number" ? v : null);

export function stripeAction(event: StripeEvent): StripeAction {
  const o = event.data.object;
  if (event.type === "checkout.session.completed" || event.type === "checkout.session.async_payment_succeeded") {
    if (str(o.mode) !== "subscription" || str(o.payment_status) !== "paid") return { kind: "ignore" };
    const meta = (o.metadata ?? {}) as Record<string, unknown>;
    const orderNsu = str(o.client_reference_id) || str(meta.order_nsu);
    const paidMinor = num(o.amount_total);
    if (!orderNsu || paidMinor === null || !str(o.subscription) || !str(o.customer)) return { kind: "ignore" };
    return { kind: "paid", orderNsu, paidMinor, ref: str(o.id), customer: str(o.customer), subscription: str(o.subscription) };
  }
  if (event.type === "invoice.paid") {
    // A primeira fatura chega também, mas a ativação é feita pelo checkout; aqui só as renovações.
    if (str(o.billing_reason) !== "subscription_cycle") return { kind: "ignore" };
    const sub = str(o.subscription) || str(((o.parent as Record<string, unknown> | undefined)?.subscription_details as Record<string, unknown> | undefined)?.subscription);
    const lines = ((o.lines as { data?: { period?: { end?: number } }[] } | undefined)?.data ?? []) as { period?: { end?: number } }[];
    const end = lines.map((l) => l.period?.end ?? 0).reduce((a, b) => Math.max(a, b), 0);
    if (!sub || !end) return { kind: "ignore" };
    return { kind: "renewed", subscription: sub, periodEnd: new Date(end * 1000).toISOString() };
  }
  if (event.type === "customer.subscription.deleted") {
    const end = num(o.ended_at) ?? num(o.canceled_at) ?? Math.floor(Date.now() / 1000);
    return { kind: "ended", subscription: str(o.id), endsAt: new Date(end * 1000).toISOString() };
  }
  if (event.type === "customer.subscription.updated" && o.cancel_at_period_end === true) {
    const items = (o.items as { data?: { current_period_end?: number }[] } | undefined)?.data ?? [];
    const end = num(o.cancel_at) ?? items[0]?.current_period_end ?? num(o.current_period_end);
    if (!end) return { kind: "ignore" };
    return { kind: "ended", subscription: str(o.id), endsAt: new Date(end * 1000).toISOString() };
  }
  return { kind: "ignore" };
}
