-- =====================================================================
-- EnCuenta · Fase 2 · Movimientos, obligaciones, ingresos esperados,
-- reservas y calendario.
--
-- Reglas que garantiza la base de datos:
--   * Saldo actual de una cuenta = saldo inicial + suma de movimientos.
--   * Un movimiento siempre está en la moneda de su cuenta.
--   * Una RESERVA aparta dinero dentro de una cuenta: NO cambia el saldo,
--     solo reduce lo disponible. Solo hay una reserva activa por pago
--     (obligación + fecha), así que nunca se descuenta dos veces.
--   * Al pagar, el gasto reduce el saldo y la reserva pasa a "pagada"
--     (deja de contar como comprometida) en la MISMA transacción.
--   * Un pago/cobro programado solo se puede registrar una vez por fecha.
--   * Los ingresos esperados nunca cuentan como dinero hasta registrarse.
-- =====================================================================

-- ---------------------------------------------------------------------
-- Pagos e ingresos programados (obligaciones e ingresos esperados)
-- ---------------------------------------------------------------------
create table public.planned_items (
  id            uuid primary key default gen_random_uuid(),
  user_id       uuid not null default auth.uid() references auth.users (id) on delete cascade,
  direction     text not null check (direction in ('pago', 'ingreso')),
  name          text not null check (char_length(btrim(name)) between 1 and 60),
  category      text not null check (char_length(category) between 1 and 30),
  amount_minor  bigint not null check (amount_minor > 0 and amount_minor <= 100000000000000),
  currency      char(3) not null references public.currencies (code),
  frequency     text not null
                check (frequency in ('unica', 'semanal', 'cada_2_semanas', 'quincenal', 'mensual', 'anual')),
  start_on      date not null,
  end_on        date check (end_on is null or end_on >= start_on),
  account_id    uuid references public.financial_accounts (id) on delete set null,
  priority      text not null default 'media' check (priority in ('alta', 'media', 'baja')),
  is_essential  boolean not null default true,
  is_active     boolean not null default true,
  notes         text check (char_length(notes) <= 280),
  created_at    timestamptz not null default now(),
  updated_at    timestamptz not null default now()
);

create index planned_items_user_idx on public.planned_items (user_id, direction) where is_active;

create trigger planned_items_set_updated_at
  before update on public.planned_items
  for each row execute function public.set_updated_at();

create trigger planned_items_owner_immutable
  before update on public.planned_items
  for each row execute function public.prevent_owner_change();

alter table public.planned_items enable row level security;

create policy "Leer mis programados" on public.planned_items for select
  to authenticated using ((select auth.uid()) = user_id);
create policy "Crear mis programados" on public.planned_items for insert
  to authenticated with check ((select auth.uid()) = user_id);
create policy "Actualizar mis programados" on public.planned_items for update
  to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
create policy "Eliminar mis programados" on public.planned_items for delete
  to authenticated using ((select auth.uid()) = user_id);

-- Fechas que el usuario decidió omitir (ej. "este mes no hay que pagar").
create table public.planned_item_skips (
  item_id     uuid not null references public.planned_items (id) on delete cascade,
  due_on      date not null,
  user_id     uuid not null default auth.uid() references auth.users (id) on delete cascade,
  created_at  timestamptz not null default now(),
  primary key (item_id, due_on)
);

alter table public.planned_item_skips enable row level security;

create policy "Leer mis omisiones" on public.planned_item_skips for select
  to authenticated using ((select auth.uid()) = user_id);
create policy "Crear mis omisiones" on public.planned_item_skips for insert
  to authenticated with check (
    (select auth.uid()) = user_id
    and exists (select 1 from public.planned_items p where p.id = item_id and p.user_id = (select auth.uid()))
  );
create policy "Eliminar mis omisiones" on public.planned_item_skips for delete
  to authenticated using ((select auth.uid()) = user_id);

-- ---------------------------------------------------------------------
-- Movimientos (ingresos, gastos y ajustes de saldo)
-- amount_minor lleva signo: ingreso > 0, gasto < 0, ajuste ≠ 0.
-- ---------------------------------------------------------------------
create table public.transactions (
  id               uuid primary key default gen_random_uuid(),
  user_id          uuid not null default auth.uid() references auth.users (id) on delete cascade,
  account_id       uuid not null references public.financial_accounts (id) on delete cascade,
  kind             text not null check (kind in ('ingreso', 'gasto', 'ajuste')),
  amount_minor     bigint not null check (amount_minor between -100000000000000 and 100000000000000),
  currency         char(3) not null references public.currencies (code),
  occurred_on      date not null,
  category         text not null check (char_length(category) between 1 and 30),
  description      text check (char_length(description) <= 120),
  planned_item_id  uuid references public.planned_items (id) on delete set null,
  due_on           date,
  created_at       timestamptz not null default now(),
  constraint transactions_sign check (
    (kind = 'ingreso' and amount_minor > 0) or
    (kind = 'gasto' and amount_minor < 0) or
    (kind = 'ajuste' and amount_minor <> 0)
  )
);

create index transactions_user_date_idx on public.transactions (user_id, occurred_on desc, created_at desc);
create index transactions_account_idx on public.transactions (account_id);
-- Un pago/cobro programado se registra una sola vez por fecha.
create unique index transactions_one_per_occurrence
  on public.transactions (planned_item_id, due_on)
  where planned_item_id is not null and due_on is not null;

alter table public.transactions enable row level security;

create policy "Leer mis movimientos" on public.transactions for select
  to authenticated using ((select auth.uid()) = user_id);
create policy "Crear mis movimientos" on public.transactions for insert
  to authenticated with check ((select auth.uid()) = user_id);
create policy "Eliminar mis movimientos" on public.transactions for delete
  to authenticated using ((select auth.uid()) = user_id);
-- Sin UPDATE: un movimiento se corrige eliminándolo y registrándolo de nuevo,
-- así la bitácora conserva el historial completo.

-- ---------------------------------------------------------------------
-- Reservas: dinero apartado dentro de una cuenta para un pago.
-- ---------------------------------------------------------------------
create table public.reservations (
  id               uuid primary key default gen_random_uuid(),
  user_id          uuid not null default auth.uid() references auth.users (id) on delete cascade,
  account_id       uuid not null references public.financial_accounts (id) on delete cascade,
  planned_item_id  uuid not null references public.planned_items (id) on delete cascade,
  due_on           date not null,
  amount_minor     bigint not null check (amount_minor > 0 and amount_minor <= 100000000000000),
  currency         char(3) not null references public.currencies (code),
  status           text not null default 'activa' check (status in ('activa', 'liberada', 'pagada')),
  transaction_id   uuid references public.transactions (id) on delete set null,
  created_at       timestamptz not null default now(),
  updated_at       timestamptz not null default now()
);

create index reservations_user_active_idx on public.reservations (user_id) where status = 'activa';
-- Nunca dos reservas activas para el mismo pago: imposible descontar dos veces.
create unique index reservations_one_active_per_occurrence
  on public.reservations (planned_item_id, due_on)
  where status = 'activa';

create trigger reservations_set_updated_at
  before update on public.reservations
  for each row execute function public.set_updated_at();

alter table public.reservations enable row level security;

create policy "Leer mis reservas" on public.reservations for select
  to authenticated using ((select auth.uid()) = user_id);
-- Las reservas se crean, cambian y pagan solo mediante funciones validadas.

-- ---------------------------------------------------------------------
-- Integridad entre tablas (moneda y propietario coherentes)
-- ---------------------------------------------------------------------
create or replace function public.check_transaction_integrity()
returns trigger
language plpgsql
set search_path = ''
as $$
declare
  v_acc public.financial_accounts;
  v_item public.planned_items;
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
  return new;
end;
$$;

create trigger transactions_integrity
  before insert on public.transactions
  for each row execute function public.check_transaction_integrity();

create or replace function public.check_planned_item_integrity()
returns trigger
language plpgsql
set search_path = ''
as $$
declare
  v_acc public.financial_accounts;
begin
  if new.account_id is not null then
    select * into v_acc from public.financial_accounts where id = new.account_id;
    if v_acc.id is null or v_acc.user_id <> new.user_id then
      raise exception 'Cuenta no encontrada' using errcode = '42501';
    end if;
    if v_acc.currency <> new.currency then
      raise exception 'La cuenta debe estar en la misma moneda' using errcode = '22023';
    end if;
  end if;
  if tg_op = 'UPDATE' and new.currency <> old.currency
     and exists (select 1 from public.transactions t where t.planned_item_id = new.id) then
    raise exception 'No se puede cambiar la moneda de un registro con movimientos' using errcode = '22023';
  end if;
  return new;
end;
$$;

create trigger planned_items_integrity
  before insert or update on public.planned_items
  for each row execute function public.check_planned_item_integrity();

-- Si se cambia la moneda o se pausa/elimina un pago, sus reservas activas se liberan.
create or replace function public.release_reservations_on_item_change()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  if (not new.is_active and old.is_active) or new.currency <> old.currency then
    update public.reservations set status = 'liberada'
     where planned_item_id = new.id and status = 'activa';
  end if;
  return new;
end;
$$;

create trigger planned_items_release
  after update on public.planned_items
  for each row execute function public.release_reservations_on_item_change();

-- Al archivar una cuenta, sus reservas activas se liberan (ya no hay dinero ahí).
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
  end if;
  return new;
end;
$$;

create trigger financial_accounts_release_reservations
  after update on public.financial_accounts
  for each row execute function public.release_reservations_on_archive();

-- Si se elimina el gasto con que se pagó, la reserva vuelve a estar activa
-- (el dinero vuelve a la cuenta y sigue apartado para ese pago).
create or replace function public.reactivate_reservation_on_payment_delete()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  update public.reservations set status = 'activa', transaction_id = null
   where transaction_id = old.id and status = 'pagada'
     and not exists (
       select 1 from public.reservations r2
        where r2.planned_item_id = reservations.planned_item_id
          and r2.due_on = reservations.due_on and r2.status = 'activa'
     );
  return old;
end;
$$;

create trigger transactions_reactivate_reservation
  before delete on public.transactions
  for each row execute function public.reactivate_reservation_on_payment_delete();

-- ---------------------------------------------------------------------
-- Saldos actuales (la vista respeta RLS de quien consulta)
-- ---------------------------------------------------------------------
create view public.account_balances
with (security_invoker = true) as
select
  a.id,
  a.user_id,
  a.name,
  a.kind,
  a.currency,
  a.is_archived,
  a.opening_balance_minor,
  (a.opening_balance_minor + coalesce(m.movements_minor, 0))::bigint as balance_minor,
  coalesce(r.reserved_minor, 0)::bigint as reserved_minor,
  a.created_at
from public.financial_accounts a
left join lateral (
  select sum(t.amount_minor) as movements_minor from public.transactions t where t.account_id = a.id
) m on true
left join lateral (
  select sum(x.amount_minor) as reserved_minor from public.reservations x
   where x.account_id = a.id and x.status = 'activa'
) r on true;

-- ---------------------------------------------------------------------
-- Operaciones atómicas (se ejecutan con los permisos del usuario: RLS aplica)
-- ---------------------------------------------------------------------

-- Apartar (o cambiar lo apartado) para un pago en una fecha.
-- p_amount_minor = 0 libera la reserva.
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

  -- Bloquea la reserva existente para evitar carreras.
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

  -- Dinero libre en la cuenta: saldo − otras reservas activas (sin contar esta).
  v_free := v_acc.balance_minor - v_acc.reserved_minor
            + case when v_existing.account_id = p_account_id then v_existing.amount_minor else 0 end;
  if p_amount_minor > v_free then
    raise exception 'No hay suficiente dinero libre en esa cuenta' using errcode = 'P0001',
      hint = v_free::text;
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

-- Registrar un pago o cobro programado: crea el movimiento y, si había dinero
-- apartado, marca la reserva como pagada. Todo o nada.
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
    (user_id, account_id, kind, amount_minor, currency, occurred_on, category, description, planned_item_id, due_on)
  values (
    v_uid, p_account_id,
    case when v_item.direction = 'pago' then 'gasto' else 'ingreso' end,
    case when v_item.direction = 'pago' then -p_amount_minor else p_amount_minor end,
    v_item.currency, p_occurred_on, v_item.category, v_item.name, p_item_id, p_due_on
  )
  returning id into v_tx;

  update public.reservations
     set status = 'pagada', transaction_id = v_tx
   where planned_item_id = p_item_id and due_on = p_due_on and status = 'activa';

  return v_tx;
end;
$$;

-- Ajuste de saldo: registra la diferencia como movimiento de ajuste.
create or replace function public.adjust_account_balance(p_account_id uuid, p_new_balance_minor bigint, p_on date)
returns uuid
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_uid uuid := auth.uid();
  v_acc public.account_balances;
  v_diff bigint;
  v_tx uuid;
begin
  if v_uid is null then raise exception 'Sin sesión' using errcode = '42501'; end if;
  perform 1 from public.financial_accounts where id = p_account_id and user_id = v_uid for update;
  select * into v_acc from public.account_balances where id = p_account_id and user_id = v_uid;
  if v_acc.id is null then raise exception 'Cuenta no encontrada' using errcode = '42501'; end if;
  v_diff := p_new_balance_minor - v_acc.balance_minor;
  if v_diff = 0 then return null; end if;
  insert into public.transactions (user_id, account_id, kind, amount_minor, currency, occurred_on, category, description)
  values (v_uid, p_account_id, 'ajuste', v_diff, v_acc.currency, p_on, 'ajuste', 'Ajuste de saldo')
  returning id into v_tx;
  return v_tx;
end;
$$;

revoke execute on function public.set_reservation(uuid, date, uuid, bigint) from public, anon;
revoke execute on function public.settle_planned_item(uuid, date, uuid, bigint, date) from public, anon;
revoke execute on function public.adjust_account_balance(uuid, bigint, date) from public, anon;
grant execute on function public.set_reservation(uuid, date, uuid, bigint) to authenticated;
grant execute on function public.settle_planned_item(uuid, date, uuid, bigint, date) to authenticated;
grant execute on function public.adjust_account_balance(uuid, bigint, date) to authenticated;

-- ---------------------------------------------------------------------
-- Bitácora
-- ---------------------------------------------------------------------
create or replace function public.log_phase2_change()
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

  if tg_table_name = 'transactions' then
    v_entity := 'movimiento';
    v_summary := jsonb_build_object('name', coalesce(v_row.description, v_row.category), 'kind', v_row.kind,
      'currency', v_row.currency, 'amount_minor', v_row.amount_minor);
  elsif tg_table_name = 'planned_items' then
    v_entity := case when v_row.direction = 'pago' then 'obligacion' else 'ingreso_esperado' end;
    v_summary := jsonb_build_object('name', v_row.name, 'currency', v_row.currency, 'amount_minor', v_row.amount_minor);
    if tg_op = 'UPDATE' and new.is_active is distinct from old.is_active then
      v_summary := v_summary || jsonb_build_object('paused', not new.is_active);
    end if;
  else
    v_entity := 'reserva';
    if tg_op = 'UPDATE' and new.status = old.status and new.amount_minor = old.amount_minor
       and new.account_id = old.account_id then
      return null;
    end if;
    v_summary := jsonb_build_object(
      'name', (select p.name from public.planned_items p where p.id = v_row.planned_item_id),
      'currency', v_row.currency, 'amount_minor', v_row.amount_minor, 'status', v_row.status,
      'due_on', v_row.due_on);
  end if;

  insert into public.activity_log (user_id, entity, entity_id, action, summary)
  values (v_row.user_id, v_entity, v_row.id, v_action, v_summary);
  return null;
end;
$$;

create trigger transactions_activity after insert or delete on public.transactions
  for each row execute function public.log_phase2_change();
create trigger planned_items_activity after insert or update or delete on public.planned_items
  for each row execute function public.log_phase2_change();
create trigger reservations_activity after insert or update on public.reservations
  for each row execute function public.log_phase2_change();

revoke execute on function public.log_phase2_change() from public, anon, authenticated;
revoke execute on function public.release_reservations_on_item_change() from public, anon, authenticated;
revoke execute on function public.release_reservations_on_archive() from public, anon, authenticated;
revoke execute on function public.reactivate_reservation_on_payment_delete() from public, anon, authenticated;

-- ---------------------------------------------------------------------
-- Permisos de la API
-- ---------------------------------------------------------------------
revoke all on public.planned_items, public.planned_item_skips, public.transactions, public.reservations from anon;
revoke all on public.account_balances from anon;
grant select, insert, update, delete on public.planned_items to authenticated;
grant select, insert, delete on public.planned_item_skips to authenticated;
grant select, insert, delete on public.transactions to authenticated;
grant select on public.reservations to authenticated;
grant select on public.account_balances to authenticated;
