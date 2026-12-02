-- Fase 4: deudas, metas y que nada se descuente dos veces.
\set ON_ERROR_STOP on
begin;
insert into auth.users (id, email, raw_user_meta_data) values
  ('eeeeeeee-0000-0000-0000-000000000005', 'e5@prueba.local', '{}'),
  ('ffffffff-0000-0000-0000-000000000006', 'f6@prueba.local', '{}');
set local role authenticated;
set local request.jwt.claim.sub = 'eeeeeeee-0000-0000-0000-000000000005';

insert into public.financial_accounts (id, name, currency, opening_balance_minor) values
  ('eeeeeeee-1111-0000-0000-000000000001', 'Banco', 'USD', 200000),
  ('eeeeeeee-1111-0000-0000-000000000002', 'Pesos', 'MXN', 1000000);
insert into public.debts (id, name, currency, opening_balance_minor, apr_bp, min_payment_minor, due_day)
values ('eeeeeeee-3333-0000-0000-000000000001', 'Tarjeta', 'USD', 150000, 2499, 5000, 15);

-- Pago directo a la deuda: baja la cuenta y baja la deuda.
insert into public.transactions (account_id, kind, amount_minor, currency, occurred_on, category, debt_id)
values ('eeeeeeee-1111-0000-0000-000000000001', 'gasto', -30000, 'USD', public.user_today(auth.uid()), 'deudas', 'eeeeeeee-3333-0000-0000-000000000001');
do $$ begin
  assert (select balance_minor from public.debt_balances) = 120000, 'deuda baja a 1200';
  assert (select balance_minor from public.account_balances where name = 'Banco') = 170000, 'cuenta baja a 1700';
end $$;

-- Pago programado ligado a la deuda: al registrarlo también baja la deuda.
insert into public.planned_items (id, direction, name, category, amount_minor, currency, frequency, start_on, debt_id)
values ('eeeeeeee-2222-0000-0000-000000000001', 'pago', 'Pago Tarjeta', 'deudas', 5000, 'USD', 'mensual', '2026-12-15', 'eeeeeeee-3333-0000-0000-000000000001');
select public.settle_planned_item('eeeeeeee-2222-0000-0000-000000000001', '2026-12-15', 'eeeeeeee-1111-0000-0000-000000000001', 5000, public.user_today(auth.uid()));
do $$ begin
  assert (select balance_minor from public.debt_balances) = 115000, 'pago programado baja la deuda';
end $$;

-- Pagar una deuda en USD desde una cuenta en MXN: rechazado.
do $$ begin
  begin
    insert into public.transactions (account_id, kind, amount_minor, currency, occurred_on, category, debt_id)
    values ('eeeeeeee-1111-0000-0000-000000000002', 'gasto', -100, 'MXN', '2026-12-02', 'deudas', 'eeeeeeee-3333-0000-0000-000000000001');
    raise exception 'FALLO: mezcló monedas en deuda';
  exception when invalid_parameter_value then null;
  end;
end $$;

-- Meta de ahorro: apartar 500 deja el saldo igual y baja lo libre.
insert into public.savings_goals (id, name, currency, target_minor, account_id)
values ('eeeeeeee-4444-0000-0000-000000000001', 'Viaje', 'USD', 100000, 'eeeeeeee-1111-0000-0000-000000000001');
select public.contribute_to_goal('eeeeeeee-4444-0000-0000-000000000001', 50000, '2026-12-02');
do $$ begin
  assert (select balance_minor from public.account_balances where name = 'Banco') = 165000, 'el saldo no cambia';
  assert (select goals_minor from public.account_balances where name = 'Banco') = 50000, 'meta apartada';
  assert public.account_free_minor('eeeeeeee-1111-0000-0000-000000000001') = 115000, 'libre = 1650 − 500';
end $$;

-- No se puede apartar para una meta más de lo libre, ni reservar dinero ya ahorrado.
do $$ begin
  begin
    perform public.contribute_to_goal('eeeeeeee-4444-0000-0000-000000000001', 115001, '2026-12-02');
    raise exception 'FALLO: meta sin fondos';
  exception when raise_exception then null;
  end;
  begin
    perform public.contribute_to_goal('eeeeeeee-4444-0000-0000-000000000001', -50001, '2026-12-02');
    raise exception 'FALLO: retiró de más';
  exception when invalid_parameter_value then null;
  end;
end $$;
insert into public.planned_items (id, direction, name, category, amount_minor, currency, frequency, start_on)
values ('eeeeeeee-2222-0000-0000-000000000002', 'pago', 'Carro', 'transporte', 200000, 'USD', 'unica', '2027-01-20');
do $$ begin
  begin
    perform public.set_reservation('eeeeeeee-2222-0000-0000-000000000002', '2027-01-20', 'eeeeeeee-1111-0000-0000-000000000001', 115001);
    raise exception 'FALLO: reservó dinero de la meta';
  exception when raise_exception then null;
  end;
end $$;
select public.contribute_to_goal('eeeeeeee-4444-0000-0000-000000000001', -20000, '2026-12-02');
do $$ begin
  assert (select saved_minor from public.goal_progress) = 30000, 'retiro parcial';
end $$;

-- Tipo de cambio manual.
insert into public.manual_exchange_rates (base, quote, rate_ppm, rate_on, note) values ('USD', 'MXN', 17250000, '2026-12-02', 'Casa de cambio');

-- Otro usuario no ve nada.
set local request.jwt.claim.sub = 'ffffffff-0000-0000-0000-000000000006';
do $$ begin
  assert (select count(*) from public.debt_balances) = 0, 'aislamiento deudas';
  assert (select count(*) from public.goal_progress) = 0, 'aislamiento metas';
  assert (select count(*) from public.manual_exchange_rates) = 0, 'aislamiento tipo de cambio';
  begin
    perform public.contribute_to_goal('eeeeeeee-4444-0000-0000-000000000001', 1, '2026-12-02');
    raise exception 'FALLO: aportó a meta ajena';
  exception when insufficient_privilege then null;
  end;
end $$;
rollback;
\echo '✓ Fase 4: deudas, metas, tipo de cambio y aislamiento correctos'
