-- Assinaturas com Stripe (pedido do dono da app, 01/12/2026): Stripe Checkout em modo subscrição, em EUR (Portugal) e
-- BRL (Brasil), mensal ou anual, ao preço de plan_prices. O pagamento é confirmado pelo webhook do Stripe (assinatura
-- verificada no servidor); as renovações estendem o período e o cancelamento mantém o acesso até ao fim do período pago.
-- As funções de confirmação só aceitam chamadas com o segredo da cobrança (private.app_secrets 'billing'), como a InfinitePay.
-- Não altera nem apaga dados existentes.
-- Reversão: drop function public.billing_stripe_paid(text, text, bigint, text, text, text, timestamptz);
--           drop function public.billing_stripe_renewed(text, text, timestamptz); drop function public.billing_stripe_ended(text, text, timestamptz);
--           alter table public.subscriptions drop column stripe_customer_id, drop column stripe_subscription_id;
--           repor as restrições de provider (sem 'stripe') e create_billing_order da migration 20261123002500.

alter table public.billing_orders drop constraint billing_orders_provider_check;
alter table public.billing_orders add constraint billing_orders_provider_check check (provider in ('infinitepay', 'bank_transfer', 'stripe'));

alter table public.subscriptions
  add column stripe_customer_id text check (stripe_customer_id is null or stripe_customer_id ~ '^cus_[A-Za-z0-9]{1,100}$'),
  add column stripe_subscription_id text check (stripe_subscription_id is null or stripe_subscription_id ~ '^sub_[A-Za-z0-9]{1,100}$');
create unique index subscriptions_stripe_subscription_idx on public.subscriptions (stripe_subscription_id) where stripe_subscription_id is not null;

create or replace function public.create_billing_order(p_org uuid, p_plan text, p_months integer, p_currency text, p_provider text)
returns table (id uuid, order_nsu text, amount_minor bigint, currency_code char(3))
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_uid uuid := private.require_user();
  v_price bigint;
  v_nsu text;
begin
  if p_org is not null and not private.has_org_permission(p_org, 'organization.update') then
    raise exception 'forbidden' using errcode = '42501';
  end if;
  if p_provider not in ('infinitepay', 'bank_transfer', 'stripe')
     or (p_provider = 'infinitepay' and p_currency <> 'BRL')
     or (p_provider = 'stripe' and p_currency not in ('EUR', 'BRL')) then
    raise exception 'plan_invalid' using errcode = '22023';
  end if;
  v_price := private.plan_price(p_plan, p_currency, p_months);
  if v_price is null then
    raise exception 'plan_invalid' using errcode = '22023';
  end if;
  v_nsu := 'anen-' || upper(substr(replace(gen_random_uuid()::text, '-', ''), 1, 12));
  return query
  insert into public.billing_orders (order_nsu, organization_id, owner_user_id, plan_key, months, currency_code, amount_minor, provider, created_by)
  values (v_nsu, p_org, case when p_org is null then v_uid end, p_plan, p_months, p_currency, v_price, p_provider, v_uid)
  returning billing_orders.id, billing_orders.order_nsu, billing_orders.amount_minor, billing_orders.currency_code;
end;
$$;
revoke all on function public.create_billing_order(uuid, text, integer, text, text) from public, anon;
grant execute on function public.create_billing_order(uuid, text, integer, text, text) to authenticated;

/**
 * Primeiro pagamento confirmado pelo Stripe (checkout.session.completed com pagamento feito). Idempotente.
 * O fim do período vem do Stripe (é ele que cobra as renovações).
 */
create or replace function public.billing_stripe_paid(p_secret text, p_order_nsu text, p_paid_minor bigint, p_ref text,
                                                      p_customer text, p_subscription text, p_period_end timestamptz)
returns text
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_order public.billing_orders%rowtype;
  v_sub uuid;
begin
  if not private.check_app_secret('billing', p_secret) then
    raise exception 'forbidden' using errcode = '42501';
  end if;
  select * into v_order from public.billing_orders where order_nsu = p_order_nsu and provider = 'stripe' for update;
  if not found then
    return 'not_found';
  end if;
  if v_order.status = 'paid' then
    return 'already_paid';
  end if;
  if v_order.status <> 'pending' or p_paid_minor is null or p_paid_minor < v_order.amount_minor then
    return 'rejected';
  end if;
  v_sub := private.activate_billing_order(v_order, p_paid_minor, p_ref);
  update public.subscriptions
     set stripe_customer_id = p_customer, stripe_subscription_id = p_subscription,
         current_period_end = coalesce(p_period_end, current_period_end)
   where id = v_sub;
  return 'paid';
end;
$$;
revoke all on function public.billing_stripe_paid(text, text, bigint, text, text, text, timestamptz) from public;
grant execute on function public.billing_stripe_paid(text, text, bigint, text, text, text, timestamptz) to anon, authenticated;

/** Renovação paga (invoice.paid de um ciclo): o período passa a terminar onde o Stripe diz. */
create or replace function public.billing_stripe_renewed(p_secret text, p_subscription text, p_period_end timestamptz)
returns text
language plpgsql
security definer
set search_path = ''
as $$
begin
  if not private.check_app_secret('billing', p_secret) then
    raise exception 'forbidden' using errcode = '42501';
  end if;
  update public.subscriptions
     set current_period_end = greatest(coalesce(current_period_end, p_period_end), p_period_end)
   where stripe_subscription_id = p_subscription and status = 'active';
  return case when found then 'renewed' else 'not_found' end;
end;
$$;
revoke all on function public.billing_stripe_renewed(text, text, timestamptz) from public;
grant execute on function public.billing_stripe_renewed(text, text, timestamptz) to anon, authenticated;

/**
 * Subscrição cancelada no Stripe: o acesso mantém-se até ao fim do período já pago (p_ends_at); se já terminou,
 * fica cancelada (volta ao Free).
 */
create or replace function public.billing_stripe_ended(p_secret text, p_subscription text, p_ends_at timestamptz)
returns text
language plpgsql
security definer
set search_path = ''
as $$
begin
  if not private.check_app_secret('billing', p_secret) then
    raise exception 'forbidden' using errcode = '42501';
  end if;
  update public.subscriptions
     set current_period_end = least(coalesce(current_period_end, p_ends_at), p_ends_at),
         status = case when p_ends_at <= now() then 'canceled' else status end
   where stripe_subscription_id = p_subscription and status = 'active';
  return case when found then 'ended' else 'not_found' end;
end;
$$;
revoke all on function public.billing_stripe_ended(text, text, timestamptz) from public;
grant execute on function public.billing_stripe_ended(text, text, timestamptz) to anon, authenticated;
