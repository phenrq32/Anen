"use server";

import { redirect } from "next/navigation";
import { format } from "@anen/i18n";
import { getPublicEnv } from "@/lib/env";
import { errorMessage } from "@/lib/errors";
import { formString, type FormState } from "@/lib/form";
import { getI18n } from "@/lib/i18n";
import { can, requireOnboardedSession } from "@/lib/session";
import { createStripeCheckout, createStripePortal, stripeConfigured } from "@/lib/stripe";
import { guardWorkspace } from "@/lib/workspace-guard";

/** Assinatura pelo Stripe (EUR ou BRL): cria o pedido ao preço da base de dados e abre o Stripe Checkout. */
export async function startStripeCheckoutAction(_: FormState, formData: FormData): Promise<FormState> {
  await guardWorkspace(formData);
  const { m, locale } = await getI18n();
  const session = await requireOnboardedSession();
  const plan = formString(formData, "plan");
  const months = Number(formString(formData, "months"));
  const currency = formString(formData, "currency");
  if (!["pro", "max"].includes(plan) || (months !== 1 && months !== 12) || (currency !== "EUR" && currency !== "BRL")) {
    return { status: "error", message: m.errors.generic };
  }
  if (session.active && !can(session.active, "organization.update")) return { status: "error", message: m.billing.orgOwnersOnly };
  const env = getPublicEnv();
  if (!stripeConfigured() || !env) return { status: "error", message: m.billing.unavailable };
  const org = session.active?.organization.id ?? null;

  // Já com assinatura ativa no Stripe: muda-se no portal (evita duas cobranças).
  const current = await currentStripeCustomer(session, org);
  if (current?.subscription) return { status: "error", message: m.billing.manageHint };

  const { data, error } = await session.supabase.rpc("create_billing_order", { p_org: org, p_plan: plan, p_months: months, p_currency: currency, p_provider: "stripe" });
  const order = data?.[0];
  if (error || !order) return { status: "error", message: errorMessage(m, error) };
  const url = await createStripeCheckout({
    orderNsu: order.order_nsu,
    currency,
    amountMinor: BigInt(order.amount_minor),
    months,
    productName: format(m.billing.checkoutItem, { plan: plan === "max" ? "Max" : "Pro", months }),
    customerEmail: session.user.email ?? "",
    customerId: current?.customer ?? null,
    locale: locale === "pt-BR" ? "pt-BR" : "pt",
    successUrl: `${env.siteUrl}/planos/obrigado?pedido=${order.order_nsu}`,
    cancelUrl: `${env.siteUrl}/planos`,
  });
  if (!url) return { status: "error", message: m.billing.checkoutFailed };
  redirect(url);
}

/** Portal do cliente do Stripe (cartão, faturas, mudar de plano, cancelar). */
export async function openStripePortalAction(_: FormState, formData: FormData): Promise<FormState> {
  await guardWorkspace(formData);
  const { m } = await getI18n();
  const session = await requireOnboardedSession();
  if (session.active && !can(session.active, "organization.update")) return { status: "error", message: m.billing.orgOwnersOnly };
  const env = getPublicEnv();
  if (!stripeConfigured() || !env) return { status: "error", message: m.billing.unavailable };
  const current = await currentStripeCustomer(session, session.active?.organization.id ?? null);
  if (!current?.customer) return { status: "error", message: m.billing.portalFailed };
  const url = await createStripePortal(current.customer, `${env.siteUrl}/planos`);
  if (!url) return { status: "error", message: m.billing.portalFailed };
  redirect(url);
}

async function currentStripeCustomer(session: Awaited<ReturnType<typeof requireOnboardedSession>>, org: string | null) {
  const q = session.supabase.from("subscriptions").select("stripe_customer_id, stripe_subscription_id, current_period_end").eq("status", "active").not("stripe_customer_id", "is", null);
  const { data } = await (org ? q.eq("organization_id", org) : q.eq("owner_user_id", session.user.id)).order("created_at", { ascending: false }).limit(1);
  const row = data?.[0];
  if (!row?.stripe_customer_id) return null;
  const live = !row.current_period_end || Date.parse(row.current_period_end) > Date.now();
  return { customer: row.stripe_customer_id, subscription: live ? row.stripe_subscription_id : null };
}
