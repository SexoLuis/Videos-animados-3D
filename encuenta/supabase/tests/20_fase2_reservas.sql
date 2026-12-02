-- Pruebas de la Fase 2: saldos, reservas sin doble descuento, pagos y aislamiento.
\set ON_ERROR_STOP on
begin;

insert into auth.users (id, email, raw_user_meta_data) values
  ('aaaaaaaa-0000-0000-0000-000000000001', 'a2@prueba.local', '{}'),
  ('bbbbbbbb-0000-0000-0000-000000000002', 'b2@prueba.local', '{}');

set local role authenticated;
set local request.jwt.claim.sub = 'aaaaaaaa-0000-0000-0000-000000000001';

insert into public.financial_accounts (id, name, currency, opening_balance_minor) values
  ('aaaaaaaa-1111-0000-0000-000000000001', 'Banco', 'USD', 120000),
  ('aaaaaaaa-1111-0000-0000-000000000002', 'Pesos', 'MXN', 500000);

insert into public.planned_items (id, direction, name, category, amount_minor, currency, frequency, start_on)
values ('aaaaaaaa-2222-0000-0000-000000000001', 'pago', 'Renta', 'vivienda', 80000, 'USD', 'mensual', '2026-12-01');

-- Movimientos: el saldo = inicial + movimientos.
insert into public.transactions (account_id, kind, amount_minor, currency, occurred_on, category)
values ('aaaaaaaa-1111-0000-0000-000000000001', 'ingreso', 50000, 'USD', '2026-12-02', 'sueldo'),
       ('aaaaaaaa-1111-0000-0000-000000000001', 'gasto', -2550, 'USD', '2026-12-02', 'comida');

do $$ begin
  assert (select balance_minor from public.account_balances where name = 'Banco') = 167450, 'saldo con movimientos';
end $$;

-- Signo incorrecto rechazado.
do $$ begin
  begin
    insert into public.transactions (account_id, kind, amount_minor, currency, occurred_on, category)
    values ('aaaaaaaa-1111-0000-0000-000000000001', 'gasto', 100, 'USD', '2026-12-02', 'comida');
    raise exception 'FALLO: gasto positivo aceptado';
  exception when check_violation then null;
  end;
end $$;

-- Moneda distinta a la de la cuenta rechazada.
do $$ begin
  begin
    insert into public.transactions (account_id, kind, amount_minor, currency, occurred_on, category)
    values ('aaaaaaaa-1111-0000-0000-000000000001', 'ingreso', 100, 'MXN', '2026-12-02', 'sueldo');
    raise exception 'FALLO: moneda mezclada aceptada';
  exception when invalid_parameter_value then null;
  end;
end $$;

-- Apartar 300 y luego subir a 500: sigue habiendo UNA sola reserva activa.
select public.set_reservation('aaaaaaaa-2222-0000-0000-000000000001', '2026-12-01', 'aaaaaaaa-1111-0000-0000-000000000001', 30000);
select public.set_reservation('aaaaaaaa-2222-0000-0000-000000000001', '2026-12-01', 'aaaaaaaa-1111-0000-0000-000000000001', 50000);
do $$ begin
  assert (select count(*) from public.reservations where status = 'activa') = 1, 'una sola reserva activa';
  assert (select reserved_minor from public.account_balances where name = 'Banco') = 50000, 'reservado 500';
  -- Reservar NO cambia el saldo.
  assert (select balance_minor from public.account_balances where name = 'Banco') = 167450, 'la reserva no toca el saldo';
end $$;

-- No se puede apartar más de lo que cuesta el pago, ni en otra moneda.
do $$ begin
  begin
    perform public.set_reservation('aaaaaaaa-2222-0000-0000-000000000001', '2026-12-01', 'aaaaaaaa-1111-0000-0000-000000000001', 80001);
    raise exception 'FALLO: reserva mayor al pago';
  exception when invalid_parameter_value then null;
  end;
  begin
    perform public.set_reservation('aaaaaaaa-2222-0000-0000-000000000001', '2026-12-01', 'aaaaaaaa-1111-0000-0000-000000000002', 1000);
    raise exception 'FALLO: reserva en otra moneda';
  exception when invalid_parameter_value then null;
  end;
end $$;

-- No se puede apartar más dinero del que hay libre en la cuenta.
insert into public.planned_items (id, direction, name, category, amount_minor, currency, frequency, start_on)
values ('aaaaaaaa-2222-0000-0000-000000000002', 'pago', 'Carro', 'transporte', 9000000, 'USD', 'unica', '2026-12-20');
do $$ begin
  begin
    perform public.set_reservation('aaaaaaaa-2222-0000-0000-000000000002', '2026-12-20', 'aaaaaaaa-1111-0000-0000-000000000001', 117451);
    raise exception 'FALLO: reservó más de lo libre';
  exception when raise_exception then null;
  end;
end $$;
-- Justo lo libre (167450 − 50000) sí se puede.
select public.set_reservation('aaaaaaaa-2222-0000-0000-000000000002', '2026-12-20', 'aaaaaaaa-1111-0000-0000-000000000001', 117450);
select public.set_reservation('aaaaaaaa-2222-0000-0000-000000000002', '2026-12-20', 'aaaaaaaa-1111-0000-0000-000000000001', 0);
do $$ begin
  assert (select status from public.reservations where planned_item_id = 'aaaaaaaa-2222-0000-0000-000000000002') = 'liberada', 'cantidad 0 libera';
end $$;

-- Pagar la renta (800): el saldo baja 800 y lo apartado deja de contar. Nunca se descuenta dos veces.
select public.settle_planned_item('aaaaaaaa-2222-0000-0000-000000000001', '2026-12-01', 'aaaaaaaa-1111-0000-0000-000000000001', 80000, '2026-12-02');
do $$ begin
  assert (select balance_minor from public.account_balances where name = 'Banco') = 87450, 'saldo tras pagar';
  assert (select reserved_minor from public.account_balances where name = 'Banco') = 0, 'reserva ya no comprometida';
  assert (select status from public.reservations where planned_item_id = 'aaaaaaaa-2222-0000-0000-000000000001') = 'pagada', 'reserva pagada';
end $$;

-- El mismo pago no se puede registrar dos veces, ni apartar después de pagado.
do $$ begin
  begin
    perform public.settle_planned_item('aaaaaaaa-2222-0000-0000-000000000001', '2026-12-01', 'aaaaaaaa-1111-0000-0000-000000000001', 80000, '2026-12-02');
    raise exception 'FALLO: pago duplicado';
  exception when unique_violation then null;
  end;
  begin
    perform public.set_reservation('aaaaaaaa-2222-0000-0000-000000000001', '2026-12-01', 'aaaaaaaa-1111-0000-0000-000000000001', 100);
    raise exception 'FALLO: reservó un pago ya hecho';
  exception when invalid_parameter_value then null;
  end;
end $$;

-- Si se borra el gasto del pago, el dinero vuelve y la reserva se reactiva.
delete from public.transactions where planned_item_id = 'aaaaaaaa-2222-0000-0000-000000000001';
do $$ begin
  assert (select balance_minor from public.account_balances where name = 'Banco') = 167450, 'saldo restaurado';
  assert (select reserved_minor from public.account_balances where name = 'Banco') = 50000, 'reserva reactivada';
end $$;

-- Pausar el pago libera lo apartado.
update public.planned_items set is_active = false where id = 'aaaaaaaa-2222-0000-0000-000000000001';
do $$ begin
  assert (select reserved_minor from public.account_balances where name = 'Banco') = 0, 'pausar libera';
end $$;

-- Ajuste de saldo: registra la diferencia.
select public.adjust_account_balance('aaaaaaaa-1111-0000-0000-000000000001', 100000, '2026-12-02');
do $$ begin
  assert (select balance_minor from public.account_balances where name = 'Banco') = 100000, 'ajuste aplicado';
  assert (select amount_minor from public.transactions where kind = 'ajuste') = -67450, 'diferencia registrada';
  assert (select count(*) from public.activity_log where entity = 'movimiento') >= 4, 'movimientos en bitácora';
end $$;

-- Los clientes no pueden escribir reservas directamente.
do $$ begin
  begin
    insert into public.reservations (account_id, planned_item_id, due_on, amount_minor, currency)
    values ('aaaaaaaa-1111-0000-0000-000000000001', 'aaaaaaaa-2222-0000-0000-000000000001', '2027-01-01', 100, 'USD');
    raise exception 'FALLO: reserva directa aceptada';
  exception when insufficient_privilege then null;
  end;
end $$;

-- ---------- Usuario B: no ve ni toca nada de A ----------
set local request.jwt.claim.sub = 'bbbbbbbb-0000-0000-0000-000000000002';
do $$ begin
  assert (select count(*) from public.transactions) = 0, 'B no ve movimientos de A';
  assert (select count(*) from public.planned_items) = 0, 'B no ve pagos de A';
  assert (select count(*) from public.reservations) = 0, 'B no ve reservas de A';
  assert (select count(*) from public.account_balances) = 0, 'B no ve saldos de A';
  begin
    perform public.set_reservation('aaaaaaaa-2222-0000-0000-000000000002', '2026-12-20', 'aaaaaaaa-1111-0000-0000-000000000001', 100);
    raise exception 'FALLO: B reservó en cuenta de A';
  exception when insufficient_privilege then null;
  end;
  begin
    perform public.adjust_account_balance('aaaaaaaa-1111-0000-0000-000000000001', 0, '2026-12-02');
    raise exception 'FALLO: B ajustó cuenta de A';
  exception when insufficient_privilege then null;
  end;
  begin
    insert into public.transactions (account_id, kind, amount_minor, currency, occurred_on, category)
    values ('aaaaaaaa-1111-0000-0000-000000000001', 'gasto', -100, 'USD', '2026-12-02', 'comida');
    raise exception 'FALLO: B escribió en cuenta de A';
  exception when insufficient_privilege then null;
  end;
end $$;

rollback;
\echo '✓ Fase 2: saldos, reservas, pagos y aislamiento correctos'
