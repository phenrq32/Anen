import { createHmac } from "node:crypto";
import { describe, expect, it, vi } from "vitest";

vi.mock("server-only", () => ({}));
const { formEncode, stripeAction, verifyStripeWebhook } = await import("./stripe");

const secret = "whsec_test_abc";
const sign = (payload: string, t: number, s = secret) => `t=${t},v1=${createHmac("sha256", s).update(`${t}.${payload}`).digest("hex")}`;

describe("Stripe", () => {
  it("codifica o pedido como a API espera", () => {
    expect(formEncode({ mode: "subscription", line_items: [{ price_data: { currency: "eur", recurring: { interval: "month" } } }] }).join("&")).toBe(
      "mode=subscription&line_items%5B0%5D%5Bprice_data%5D%5Bcurrency%5D=eur&line_items%5B0%5D%5Bprice_data%5D%5Brecurring%5D%5Binterval%5D=month",
    );
  });

  it("aceita só webhooks com assinatura válida e recente", () => {
    const body = JSON.stringify({ id: "evt_1", type: "x", data: { object: {} } });
    const now = 1_800_000_000;
    expect(verifyStripeWebhook(body, sign(body, now), secret, now)?.id).toBe("evt_1");
    expect(verifyStripeWebhook(body, sign(body, now, "outro"), secret, now)).toBeNull();
    expect(verifyStripeWebhook(body, sign(body, now - 1000), secret, now)).toBeNull();
    expect(verifyStripeWebhook(`${body} `, sign(body, now), secret, now)).toBeNull();
    expect(verifyStripeWebhook(body, null, secret, now)).toBeNull();
  });

  it("checkout pago → ativar; não pago ou sem pedido → ignorar", () => {
    const ok = stripeAction({
      id: "e",
      type: "checkout.session.completed",
      data: { object: { id: "cs_1", mode: "subscription", payment_status: "paid", client_reference_id: "anen-ABC", amount_total: 399, customer: "cus_1", subscription: "sub_1" } },
    });
    expect(ok).toEqual({ kind: "paid", orderNsu: "anen-ABC", paidMinor: 399, ref: "cs_1", customer: "cus_1", subscription: "sub_1" });
    expect(stripeAction({ id: "e", type: "checkout.session.completed", data: { object: { mode: "subscription", payment_status: "unpaid" } } }).kind).toBe("ignore");
  });

  it("renovação: só faturas de ciclo, com o fim do período da linha", () => {
    const r = stripeAction({
      id: "e",
      type: "invoice.paid",
      data: { object: { billing_reason: "subscription_cycle", subscription: "sub_1", lines: { data: [{ period: { end: 1_800_000_000 } }] } } },
    });
    expect(r).toEqual({ kind: "renewed", subscription: "sub_1", periodEnd: new Date(1_800_000_000_000).toISOString() });
    expect(stripeAction({ id: "e", type: "invoice.paid", data: { object: { billing_reason: "subscription_create" } } }).kind).toBe("ignore");
  });

  it("cancelamento: no fim do período ou já terminado", () => {
    expect(stripeAction({ id: "e", type: "customer.subscription.updated", data: { object: { id: "sub_1", cancel_at_period_end: true, cancel_at: 1_800_000_000 } } })).toEqual({
      kind: "ended",
      subscription: "sub_1",
      endsAt: new Date(1_800_000_000_000).toISOString(),
    });
    expect(stripeAction({ id: "e", type: "customer.subscription.deleted", data: { object: { id: "sub_1", ended_at: 1_700_000_000 } } }).kind).toBe("ended");
  });
});
