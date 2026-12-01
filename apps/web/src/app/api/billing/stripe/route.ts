import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import { getPublicEnv } from "@/lib/env";
import { stripeAction, stripeSubscriptionPeriodEnd, verifyStripeWebhook } from "@/lib/stripe";

/**
 * Webhook do Stripe. Só se aceita com a assinatura válida (STRIPE_WEBHOOK_SECRET); a base de dados exige ainda o
 * segredo da cobrança (BILLING_SECRET) e confirma que o valor pago cobre o preço do pedido.
 * Eventos: checkout.session.completed, invoice.paid, customer.subscription.updated e customer.subscription.deleted.
 */
export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;
  const billingSecret = process.env.BILLING_SECRET;
  const env = getPublicEnv();
  if (!webhookSecret || !billingSecret || !env) return NextResponse.json({ error: "unavailable" }, { status: 503 });

  const payload = await request.text();
  const event = verifyStripeWebhook(payload, request.headers.get("stripe-signature"), webhookSecret);
  if (!event) return NextResponse.json({ error: "invalid_signature" }, { status: 400 });

  const action = stripeAction(event);
  if (action.kind === "ignore") return NextResponse.json({ result: "ignored" });

  const db = createClient(env.supabaseUrl, env.supabaseKey, { auth: { persistSession: false, autoRefreshToken: false } });
  let call;
  if (action.kind === "paid") {
    const periodEnd = await stripeSubscriptionPeriodEnd(action.subscription);
    call = await db.rpc("billing_stripe_paid", {
      p_secret: billingSecret,
      p_order_nsu: action.orderNsu,
      p_paid_minor: action.paidMinor,
      p_ref: action.ref.slice(0, 200),
      p_customer: action.customer,
      p_subscription: action.subscription,
      p_period_end: periodEnd,
    });
  } else if (action.kind === "renewed") {
    call = await db.rpc("billing_stripe_renewed", { p_secret: billingSecret, p_subscription: action.subscription, p_period_end: action.periodEnd });
  } else {
    call = await db.rpc("billing_stripe_ended", { p_secret: billingSecret, p_subscription: action.subscription, p_ends_at: action.endsAt });
  }
  // Erro na base de dados: 500 para o Stripe tentar de novo mais tarde.
  if (call.error) return NextResponse.json({ error: "db" }, { status: 500 });
  return NextResponse.json({ result: call.data });
}
