-- =====================================================================
-- EnCuenta · Fase 5 · Comparador de envíos de dinero.
--   Solo cotizaciones reales: las que el usuario copia de la app del
--   proveedor (fuente "manual") o las de una integración autorizada.
--   Nunca se guardan precios inventados.
-- =====================================================================
create table public.remittance_quotes (
  id              uuid primary key default gen_random_uuid(),
  user_id         uuid not null default auth.uid() references auth.users (id) on delete cascade,
  provider        text not null check (char_length(btrim(provider)) between 1 and 40),
  source          text not null default 'manual' check (source in ('manual', 'wise_api')),
  send_currency   char(3) not null references public.currencies (code),
  receive_currency char(3) not null references public.currencies (code),
  -- Lo que pagas en total (envío + comisión) y lo que recibe tu familia.
  pay_minor       bigint not null check (pay_minor > 0 and pay_minor <= 100000000000),
  fee_minor       bigint check (fee_minor >= 0),
  receive_minor   bigint not null check (receive_minor > 0 and receive_minor <= 10000000000000),
  quoted_at       timestamptz not null default now(),
  note            text check (char_length(note) <= 80),
  created_at      timestamptz not null default now(),
  check (send_currency <> receive_currency),
  check (fee_minor is null or fee_minor < pay_minor)
);
create index remittance_quotes_user_idx on public.remittance_quotes (user_id, quoted_at desc);

alter table public.remittance_quotes enable row level security;
create policy "Leer mis cotizaciones" on public.remittance_quotes for select to authenticated using ((select auth.uid()) = user_id);
create policy "Crear mis cotizaciones" on public.remittance_quotes for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "Eliminar mis cotizaciones" on public.remittance_quotes for delete to authenticated using ((select auth.uid()) = user_id);
revoke all on public.remittance_quotes from anon;
grant select, insert, delete on public.remittance_quotes to authenticated;
