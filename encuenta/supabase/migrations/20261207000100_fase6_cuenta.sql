-- =====================================================================
-- EnCuenta · Fase 6 · Eliminar cuenta.
--   * Al borrar un usuario, todo lo suyo se borra en cascada. La bitácora
--     no debe intentar escribir registros de un usuario que ya no existe.
--   * delete_my_account(): el propio usuario borra su cuenta y TODOS sus datos.
-- =====================================================================
create or replace function public.skip_log_for_deleted_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  if not exists (select 1 from auth.users u where u.id = new.user_id) then
    return null; -- el usuario se está eliminando: no hay nada que registrar
  end if;
  return new;
end;
$$;
revoke execute on function public.skip_log_for_deleted_user() from public, anon, authenticated;

create trigger activity_log_skip_deleted_user
  before insert on public.activity_log
  for each row execute function public.skip_log_for_deleted_user();

create or replace function public.delete_my_account(p_confirm text)
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_uid uuid := auth.uid();
begin
  if v_uid is null then raise exception 'Sin sesión' using errcode = '42501'; end if;
  if p_confirm is distinct from 'ELIMINAR' then
    raise exception 'Escribe ELIMINAR para confirmar' using errcode = '22023';
  end if;
  delete from auth.users where id = v_uid;
end;
$$;
revoke execute on function public.delete_my_account(text) from public, anon;
grant execute on function public.delete_my_account(text) to authenticated;
