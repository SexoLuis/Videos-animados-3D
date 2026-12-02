-- =====================================================================
-- EnCuenta · Fase 4 · Deudas, metas de ahorro y tipo de cambio manual.
--
--   * Deuda: saldo que debes. Pagarla = gasto ligado a la deuda
--     (baja tu cuenta Y baja lo que debes). Nunca se descuenta dos veces.
--   * Meta de ahorro: el dinero ahorrado se queda en su cuenta, pero se
--     aparta (deja de contar como disponible), igual que una reserva.
--   * Tipo de cambio manual: el que tú escribes, con fecha y nota.
-- =====================================================================

-- ------------------------------------------------------------- Deudas
create table public.debts (
  id                     uuid primary key default gen_random_uuid(),
  user_id                uuid not null default auth.uid() references auth.users (id) on delete cascade,
  name                   text not null check (char_length(btrim(name)) between 1 and 60),
  kind                   text not null default 'tarjeta' check (kind in ('tarjeta', 'prestamo', 'auto', 'personal', 'otro')),
  currency               char(3) not null references public.currencies (code),
  opening_balance_minor  bigint not null check (opening_balance_minor between 0 and 100000000000000),
  apr_bp                 integer check (apr_bp between 0 and 100000),
  min_payment_minor      bigint check (min_payment_minor > 0 and min_payment_minor <= 100000000000000),
  due_day                smallint check (due_day between 1 and 31),
  is_active              boolean not null default true,
  notes                  text check (char_length(notes) <= 280),
  created_at             timestamptz not null default now(),
  updated_at             timestamptz not null default now()
);

create index debts_user_idx on public.debts (user_id);
create trigger debts_set_updated_at before update on public.debts
  for each row execute function public.set_updated_at();
create trigger debts_owner_immutable before update on public.debts
  for each row execute function public.prevent_owner_change();

alter table public.debts enable row level security;
create policy "Leer mis deudas" on public.debts for select to authenticated using ((select auth.uid()) = user_id);
create policy "Crear mis deudas" on public.debts for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "Actualizar mis deudas" on public.debts for update to authenticated
  using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
create policy "Eliminar mis deudas" on public.debts for delete to authenticated using ((select auth.uid()) = user_id);

alter table public.transactions add column debt_id uuid references public.debts (id) on delete set null;
create index transactions_debt_idx on public.transactions (debt_id) where debt_id is not null;
alter table public.planned_items add column debt_id uuid references public.debts (id) on delete set null;

-- Lo que debes hoy = saldo inicial − pagos registrados (los gastos son negativos).
create view public.debt_balances
with (security_invoker = true) as
select
  d.*,
  greatest(0, d.opening_balance_minor + coalesce(p.paid_signed, 0))::bigint as balance_minor,
  (-coalesce(p.paid_signed, 0))::bigint as paid_minor
from public.debts d
left join lateral (
  select sum(t.amount_minor) as paid_signed from public.transactions t
   where t.debt_id = d.id and t.kind = 'gasto'
) p on true;

revoke all on public.debts, public.debt_balances from anon;
grant select, insert, update, delete on public.debts to authenticated;
grant select on public.debt_balances to authenticated;

-- Integridad: un pago a una deuda debe ser gasto, del mismo dueño y moneda.
create or replace function public.check_transaction_integrity()
returns trigger
language plpgsql
set search_path = ''
as $$
declare
  v_acc public.financial_accounts;
  v_item public.planned_items;
  v_debt public.debts;
begin
  select * into v_acc from public.financial_accounts where id = new.account_id;
  if v_acc.id is null or v_acc.user_id <> new.user_id then
    raise exception 'Cuenta no encontrada' using errcode = '42501';
  end if;
  if v_acc.is_archived then
    raise exception 'La cuenta está archivada' using errcode = '22023';
  end if;
  if v_acc.currency <> new.currency then
    raise exception 'La moneda del movimiento debe ser la de la cuenta' using errcode = '22023';
  end if;
  if new.planned_item_id is not null then
    select * into v_item from public.planned_items where id = new.planned_item_id;
    if v_item.id is null or v_item.user_id <> new.user_id then
      raise exception 'Registro programado no encontrado' using errcode = '42501';
    end if;
    if v_item.currency <> new.currency then
      raise exception 'La moneda no coincide con la del pago programado' using errcode = '22023';
    end if;
  end if;
  if new.debt_id is not null then
    select * into v_debt from public.debts where id = new.debt_id;
    if v_debt.id is null or v_debt.user_id <> new.user_id then
      raise exception 'Deuda no encontrada' using errcode = '42501';
    end if;
    if new.kind <> 'gasto' then
      raise exception 'Un pago a una deuda debe ser un gasto' using errcode = '22023';
    end if;
    if v_debt.currency <> new.currency then
      raise exception 'La deuda está en %; paga desde una cuenta en esa moneda', v_debt.currency using errcode = '22023';
    end if;
  end if;
  return new;
end;
$$;

create or replace function public.check_planned_item_debt()
returns trigger
language plpgsql
set search_path = ''
as $$
declare
  v_debt public.debts;
begin
  if new.debt_id is not null then
    select * into v_debt from public.debts where id = new.debt_id;
    if v_debt.id is null or v_debt.user_id <> new.user_id then
      raise exception 'Deuda no encontrada' using errcode = '42501';
    end if;
    if new.direction <> 'pago' or v_debt.currency <> new.currency then
      raise exception 'El pago de una deuda debe ser un pago en la moneda de la deuda' using errcode = '22023';
    end if;
  end if;
  return new;
end;
$$;

create trigger planned_items_debt_integrity
  before insert or update on public.planned_items
  for each row execute function public.check_planned_item_debt();

-- Registrar un pago programado: si es el pago de una deuda, también baja lo que debes.
create or replace function public.settle_planned_item(
  p_item_id uuid, p_due_on date, p_account_id uuid, p_amount_minor bigint, p_occurred_on date
)
returns uuid
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_uid uuid := auth.uid();
  v_item public.planned_items;
  v_tx uuid;
begin
  if v_uid is null then raise exception 'Sin sesión' using errcode = '42501'; end if;
  if p_amount_minor <= 0 then raise exception 'Cantidad inválida' using errcode = '22023'; end if;

  select * into v_item from public.planned_items where id = p_item_id and user_id = v_uid for update;
  if v_item.id is null then raise exception 'Registro no encontrado' using errcode = '42501'; end if;

  insert into public.transactions
    (user_id, account_id, kind, amount_minor, currency, occurred_on, category, description, planned_item_id, due_on, debt_id)
  values (
    v_uid, p_account_id,
    case when v_item.direction = 'pago' then 'gasto' else 'ingreso' end,
    case when v_item.direction = 'pago' then -p_amount_minor else p_amount_minor end,
    v_item.currency, p_occurred_on, v_item.category, v_item.name, p_item_id, p_due_on, v_item.debt_id
  )
  returning id into v_tx;

  update public.reservations
     set status = 'pagada', transaction_id = v_tx
   where planned_item_id = p_item_id and due_on = p_due_on and status = 'activa';

  return v_tx;
end;
$$;

-- ------------------------------------------------------------- Metas de ahorro
create table public.savings_goals (
  id            uuid primary key default gen_random_uuid(),
  user_id       uuid not null default auth.uid() references auth.users (id) on delete cascade,
  name          text not null check (char_length(btrim(name)) between 1 and 60),
  currency      char(3) not null references public.currencies (code),
  target_minor  bigint not null check (target_minor > 0 and target_minor <= 100000000000000),
  target_date   date,
  account_id    uuid not null references public.financial_accounts (id) on delete cascade,
  is_active     boolean not null default true,
  created_at    timestamptz not null default now(),
  updated_at    timestamptz not null default now()
);

create index savings_goals_user_idx on public.savings_goals (user_id);
create trigger savings_goals_set_updated_at before update on public.savings_goals
  for each row execute function public.set_updated_at();
create trigger savings_goals_owner_immutable before update on public.savings_goals
  for each row execute function public.prevent_owner_change();

create or replace function public.check_goal_integrity()
returns trigger
language plpgsql
set search_path = ''
as $$
declare
  v_acc public.financial_accounts;
begin
  select * into v_acc from public.financial_accounts where id = new.account_id;
  if v_acc.id is null or v_acc.user_id <> new.user_id then
    raise exception 'Cuenta no encontrada' using errcode = '42501';
  end if;
  if v_acc.currency <> new.currency then
    raise exception 'La cuenta debe estar en la moneda de la meta' using errcode = '22023';
  end if;
  if tg_op = 'UPDATE' and (new.account_id <> old.account_id or new.currency <> old.currency)
     and exists (select 1 from public.goal_contributions c where c.goal_id = new.id) then
    raise exception 'No se puede cambiar la cuenta de una meta con ahorros; retíralos primero' using errcode = '22023';
  end if;
  return new;
end;
$$;

alter table public.savings_goals enable row level security;
create policy "Leer mis metas" on public.savings_goals for select to authenticated using ((select auth.uid()) = user_id);
create policy "Crear mis metas" on public.savings_goals for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "Actualizar mis metas" on public.savings_goals for update to authenticated
  using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
create policy "Eliminar mis metas" on public.savings_goals for delete to authenticated using ((select auth.uid()) = user_id);

create table public.goal_contributions (
  id            uuid primary key default gen_random_uuid(),
  user_id       uuid not null default auth.uid() references auth.users (id) on delete cascade,
  goal_id       uuid not null references public.savings_goals (id) on delete cascade,
  amount_minor  bigint not null check (amount_minor <> 0 and amount_minor between -100000000000000 and 100000000000000),
  made_on       date not null,
  created_at    timestamptz not null default now()
);
create index goal_contributions_goal_idx on public.goal_contributions (goal_id);

create trigger savings_goals_integrity before insert or update on public.savings_goals
  for each row execute function public.check_goal_integrity();

alter table public.goal_contributions enable row level security;
create policy "Leer mis aportes" on public.goal_contributions for select to authenticated using ((select auth.uid()) = user_id);
-- Los aportes se escriben solo con contribute_to_goal (valida el dinero libre).

create view public.goal_progress
with (security_invoker = true) as
select g.*, coalesce(c.saved, 0)::bigint as saved_minor
from public.savings_goals g
left join lateral (select sum(amount_minor) as saved from public.goal_contributions c where c.goal_id = g.id) c on true;

revoke all on public.savings_goals, public.goal_contributions, public.goal_progress from anon;
grant select, insert, update, delete on public.savings_goals to authenticated;
grant select on public.goal_contributions, public.goal_progress to authenticated;

-- ------------------------------------------------------------- Saldos (con metas)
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
  coalesce(m.scheduled_in_minor, 0)::bigint as scheduled_in_minor,
  coalesce(g.goals_minor, 0)::bigint as goals_minor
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
) r on true
left join lateral (
  select sum(c.amount_minor) as goals_minor
    from public.goal_contributions c join public.savings_goals sg on sg.id = c.goal_id
   where sg.account_id = a.id and sg.is_active
) g on true;

revoke all on public.account_balances from anon;
grant select on public.account_balances to authenticated;

-- Dinero libre de una cuenta = saldo − reservas − gastos programados − metas.
create or replace function public.account_free_minor(p_account_id uuid)
returns bigint
language sql
stable
security definer
set search_path = ''
as $$
  select (balance_minor - reserved_minor - scheduled_out_minor - goals_minor)::bigint
    from public.account_balances where id = p_account_id and user_id = auth.uid();
$$;
revoke execute on function public.account_free_minor(uuid) from public, anon;
grant execute on function public.account_free_minor(uuid) to authenticated;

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

  v_free := v_acc.balance_minor - v_acc.reserved_minor - v_acc.scheduled_out_minor - v_acc.goals_minor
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

-- Aportar (+) o retirar (−) de una meta. El dinero no sale de la cuenta.
create or replace function public.contribute_to_goal(p_goal_id uuid, p_amount_minor bigint, p_on date)
returns bigint
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_uid uuid := auth.uid();
  v_goal public.savings_goals;
  v_saved bigint;
  v_free bigint;
begin
  if v_uid is null then raise exception 'Sin sesión' using errcode = '42501'; end if;
  if p_amount_minor = 0 then raise exception 'Cantidad inválida' using errcode = '22023'; end if;
  select * into v_goal from public.savings_goals where id = p_goal_id and user_id = v_uid for update;
  if v_goal.id is null then raise exception 'Meta no encontrada' using errcode = '42501'; end if;
  if not v_goal.is_active then raise exception 'La meta está cerrada' using errcode = '22023'; end if;

  perform 1 from public.financial_accounts where id = v_goal.account_id for update;
  select coalesce(sum(amount_minor), 0) into v_saved from public.goal_contributions where goal_id = p_goal_id;

  if p_amount_minor < 0 and v_saved + p_amount_minor < 0 then
    raise exception 'No puedes retirar más de lo ahorrado' using errcode = '22023';
  end if;
  if p_amount_minor > 0 then
    v_free := public.account_free_minor(v_goal.account_id);
    if p_amount_minor > v_free then
      raise exception 'No hay suficiente dinero libre en esa cuenta' using errcode = 'P0001',
        hint = greatest(v_free, 0)::text;
    end if;
  end if;

  insert into public.goal_contributions (user_id, goal_id, amount_minor, made_on)
  values (v_uid, p_goal_id, p_amount_minor, p_on);
  return v_saved + p_amount_minor;
end;
$$;
revoke execute on function public.contribute_to_goal(uuid, bigint, date) from public, anon;
grant execute on function public.contribute_to_goal(uuid, bigint, date) to authenticated;

-- Al archivar una cuenta, sus metas se cierran (el ahorro deja de apartarse).
create or replace function public.release_reservations_on_archive()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  if new.is_archived and not old.is_archived then
    update public.reservations set status = 'liberada'
     where account_id = new.id and status = 'activa';
    update public.savings_goals set is_active = false where account_id = new.id and is_active;
  end if;
  return new;
end;
$$;

-- ------------------------------------------------------------- Tipo de cambio manual
create table public.manual_exchange_rates (
  id          uuid primary key default gen_random_uuid(),
  user_id     uuid not null default auth.uid() references auth.users (id) on delete cascade,
  base        char(3) not null references public.currencies (code),
  quote       char(3) not null references public.currencies (code),
  -- Pesos por dólar × 1,000,000 (entero, sin decimales flotantes).
  rate_ppm    bigint not null check (rate_ppm > 0 and rate_ppm <= 100000000000),
  rate_on     date not null,
  note        text check (char_length(note) <= 80),
  created_at  timestamptz not null default now(),
  check (base <> quote)
);
create index manual_exchange_rates_user_idx on public.manual_exchange_rates (user_id, created_at desc);
alter table public.manual_exchange_rates enable row level security;
create policy "Leer mis tipos de cambio" on public.manual_exchange_rates for select to authenticated using ((select auth.uid()) = user_id);
create policy "Crear mis tipos de cambio" on public.manual_exchange_rates for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "Eliminar mis tipos de cambio" on public.manual_exchange_rates for delete to authenticated using ((select auth.uid()) = user_id);
revoke all on public.manual_exchange_rates from anon;
grant select, insert, delete on public.manual_exchange_rates to authenticated;

alter table public.profiles add column fx_source text not null default 'auto' check (fx_source in ('auto', 'manual'));

-- ------------------------------------------------------------- Bitácora
create or replace function public.log_phase4_change()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_row record;
  v_action text := case tg_op when 'INSERT' then 'crear' when 'DELETE' then 'eliminar' else 'actualizar' end;
  v_entity text;
  v_summary jsonb;
begin
  if tg_op = 'DELETE' then v_row := old; else v_row := new; end if;
  if tg_table_name = 'debts' then
    v_entity := 'deuda';
    v_summary := jsonb_build_object('name', v_row.name, 'currency', v_row.currency, 'amount_minor', v_row.opening_balance_minor);
  elsif tg_table_name = 'savings_goals' then
    v_entity := 'meta';
    v_summary := jsonb_build_object('name', v_row.name, 'currency', v_row.currency, 'amount_minor', v_row.target_minor);
  else
    v_entity := 'aporte';
    v_summary := jsonb_build_object(
      'name', (select g.name from public.savings_goals g where g.id = v_row.goal_id),
      'currency', (select g.currency from public.savings_goals g where g.id = v_row.goal_id),
      'amount_minor', v_row.amount_minor);
  end if;
  insert into public.activity_log (user_id, entity, entity_id, action, summary)
  values (v_row.user_id, v_entity, v_row.id, v_action, v_summary);
  return null;
end;
$$;

create trigger debts_activity after insert or update or delete on public.debts
  for each row execute function public.log_phase4_change();
create trigger savings_goals_activity after insert or delete on public.savings_goals
  for each row execute function public.log_phase4_change();
create trigger goal_contributions_activity after insert on public.goal_contributions
  for each row execute function public.log_phase4_change();

revoke execute on function public.log_phase4_change() from public, anon, authenticated;
revoke execute on function public.check_goal_integrity() from public, anon, authenticated;
revoke execute on function public.check_planned_item_debt() from public, anon, authenticated;
