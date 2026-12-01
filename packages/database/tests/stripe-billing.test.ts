import { beforeAll, describe, expect, it } from "vitest";
import type { PGlite, Transaction } from "@electric-sql/pglite";
import { asUser, createTestDatabase, createUser } from "../src/index";

// Assinaturas com Stripe em EUR e BRL (migration 3700).
let db: PGlite;
let ana: string;
let bia: string;
let secret: string;
const one = async <T>(tx: Transaction, sql: string, params: unknown[] = []): Promise<T> => (await tx.query<T>(sql, params)).rows[0] as T;
type Order = { id: string; order_nsu: string; amount_minor: number; currency_code: string };
const order = (user: string, plan: string, months: number, currency: string) =>
  asUser(db, user, (tx) => one<Order>(tx, `select * from public.create_billing_order(null, $1, $2, $3, 'stripe')`, [plan, months, currency]));
const paid = (nsu: string, amount: number, sub = "sub_ABC123", end = "2027-01-01T00:00:00Z", s = secret) =>
  asUser(db, null, (tx) =>
    one<{ r: string }>(tx, `select public.billing_stripe_paid($1, $2, $3, 'cs_test_1', 'cus_XYZ789', $4, $5::timestamptz) as r`, [s, nsu, amount, sub, end]),
  );
const active = (user: string) =>
  db.query<{ plan_key: string; end: string; sub: string | null; cus: string | null; status: string }>(
    `select plan_key, current_period_end::text as end, stripe_subscription_id as sub, stripe_customer_id as cus, status from public.subscriptions where owner_user_id = $1 order by created_at desc limit 1`,
    [user],
  );

beforeAll(async () => {
  db = await createTestDatabase();
  ana = await createUser(db, "ana@stripe.pt");
  bia = await createUser(db, "bia@stripe.br");
  secret = (await db.query<{ value: string }>(`select value from private.app_secrets where key = 'billing'`)).rows[0]!.value;
});

describe("Stripe", () => {
  it("pedidos em EUR e BRL ao preço da tabela; outras moedas recusadas", async () => {
    expect((await order(ana, "pro", 1, "EUR")).amount_minor).toBe(399);
    expect((await order(bia, "max", 12, "BRL")).amount_minor).toBe(29900);
    await expect(order(ana, "pro", 1, "USD")).rejects.toThrow(/plan_invalid/);
  });

  it("o pagamento confirmado ativa o plano com o fim do período do Stripe e guarda as referências; repetir não duplica", async () => {
    const o = await order(ana, "pro", 1, "EUR");
    expect((await paid(o.order_nsu, 399, "sub_ANA1")).r).toBe("paid");
    expect((await paid(o.order_nsu, 399, "sub_ANA1")).r).toBe("already_paid");
    const s = (await active(ana)).rows[0]!;
    expect([s.plan_key, s.sub, s.cus, s.status]).toEqual(["pro", "sub_ANA1", "cus_XYZ789", "active"]);
    expect(s.end.startsWith("2027-01-01")).toBe(true);
  });

  it("valor abaixo do preço, segredo errado e pedido inexistente não ativam", async () => {
    const o = await order(bia, "pro", 1, "BRL");
    expect((await paid(o.order_nsu, 100, "sub_BIA0")).r).toBe("rejected");
    await expect(paid(o.order_nsu, 1490, "sub_BIA0", "2027-01-01T00:00:00Z", "errado")).rejects.toThrow(/forbidden/);
    expect((await paid("anen-NAOEXISTE00", 1490, "sub_BIA9")).r).toBe("not_found");
  });

  it("renovação estende o período; cancelamento mantém o acesso até ao fim e depois volta ao Free", async () => {
    expect((await asUser(db, null, (tx) => one<{ r: string }>(tx, `select public.billing_stripe_renewed($1, 'sub_ANA1', '2027-02-01T00:00:00Z') as r`, [secret]))).r).toBe("renewed");
    expect((await active(ana)).rows[0]!.end.startsWith("2027-02-01")).toBe(true);
    expect((await asUser(db, null, (tx) => one<{ r: string }>(tx, `select public.billing_stripe_ended($1, 'sub_ANA1', '2027-02-01T00:00:00Z') as r`, [secret]))).r).toBe("ended");
    expect((await active(ana)).rows[0]!.status).toBe("active");
    await asUser(db, null, (tx) => tx.query(`select public.billing_stripe_ended($1, 'sub_ANA1', now() - interval '1 minute')`, [secret]));
    expect((await active(ana)).rows[0]!.status).toBe("canceled");
    // Sem subscrição ativa, o plano em vigor é o Free
    const plan = await db.query<{ key: string }>(`select (private.current_plan(null, $1)).key as key`, [ana]);
    expect(plan.rows[0]!.key).toBe("free");
  });

  it("ninguém muda as referências do Stripe diretamente", async () => {
    await expect(asUser(db, ana, (tx) => tx.query(`update public.subscriptions set stripe_subscription_id = 'sub_HACK'`))).rejects.toThrow(/permission denied/);
  });
});
