-- Ficheiros a apagar do Storage antes de apagar a conta ou uma organização.
--
-- O Supabase não deixa apagar objetos do Storage por SQL, e os registos de transaction_attachments desaparecem em
-- cascata. Por isso o servidor pergunta primeiro que ficheiros vão ficar órfãos, apaga-os pela API do Storage (com a
-- sessão da própria pessoa) e só depois chama delete_my_account / delete_organization.
-- As funções aplicam as MESMAS regras das que apagam (e levantam os mesmos erros), sem apagar nada.

create or replace function public.account_deletion_files()
returns setof text
language plpgsql
stable
security definer
set search_path = ''
as $$
declare
  v_uid uuid := private.require_user();
  v_orgs uuid[] := '{}';
  v_org record;
begin
  for v_org in
    select m.organization_id,
           exists (select 1 from public.organization_members o
                   where o.organization_id = m.organization_id and o.user_id <> v_uid and o.status = 'active') as has_others,
           (r.key = 'owner' and r.organization_id is null) as is_owner,
           m.id as member_id
    from public.organization_members m
    join public.roles r on r.id = m.role_id
    where m.user_id = v_uid and m.status = 'active'
  loop
    if v_org.is_owner and private.active_owner_count(v_org.organization_id, v_org.member_id) = 0 then
      if v_org.has_others then
        raise exception 'owner_must_transfer' using errcode = '23514';
      end if;
      v_orgs := v_orgs || v_org.organization_id;
    end if;
  end loop;

  return query
  select a.storage_path from public.transaction_attachments a
  where a.owner_user_id = v_uid or a.organization_id = any (v_orgs);
end;
$$;
revoke all on function public.account_deletion_files() from public, anon;
grant execute on function public.account_deletion_files() to authenticated;

create or replace function public.organization_deletion_files(p_org uuid)
returns setof text
language plpgsql
stable
security definer
set search_path = ''
as $$
declare
  v_uid uuid := private.require_user();
begin
  if not exists (
    select 1 from public.organization_members m
    join public.roles r on r.id = m.role_id
    where m.organization_id = p_org and m.user_id = v_uid and m.status = 'active'
      and r.key = 'owner' and r.organization_id is null
  ) then
    raise exception 'forbidden' using errcode = '42501';
  end if;
  return query select a.storage_path from public.transaction_attachments a where a.organization_id = p_org;
end;
$$;
revoke all on function public.organization_deletion_files(uuid) from public, anon;
grant execute on function public.organization_deletion_files(uuid) to authenticated;
