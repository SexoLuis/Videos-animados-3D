-- Security hardening suggested by the Supabase advisor: pin search_path on helper functions.
alter function public._ms(timestamptz) set search_path = '';
alter function public._next_status(text) set search_path = '';
alter function public._nearby(jsonb, uuid) set search_path = '';
