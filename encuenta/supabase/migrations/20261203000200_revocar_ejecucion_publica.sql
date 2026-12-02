-- Las funciones de trigger de la Fase 1 conservaban EXECUTE para PUBLIC.
-- No sirven fuera de un trigger, pero se cierra el acceso por defensa en profundidad.
revoke execute on function public.handle_new_user() from public;
revoke execute on function public.log_financial_account_change() from public;
