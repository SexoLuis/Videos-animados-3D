-- =====================================================================
-- Movimientos con fecha futura: no tocan el saldo hasta que llega su día
-- (en la zona horaria del usuario).
--   * Gasto futuro  → no reduce el saldo; sí reduce lo disponible
--                     (queda comprometido, como una reserva).
--   * Ingreso futuro → no cuenta en absoluto hasta su fecha.
-- =====================================================================

create or replace function public.user_today(p_user_id uuid)
returns date
language sql
stable
security definer
set search_path = ''
as $$
  select (now() at time zone coalesce(
    (select p.timezone from public.profiles p where p.id = p_user_id), 'America/Chicago'))::date;
$$;

revoke execute on function public.user_today(uuid) from public, anon;
grant execute on function public.user_today(uuid) to authenticated;

create or replace view public.account_balances
with (security_invoker = true) as
select
  a.id,
  a.user_id,
  a.name,
  a.kind,
  a.currency,
  a.is_archived,
  a.opening_balance_minor,
  (a.opening_balance_minor + coalesce(m.applied_minor, 0))::bigint as balance_minor,
  coalesce(r.reserved_minor, 0)::bigint as reserved_minor,
  a.created_at,
  coalesce(m.scheduled_out_minor, 0)::bigint as scheduled_out_minor,
  coalesce(m.scheduled_in_minor, 0)::bigint as scheduled_in_minor
from public.financial_accounts a
cross join lateral (select public.user_today(a.user_id) as today) d
left join lateral (
  select
    sum(t.amount_minor) filter (where t.occurred_on <= d.today) as applied_minor,
    sum(-t.amount_minor) filter (where t.occurred_on > d.today and t.amount_minor < 0) as scheduled_out_minor,
    sum(t.amount_minor) filter (where t.occurred_on > d.today and t.amount_minor > 0) as scheduled_in_minor
  from public.transactions t where t.account_id = a.id
) m on true
left join lateral (
  select sum(x.amount_minor) as reserved_minor from public.reservations x
   where x.account_id = a.id and x.status = 'activa'
) r on true;

revoke all on public.account_balances from anon;
grant select on public.account_balances to authenticated;

-- Lo libre para apartar también descuenta los gastos ya programados.
create or replace function public.set_reservation(
  p_item_id uuid, p_due_on date, p_account_id uuid, p_amount_minor bigint
)
returns uuid
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_uid uuid := auth.uid();
  v_item public.planned_items;
  v_acc public.account_balances;
  v_existing public.reservations;
  v_free bigint;
  v_id uuid;
begin
  if v_uid is null then raise exception 'Sin sesión' using errcode = '42501'; end if;
  if p_amount_minor < 0 then raise exception 'Cantidad inválida' using errcode = '22023'; end if;

  select * into v_item from public.planned_items where id = p_item_id and user_id = v_uid;
  if v_item.id is null then raise exception 'Pago no encontrado' using errcode = '42501'; end if;
  if v_item.direction <> 'pago' then raise exception 'Solo se aparta dinero para pagos' using errcode = '22023'; end if;
  if not v_item.is_active then raise exception 'El pago está pausado' using errcode = '22023'; end if;

  if exists (select 1 from public.transactions t where t.planned_item_id = p_item_id and t.due_on = p_due_on) then
    raise exception 'Ese pago ya está registrado' using errcode = '22023';
  end if;

  select * into v_existing from public.reservations
   where planned_item_id = p_item_id and due_on = p_due_on and status = 'activa'
   for update;

  if p_amount_minor = 0 then
    if v_existing.id is not null then
      update public.reservations set status = 'liberada' where id = v_existing.id;
    end if;
    return v_existing.id;
  end if;

  if p_amount_minor > v_item.amount_minor then
    raise exception 'No puedes apartar más de lo que cuesta el pago' using errcode = '22023';
  end if;

  perform 1 from public.financial_accounts where id = p_account_id and user_id = v_uid for update;
  select * into v_acc from public.account_balances where id = p_account_id and user_id = v_uid;
  if v_acc.id is null or v_acc.is_archived then raise exception 'Cuenta no encontrada' using errcode = '42501'; end if;
  if v_acc.currency <> v_item.currency then
    raise exception 'La cuenta debe estar en %', v_item.currency using errcode = '22023';
  end if;

  v_free := v_acc.balance_minor - v_acc.reserved_minor - v_acc.scheduled_out_minor
            + case when v_existing.account_id = p_account_id then v_existing.amount_minor else 0 end;
  if p_amount_minor > v_free then
    raise exception 'No hay suficiente dinero libre en esa cuenta' using errcode = 'P0001',
      hint = greatest(v_free, 0)::text;
  end if;

  if v_existing.id is not null then
    update public.reservations
       set amount_minor = p_amount_minor, account_id = p_account_id
     where id = v_existing.id
    returning id into v_id;
  else
    insert into public.reservations (user_id, account_id, planned_item_id, due_on, amount_minor, currency)
    values (v_uid, p_account_id, p_item_id, p_due_on, p_amount_minor, v_item.currency)
    returning id into v_id;
  end if;
  return v_id;
end;
$$;
