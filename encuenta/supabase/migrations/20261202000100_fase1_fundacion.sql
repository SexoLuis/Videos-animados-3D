-- =====================================================================
-- EnCuenta · Fase 1 · Fundación
-- Perfiles, catálogo de monedas, cuentas de dinero y bitácora de actividad.
--
-- Principios:
--   * Las cantidades de dinero se guardan como ENTEROS en unidades mínimas
--     (centavos) en columnas bigint *_minor. Nunca float.
--   * Cada fila financiera conserva su moneda original (currency).
--   * Row Level Security en TODAS las tablas con datos de usuario.
--   * La bitácora (activity_log) la escriben solo triggers: el usuario
--     puede leer la suya, nunca escribirla ni borrarla.
-- =====================================================================

-- ---------------------------------------------------------------------
-- Utilidades
-- ---------------------------------------------------------------------
create or replace function public.set_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at := now();
  return new;
end;
$$;

-- ---------------------------------------------------------------------
-- Catálogo de monedas (datos de referencia, lectura pública)
-- Agregar una moneda = insertar una fila; no requiere cambiar el esquema.
-- ---------------------------------------------------------------------
create table public.currencies (
  code        char(3) primary key check (code ~ '^[A-Z]{3}$'),
  name_es     text     not null,
  symbol      text     not null,
  decimals    smallint not null check (decimals between 0 and 4),
  is_enabled  boolean  not null default true
);

insert into public.currencies (code, name_es, symbol, decimals) values
  ('USD', 'Dólar estadounidense', '$', 2),
  ('MXN', 'Peso mexicano', '$', 2);

alter table public.currencies enable row level security;

create policy "Monedas visibles para todos"
  on public.currencies for select
  to anon, authenticated
  using (true);

-- ---------------------------------------------------------------------
-- Perfiles (1:1 con auth.users)
-- ---------------------------------------------------------------------
create table public.profiles (
  id                uuid primary key references auth.users (id) on delete cascade,
  full_name         text check (char_length(full_name) <= 120),
  primary_currency  char(3) not null default 'USD' references public.currencies (code),
  country_code      char(2) check (country_code ~ '^[A-Z]{2}$'),
  timezone          text not null default 'America/Chicago' check (char_length(timezone) <= 64),
  locale            text not null default 'es' check (locale in ('es')),
  -- Preferencias financieras
  planning_mode     text not null default 'mixto'
                    check (planning_mode in ('progresivo', 'completo', 'mixto')),
  upcoming_window_days smallint not null default 14 check (upcoming_window_days between 1 and 90),
  theme             text not null default 'system' check (theme in ('system', 'light', 'dark')),
  onboarded_at      timestamptz,
  created_at        timestamptz not null default now(),
  updated_at        timestamptz not null default now()
);

create trigger profiles_set_updated_at
  before update on public.profiles
  for each row execute function public.set_updated_at();

alter table public.profiles enable row level security;

create policy "Leer mi perfil"
  on public.profiles for select
  to authenticated
  using ((select auth.uid()) = id);

create policy "Actualizar mi perfil"
  on public.profiles for update
  to authenticated
  using ((select auth.uid()) = id)
  with check ((select auth.uid()) = id);

-- Sin políticas de INSERT/DELETE: el perfil lo crea el trigger de alta
-- y se elimina en cascada al borrar el usuario de auth.

-- Crear el perfil automáticamente al registrarse.
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.profiles (id, full_name)
  values (
    new.id,
    nullif(left(coalesce(new.raw_user_meta_data ->> 'full_name', ''), 120), '')
  );
  return new;
end;
$$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- ---------------------------------------------------------------------
-- Cuentas de dinero (efectivo, banco, tarjeta de débito, etc.)
-- El saldo actual se deriva del saldo inicial; en la Fase 2 se le
-- sumarán los movimientos registrados (ingresos/gastos/ajustes).
-- ---------------------------------------------------------------------
create table public.financial_accounts (
  id                     uuid primary key default gen_random_uuid(),
  user_id                uuid not null default auth.uid() references auth.users (id) on delete cascade,
  name                   text not null check (char_length(btrim(name)) between 1 and 60),
  kind                   text not null default 'banco'
                         check (kind in ('efectivo', 'banco', 'ahorro', 'digital', 'otro')),
  currency               char(3) not null references public.currencies (code),
  opening_balance_minor  bigint not null default 0
                         check (opening_balance_minor between -100000000000000 and 100000000000000),
  is_archived            boolean not null default false,
  created_at             timestamptz not null default now(),
  updated_at             timestamptz not null default now()
);

create index financial_accounts_user_idx on public.financial_accounts (user_id) where not is_archived;

-- Evita cuentas duplicadas con el mismo nombre (solo entre las activas).
create unique index financial_accounts_unique_name
  on public.financial_accounts (user_id, lower(btrim(name)))
  where not is_archived;

create trigger financial_accounts_set_updated_at
  before update on public.financial_accounts
  for each row execute function public.set_updated_at();

alter table public.financial_accounts enable row level security;

create policy "Leer mis cuentas"
  on public.financial_accounts for select
  to authenticated
  using ((select auth.uid()) = user_id);

create policy "Crear mis cuentas"
  on public.financial_accounts for insert
  to authenticated
  with check ((select auth.uid()) = user_id);

create policy "Actualizar mis cuentas"
  on public.financial_accounts for update
  to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

create policy "Eliminar mis cuentas"
  on public.financial_accounts for delete
  to authenticated
  using ((select auth.uid()) = user_id);

-- Una cuenta no puede cambiar de dueño.
create or replace function public.prevent_owner_change()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  if new.user_id is distinct from old.user_id then
    raise exception 'No se puede cambiar el propietario de un registro'
      using errcode = '42501';
  end if;
  return new;
end;
$$;

create trigger financial_accounts_owner_immutable
  before update on public.financial_accounts
  for each row execute function public.prevent_owner_change();

-- ---------------------------------------------------------------------
-- Bitácora de actividad (rastreabilidad de cada operación importante)
-- ---------------------------------------------------------------------
create table public.activity_log (
  id          bigint generated always as identity primary key,
  user_id     uuid not null references auth.users (id) on delete cascade,
  entity      text not null,
  entity_id   uuid,
  action      text not null check (action in ('crear', 'actualizar', 'eliminar')),
  summary     jsonb not null default '{}'::jsonb,
  created_at  timestamptz not null default now()
);

create index activity_log_user_created_idx on public.activity_log (user_id, created_at desc);

alter table public.activity_log enable row level security;

create policy "Leer mi actividad"
  on public.activity_log for select
  to authenticated
  using ((select auth.uid()) = user_id);

-- Solo lectura para clientes: nadie escribe la bitácora directamente.
revoke insert, update, delete, truncate on public.activity_log from anon, authenticated;

create or replace function public.log_financial_account_change()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_row public.financial_accounts;
  v_action text;
  v_summary jsonb;
begin
  if tg_op = 'DELETE' then
    v_row := old;
    v_action := 'eliminar';
  elsif tg_op = 'INSERT' then
    v_row := new;
    v_action := 'crear';
  else
    v_row := new;
    v_action := 'actualizar';
  end if;

  v_summary := jsonb_build_object(
    'name', v_row.name,
    'currency', v_row.currency,
    'balance_minor', v_row.opening_balance_minor
  );

  if tg_op = 'UPDATE' then
    if new.opening_balance_minor is distinct from old.opening_balance_minor then
      v_summary := v_summary || jsonb_build_object('previous_balance_minor', old.opening_balance_minor);
    end if;
    if new.is_archived and not old.is_archived then
      v_summary := v_summary || jsonb_build_object('archived', true);
    end if;
  end if;

  insert into public.activity_log (user_id, entity, entity_id, action, summary)
  values (v_row.user_id, 'cuenta', v_row.id, v_action, v_summary);

  return null;
end;
$$;

create trigger financial_accounts_activity
  after insert or update or delete on public.financial_accounts
  for each row execute function public.log_financial_account_change();

-- ---------------------------------------------------------------------
-- Defensa en profundidad: el rol anónimo no toca datos de usuario.
-- ---------------------------------------------------------------------
revoke all on public.profiles, public.financial_accounts, public.activity_log from anon;
revoke execute on function public.handle_new_user() from anon, authenticated;
revoke execute on function public.log_financial_account_change() from anon, authenticated;

-- ---------------------------------------------------------------------
-- Permisos explícitos para la API de datos (no dependemos de que el
-- proyecto conceda acceso automático a las tablas nuevas). Solo lo
-- mínimo que usa la app; RLS sigue filtrando fila por fila.
-- ---------------------------------------------------------------------
grant usage on schema public to anon, authenticated;
grant select on public.currencies to anon, authenticated;
grant select, update on public.profiles to authenticated;
grant select, insert, update, delete on public.financial_accounts to authenticated;
grant select on public.activity_log to authenticated;
