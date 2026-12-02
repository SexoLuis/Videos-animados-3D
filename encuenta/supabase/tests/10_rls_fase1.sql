-- Pruebas de aislamiento entre usuarios (RLS) y de la bitácora · Fase 1
-- Ejecutar con: npm run test:db   (requiere PostgreSQL local)
\set ON_ERROR_STOP on
begin;

insert into auth.users (id, email, raw_user_meta_data) values
  ('11111111-1111-1111-1111-111111111111', 'ana@prueba.local', '{"full_name":"Ana"}'),
  ('22222222-2222-2222-2222-222222222222', 'beto@prueba.local', '{}');

-- El trigger de alta creó ambos perfiles.
do $$ begin
  assert (select count(*) from public.profiles) = 2, 'deben existir 2 perfiles';
  assert (select full_name from public.profiles where id = '11111111-1111-1111-1111-111111111111') = 'Ana', 'nombre desde metadata';
end $$;

-- ---------- Usuario A ----------
set local role authenticated;
set local request.jwt.claim.sub = '11111111-1111-1111-1111-111111111111';

insert into public.financial_accounts (name, kind, currency, opening_balance_minor)
values ('Banco A', 'banco', 'USD', 125050);

do $$ begin
  assert (select count(*) from public.profiles) = 1, 'A solo ve su perfil';
  assert (select count(*) from public.financial_accounts) = 1, 'A ve su cuenta';
  assert (select count(*) from public.activity_log) = 1, 'la creación quedó en bitácora';
end $$;

-- A no puede crear una cuenta a nombre de B.
do $$ begin
  begin
    insert into public.financial_accounts (user_id, name, currency)
    values ('22222222-2222-2222-2222-222222222222', 'Intruso', 'USD');
    raise exception 'FALLO: A insertó una cuenta para B';
  exception when insufficient_privilege then null; -- RLS bloquea (42501)
  end;
end $$;

-- A no puede escribir la bitácora.
do $$ begin
  begin
    insert into public.activity_log (user_id, entity, action) values ('11111111-1111-1111-1111-111111111111', 'x', 'crear');
    raise exception 'FALLO: la bitácora aceptó una escritura directa';
  exception when insufficient_privilege then null;
  end;
end $$;

-- Moneda inexistente rechazada.
do $$ begin
  begin
    insert into public.financial_accounts (name, currency) values ('Euros', 'EUR');
    raise exception 'FALLO: aceptó moneda no habilitada';
  exception when foreign_key_violation then null;
  end;
end $$;

-- Nombre duplicado rechazado.
do $$ begin
  begin
    insert into public.financial_accounts (name, currency) values ('  banco a ', 'USD');
    raise exception 'FALLO: aceptó cuenta duplicada';
  exception when unique_violation then null;
  end;
end $$;

-- ---------- Usuario B ----------
set local request.jwt.claim.sub = '22222222-2222-2222-2222-222222222222';

do $$ begin
  assert (select count(*) from public.financial_accounts) = 0, 'B no ve cuentas de A';
  assert (select count(*) from public.activity_log) = 0, 'B no ve la bitácora de A';
end $$;

-- B intenta modificar y borrar la cuenta de A: 0 filas afectadas.
update public.financial_accounts set opening_balance_minor = 0;
delete from public.financial_accounts;
update public.profiles set full_name = 'Hackeado' where id = '11111111-1111-1111-1111-111111111111';

-- ---------- Usuario A otra vez ----------
set local request.jwt.claim.sub = '11111111-1111-1111-1111-111111111111';
do $$ begin
  assert (select opening_balance_minor from public.financial_accounts) = 125050, 'el saldo de A sigue intacto';
  assert (select full_name from public.profiles) = 'Ana', 'el perfil de A sigue intacto';
end $$;

-- A no puede regalar su cuenta a B.
do $$ begin
  begin
    update public.financial_accounts set user_id = '22222222-2222-2222-2222-222222222222';
    raise exception 'FALLO: se cambió el propietario';
  exception when insufficient_privilege then null;
  end;
end $$;

-- Actualización de saldo queda registrada con el saldo anterior.
update public.financial_accounts set opening_balance_minor = 100000;
do $$ begin
  assert (select (summary ->> 'previous_balance_minor')::bigint from public.activity_log
          where action = 'actualizar' order by id desc limit 1) = 125050, 'bitácora guarda saldo anterior';
end $$;

-- ---------- Anónimo ----------
reset role;
set local role anon;
set local request.jwt.claim.sub = '';
do $$ begin
  assert (select count(*) from public.currencies) = 2, 'anon puede leer monedas';
end $$;
do $$ begin
  begin
    perform 1 from public.financial_accounts;
    raise exception 'FALLO: anon leyó cuentas';
  exception when insufficient_privilege then null;
  end;
end $$;

reset role;
\echo 'OK · RLS Fase 1: todas las pruebas pasaron'
rollback;
