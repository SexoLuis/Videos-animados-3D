-- =====================================================================
-- EnCuenta · Fase 3 · Aplicar un plan de reparto en un solo paso.
-- Cada línea SUMA a lo ya apartado para ese pago (nunca duplica: sigue
-- habiendo una sola reserva activa por pago y fecha). Todo o nada.
-- =====================================================================
create or replace function public.apply_reservation_plan(p_account_id uuid, p_lines jsonb)
returns integer
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_uid uuid := auth.uid();
  v_line jsonb;
  v_item uuid;
  v_due date;
  v_add bigint;
  v_current bigint;
  v_count integer := 0;
begin
  if v_uid is null then raise exception 'Sin sesión' using errcode = '42501'; end if;
  if jsonb_typeof(p_lines) <> 'array' or jsonb_array_length(p_lines) > 200 then
    raise exception 'Plan inválido' using errcode = '22023';
  end if;

  for v_line in select * from jsonb_array_elements(p_lines) loop
    v_item := (v_line ->> 'item_id')::uuid;
    v_due := (v_line ->> 'due_on')::date;
    v_add := (v_line ->> 'add_minor')::bigint;
    if v_add is null or v_add < 0 then raise exception 'Cantidad inválida' using errcode = '22023'; end if;
    if v_add = 0 then continue; end if;

    select coalesce(sum(amount_minor), 0) into v_current from public.reservations
     where planned_item_id = v_item and due_on = v_due and status = 'activa' and user_id = v_uid;

    perform public.set_reservation(v_item, v_due, p_account_id, v_current + v_add);
    v_count := v_count + 1;
  end loop;
  return v_count;
end;
$$;

revoke execute on function public.apply_reservation_plan(uuid, jsonb) from public, anon;
grant execute on function public.apply_reservation_plan(uuid, jsonb) to authenticated;
