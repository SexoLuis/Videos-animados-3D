-- Un movimiento con fecha futura no toca el saldo hasta su día.
\set ON_ERROR_STOP on
begin;
insert into auth.users (id, email, raw_user_meta_data) values
  ('cccccccc-0000-0000-0000-000000000003', 'c3@prueba.local', '{}');
set local role authenticated;
set local request.jwt.claim.sub = 'cccccccc-0000-0000-0000-000000000003';

insert into public.financial_accounts (id, name, currency, opening_balance_minor)
values ('cccccccc-1111-0000-0000-000000000001', 'Truist', 'USD', 120000);

insert into public.transactions (account_id, kind, amount_minor, currency, occurred_on, category) values
  ('cccccccc-1111-0000-0000-000000000001', 'gasto', -20000, 'USD', public.user_today(auth.uid()) + 8, 'comida'),
  ('cccccccc-1111-0000-0000-000000000001', 'ingreso', 50000, 'USD', public.user_today(auth.uid()) + 3, 'sueldo'),
  ('cccccccc-1111-0000-0000-000000000001', 'gasto', -1000, 'USD', public.user_today(auth.uid()), 'comida');

do $$ begin
  assert (select balance_minor from public.account_balances) = 119000, 'solo cuenta el gasto de hoy';
  assert (select scheduled_out_minor from public.account_balances) = 20000, 'gasto futuro queda programado';
  assert (select scheduled_in_minor from public.account_balances) = 50000, 'ingreso futuro no suma';
end $$;

-- Lo libre para apartar descuenta el gasto programado: 119000 − 20000 = 99000.
insert into public.planned_items (id, direction, name, category, amount_minor, currency, frequency, start_on)
values ('cccccccc-2222-0000-0000-000000000001', 'pago', 'Grande', 'vivienda', 500000, 'USD', 'unica', '2027-01-01');
do $$ begin
  begin
    perform public.set_reservation('cccccccc-2222-0000-0000-000000000001', '2027-01-01', 'cccccccc-1111-0000-0000-000000000001', 99001);
    raise exception 'FALLO: apartó dinero comprometido por un gasto programado';
  exception when raise_exception then null;
  end;
  perform public.set_reservation('cccccccc-2222-0000-0000-000000000001', '2027-01-01', 'cccccccc-1111-0000-0000-000000000001', 99000);
end $$;
rollback;
\echo '✓ Movimientos futuros: no tocan el saldo antes de su fecha'
