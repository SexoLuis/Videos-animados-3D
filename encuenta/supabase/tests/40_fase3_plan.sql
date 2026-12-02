-- Aplicar un plan: suma a lo apartado, no duplica, y es todo o nada.
\set ON_ERROR_STOP on
begin;
insert into auth.users (id, email, raw_user_meta_data) values ('dddddddd-0000-0000-0000-000000000004', 'd4@prueba.local', '{}');
set local role authenticated;
set local request.jwt.claim.sub = 'dddddddd-0000-0000-0000-000000000004';

insert into public.financial_accounts (id, name, currency, opening_balance_minor)
values ('dddddddd-1111-0000-0000-000000000001', 'Banco', 'USD', 100000);
insert into public.planned_items (id, direction, name, category, amount_minor, currency, frequency, start_on) values
  ('dddddddd-2222-0000-0000-000000000001', 'pago', 'Renta', 'vivienda', 80000, 'USD', 'mensual', '2027-01-01'),
  ('dddddddd-2222-0000-0000-000000000002', 'pago', 'Luz', 'servicios', 10000, 'USD', 'mensual', '2027-01-05');

select public.apply_reservation_plan('dddddddd-1111-0000-0000-000000000001',
  '[{"item_id":"dddddddd-2222-0000-0000-000000000001","due_on":"2027-01-01","add_minor":40000},
    {"item_id":"dddddddd-2222-0000-0000-000000000002","due_on":"2027-01-05","add_minor":10000}]');
-- Segundo cheque: suma 40000 más a la renta.
select public.apply_reservation_plan('dddddddd-1111-0000-0000-000000000001',
  '[{"item_id":"dddddddd-2222-0000-0000-000000000001","due_on":"2027-01-01","add_minor":40000}]');
do $$ begin
  assert (select count(*) from public.reservations where status = 'activa') = 2, 'una reserva por pago';
  assert (select amount_minor from public.reservations where planned_item_id = 'dddddddd-2222-0000-0000-000000000001' and status = 'activa') = 80000, 'renta completa';
  assert (select reserved_minor from public.account_balances) = 90000, 'total apartado';
end $$;

-- Todo o nada: si una línea falla, no se aplica ninguna.
do $$ begin
  begin
    perform public.apply_reservation_plan('dddddddd-1111-0000-0000-000000000001',
      '[{"item_id":"dddddddd-2222-0000-0000-000000000002","due_on":"2027-02-05","add_minor":5000},
        {"item_id":"dddddddd-2222-0000-0000-000000000001","due_on":"2027-02-01","add_minor":80000}]');
    raise exception 'FALLO: aceptó un plan sin fondos';
  exception when raise_exception then null;
  end;
  assert (select reserved_minor from public.account_balances) = 90000, 'nada cambió';
end $$;
rollback;
\echo '✓ Fase 3: aplicar plan suma, no duplica y es todo o nada'
