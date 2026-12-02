-- Pruebas de la Fase 5: cotizaciones de envío, validaciones y aislamiento.
\set ON_ERROR_STOP on
begin;
insert into auth.users (id, email, raw_user_meta_data) values
  ('ffffffff-0000-0000-0000-000000000001', 'a5@prueba.local', '{}'),
  ('ffffffff-0000-0000-0000-000000000002', 'b5@prueba.local', '{}');
set local role authenticated;
set local request.jwt.claim.sub = 'ffffffff-0000-0000-0000-000000000001';

insert into public.remittance_quotes (provider, send_currency, receive_currency, pay_minor, fee_minor, receive_minor)
values ('Proveedor DEMO', 'USD', 'MXN', 50399, 399, 860000);

do $$ begin
  begin
    insert into public.remittance_quotes (provider, send_currency, receive_currency, pay_minor, receive_minor)
    values ('X', 'USD', 'USD', 100, 100);
    raise exception 'FALLO: misma moneda aceptada';
  exception when check_violation then null;
  end;
  begin
    insert into public.remittance_quotes (provider, send_currency, receive_currency, pay_minor, fee_minor, receive_minor)
    values ('X', 'USD', 'MXN', 100, 100, 1000);
    raise exception 'FALLO: comisión igual al pago aceptada';
  exception when check_violation then null;
  end;
  begin
    insert into public.remittance_quotes (provider, send_currency, receive_currency, pay_minor, receive_minor)
    values ('X', 'USD', 'MXN', 0, 1000);
    raise exception 'FALLO: pago cero aceptado';
  exception when check_violation then null;
  end;
end $$;

set local request.jwt.claim.sub = 'ffffffff-0000-0000-0000-000000000002';
do $$ begin
  assert (select count(*) from public.remittance_quotes) = 0, 'B no ve cotizaciones de A';
  begin
    insert into public.remittance_quotes (user_id, provider, send_currency, receive_currency, pay_minor, receive_minor)
    values ('ffffffff-0000-0000-0000-000000000001', 'X', 'USD', 'MXN', 100, 1000);
    raise exception 'FALLO: B escribió como A';
  exception when insufficient_privilege then null;
  end;
end $$;
rollback;
\echo '✓ Fase 5: cotizaciones de envío y aislamiento correctos'
