-- Revisão dos planos (proposta equilibrada), decidida pelo dono da app em 02/12/2026.
-- Free: 1 organização, 2 membros, 5 projetos, 10 orçamentos/mês, 3 alertas de preço e 3 perguntas por dia à ANEN AI.
-- Pro: 3 organizações, 5 membros, 20 alertas de preço; projetos e orçamentos sem limite; 25 perguntas por dia.
-- Max: sem limites; 100 perguntas por dia.
-- Os limites só bloqueiam novas criações: o que já existe não é apagado nem escondido.
insert into public.plan_limits (plan_key, limit_key, value, valid_from, source)
select v.plan_key, v.limit_key, v.value, date '2026-12-02', 'Decisão do dono da app de 02/12/2026 (proposta equilibrada)'
from (values
  ('free', 'organizations', 1), ('free', 'members', 2), ('free', 'projects', 5), ('free', 'quotes_per_month', 10), ('free', 'market_watches', 3),
  ('pro', 'organizations', 3), ('pro', 'members', 5), ('pro', 'projects', null), ('pro', 'quotes_per_month', null), ('pro', 'market_watches', 20),
  ('max', 'organizations', null), ('max', 'members', null), ('max', 'projects', null), ('max', 'quotes_per_month', null), ('max', 'market_watches', null)
) as v (plan_key, limit_key, value)
on conflict (plan_key, limit_key, valid_from) do update set value = excluded.value, source = excluded.source;

update public.plans set ai_daily_limit = 3 where key = 'free';

-- Os resumos escritos pela ANEN AI (centro de inteligência) ficam reservados aos planos pagos.
-- Está em dados (plans.ai_digests) e é imposto na base de dados ao guardar o resumo.
alter table public.plans add column ai_digests boolean not null default false;
update public.plans set ai_digests = true where key in ('pro', 'max');

create or replace function private.enforce_ai_digest_plan()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  if not coalesce((private.current_plan(new.organization_id, case when new.organization_id is null then new.user_id end)).ai_digests, false) then
    raise exception 'ai_digest_plan_required' using errcode = '42501';
  end if;
  return new;
end;
$$;
revoke all on function private.enforce_ai_digest_plan() from public, anon, authenticated;

create trigger ai_digests_plan before insert on public.ai_digests
  for each row execute function private.enforce_ai_digest_plan();
