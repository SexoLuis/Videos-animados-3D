-- Pruebas de la Fase 6: eliminar cuenta borra todo y solo lo propio.
\set ON_ERROR_STOP on
begin;
insert into auth.users (id, email, raw_user_meta_data) values
  ('99999999-0000-0000-0000-000000000001', 'a6@prueba.local', '{}'),
  ('99999999-0000-0000-0000-000000000002', 'b6@prueba.local', '{}');
set local role authenticated;
set local request.jwt.claim.sub = '99999999-0000-0000-0000-000000000001';
insert into public.financial_accounts (id, name, currency, opening_balance_minor)
values ('99999999-1111-0000-0000-000000000001', 'Banco', 'USD', 1000);
insert into public.transactions (account_id, kind, amount_minor, currency, occurred_on, category)
values ('99999999-1111-0000-0000-000000000001', 'gasto', -100, 'USD', '2026-12-01', 'comida');
insert into public.debts (name, currency, opening_balance_minor) values ('Tarjeta', 'USD', 500);

set local request.jwt.claim.sub = '99999999-0000-0000-0000-000000000002';
insert into public.financial_accounts (name, currency, opening_balance_minor) values ('Banco B', 'MXN', 1000);

-- Sin la palabra exacta no borra.
do $$ begin
  begin
    perform public.delete_my_account('si');
    raise exception 'FALLO: borró sin confirmar';
  exception when invalid_parameter_value then null;
  end;
end $$;

set local request.jwt.claim.sub = '99999999-0000-0000-0000-000000000001';
select public.delete_my_account('ELIMINAR');
reset role;
do $$ begin
  assert not exists (select 1 from auth.users where id = '99999999-0000-0000-0000-000000000001'), 'usuario A borrado';
  assert (select count(*) from public.financial_accounts where user_id = '99999999-0000-0000-0000-000000000001') = 0, 'cuentas de A borradas';
  assert (select count(*) from public.transactions where user_id = '99999999-0000-0000-0000-000000000001') = 0, 'movimientos de A borrados';
  assert (select count(*) from public.debts where user_id = '99999999-0000-0000-0000-000000000001') = 0, 'deudas de A borradas';
  assert (select count(*) from public.activity_log where user_id = '99999999-0000-0000-0000-000000000001') = 0, 'bitácora de A borrada';
  assert (select count(*) from public.financial_accounts where user_id = '99999999-0000-0000-0000-000000000002') = 1, 'B intacto';
  assert (select count(*) from public.activity_log where user_id = '99999999-0000-0000-0000-000000000002') >= 1, 'bitácora de B intacta';
end $$;
rollback;
\echo '✓ Fase 6: eliminar cuenta correcto'
