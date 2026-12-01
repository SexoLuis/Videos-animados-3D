-- FAREPLAY — initial schema (Stage 3).
-- Principles enforced on the SERVER, not trusted from the client:
--   * Prices are computed here from pricing_config (flat $1 platform fee).
--   * Ride status changes follow the state machine below.
--   * Every table has Row Level Security; clients cannot write tables directly,
--     only through the SECURITY DEFINER functions, which check ownership.
-- Payments, GPS and driver verification are NOT integrated (demo).

create extension if not exists pgcrypto;

-- ------------------------------------------------------------------ config
create table public.pricing_config (
  id int primary key default 1 check (id = 1),
  platform_fee numeric(10,2) not null default 1.00,
  base_fare numeric(10,2) not null default 2.00,
  per_mile numeric(10,2) not null default 1.05,
  per_minute numeric(10,2) not null default 0.20,
  minimum_driver_fare numeric(10,2) not null default 5.00,
  taxes_and_fees numeric(10,2) not null default 0,
  road_factor numeric not null default 1.3,
  avg_speed_mph numeric not null default 24,
  overhead_minutes numeric not null default 2
);
insert into public.pricing_config default values;

-- Demo places (until a geocoding provider is connected).
create table public.places (
  id text primary key,
  name text not null,
  address text not null,
  lat double precision not null,
  lng double precision not null
);
insert into public.places (id, name, address, lat, lng) values
  ('monroe-park', 'Monroe Park', '620 W Main St, Richmond, VA', 37.5465, -77.4512),
  ('capitol', 'Virginia State Capitol', '1000 Bank St, Richmond, VA', 37.5387, -77.4336),
  ('main-st-station', 'Main Street Station', '1500 E Main St, Richmond, VA', 37.532, -77.429),
  ('shockoe', 'Shockoe Bottom', '17th St Farmers Market, Richmond, VA', 37.5306, -77.4268),
  ('browns-island', 'Brown''s Island', '500 Tredegar St, Richmond, VA', 37.5355, -77.444),
  ('carytown', 'Carytown', 'W Cary St, Richmond, VA', 37.5547, -77.484),
  ('scotts-addition', 'Scott''s Addition', 'W Leigh St, Richmond, VA', 37.57, -77.474),
  ('maymont', 'Maymont', '1700 Hampton St, Richmond, VA', 37.5363, -77.4762),
  ('vmfa', 'Virginia Museum of Fine Arts', '200 N Arthur Ashe Blvd, Richmond, VA', 37.5565, -77.4747),
  ('u-richmond', 'University of Richmond', '410 Westhampton Way, Richmond, VA', 37.5741, -77.5397),
  ('stony-point', 'Stony Point Fashion Park', '9200 Stony Point Pkwy, Richmond, VA', 37.5199, -77.5967),
  ('short-pump', 'Short Pump Town Center', '11800 W Broad St, Henrico, VA', 37.654, -77.62),
  ('ric-airport', 'Richmond International Airport (RIC)', '1 Richard E Byrd Terminal Dr, VA', 37.5052, -77.3197);

-- ------------------------------------------------------------------ people
create table public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  name text not null check (char_length(name) between 2 and 60),
  email text not null,
  role text not null check (role in ('rider', 'driver', 'admin')),
  suspended boolean not null default false,
  created_at timestamptz not null default now()
);

create table public.driver_profiles (
  user_id uuid primary key references public.profiles (id) on delete cascade,
  make text not null,
  model text not null,
  color text not null,
  plate text not null,
  verification text not null default 'pending_integration',
  online boolean not null default false,
  lat double precision not null default 37.548,
  lng double precision not null default -77.46,
  updated_at timestamptz not null default now()
);

-- ------------------------------------------------------------------ rides
create table public.rides (
  id uuid primary key default gen_random_uuid(),
  rider_id uuid not null references public.profiles (id),
  rider_name text not null,
  pickup jsonb not null,
  dropoff jsonb not null,
  distance_mi numeric(6,1) not null,
  duration_min int not null,
  driver_fare numeric(10,2) not null,
  platform_fee numeric(10,2) not null,
  taxes_and_fees numeric(10,2) not null,
  tip numeric(10,2) not null default 0,
  total numeric(10,2) not null,
  status text not null default 'requested' check (status in
    ('requested','accepted','driver_en_route','picked_up','in_progress','completed','cancelled')),
  status_at timestamptz not null default clock_timestamp(),
  history jsonb not null default '[]',
  created_at timestamptz not null default clock_timestamp(),
  driver_id uuid references public.profiles (id),
  driver jsonb,
  declined_by uuid[] not null default '{}',
  wants_simulated_driver boolean not null default false,
  cancelled_by text check (cancelled_by in ('rider', 'driver')),
  payment jsonb,
  check (total = driver_fare + platform_fee + taxes_and_fees + tip)
);
create unique index rides_one_active_per_rider on public.rides (rider_id)
  where status in ('requested','accepted','driver_en_route','picked_up','in_progress');
create unique index rides_one_active_per_driver on public.rides (driver_id)
  where driver_id is not null and status in ('accepted','driver_en_route','picked_up','in_progress');
create index rides_open on public.rides (status) where status = 'requested';

-- ------------------------------------------------------------------ helpers
create or replace function public._ms(t timestamptz) returns bigint
language sql immutable as $$ select (extract(epoch from t) * 1000)::bigint $$;

create or replace function public._me() returns public.profiles
language plpgsql stable security definer set search_path = public as $$
declare p public.profiles;
begin
  select * into p from public.profiles where id = auth.uid();
  if p.id is null then raise exception 'Please sign in.' using errcode = 'P0001'; end if;
  if p.suspended then raise exception 'This account is suspended. Contact support.' using errcode = 'P0001'; end if;
  return p;
end $$;

create or replace function public.is_online_driver(uid uuid) returns boolean
language sql stable security definer set search_path = public as $$
  select exists (
    select 1 from public.driver_profiles d join public.profiles p on p.id = d.user_id
    where d.user_id = uid and d.online and not p.suspended)
$$;

create or replace function public._set_status(r_id uuid, s text) returns void
language plpgsql security definer set search_path = public as $$
declare t timestamptz := clock_timestamp();
begin
  update public.rides set
    status = s,
    status_at = t,
    history = history || jsonb_build_array(jsonb_build_object('status', s, 'at', public._ms(t))),
    payment = case when s = 'completed'
      then jsonb_build_object('status', 'demo_not_charged', 'recordedAt', public._ms(t)) else payment end
  where id = r_id;
end $$;

create or replace function public._next_status(s text) returns text
language sql immutable as $$
  select case s when 'accepted' then 'driver_en_route' when 'driver_en_route' then 'picked_up'
    when 'picked_up' then 'in_progress' when 'in_progress' then 'completed' end
$$;

/** Point near p where a driver "is" when they accept (demo). */
create or replace function public._nearby(p jsonb, seed uuid) returns jsonb
language sql immutable as $$
  select jsonb_build_object(
    'lat', (p->>'lat')::float8 + sin(a) * 0.012,
    'lng', (p->>'lng')::float8 + cos(a) * 0.015)
  from (select radians((('x' || substr(seed::text, 1, 8))::bit(32)::int & 2147483647) % 360) as a) s
$$;

-- ------------------------------------------------------------------ pricing
create or replace function public.quote_trip(p_pickup text, p_dropoff text) returns jsonb
language plpgsql stable security definer set search_path = public as $$
declare
  a public.places; b public.places; c public.pricing_config;
  miles numeric; mins int; fare numeric;
begin
  select * into a from public.places where id = p_pickup;
  select * into b from public.places where id = p_dropoff;
  if a.id is null or b.id is null then raise exception 'Unknown place.' using errcode = 'P0001'; end if;
  if a.id = b.id then raise exception 'Pickup and destination must be different.' using errcode = 'P0001'; end if;
  select * into c from public.pricing_config where id = 1;
  miles := round((2 * 3958.8 * asin(least(1, sqrt(
      power(sin(radians(b.lat - a.lat) / 2), 2) +
      cos(radians(a.lat)) * cos(radians(b.lat)) * power(sin(radians(b.lng - a.lng) / 2), 2))))
    * c.road_factor)::numeric, 1);
  mins := greatest(3, round(miles * 60 / c.avg_speed_mph) + c.overhead_minutes);
  fare := round(greatest(c.minimum_driver_fare, c.base_fare + c.per_mile * miles + c.per_minute * mins), 2);
  return jsonb_build_object(
    'pickup', to_jsonb(a), 'dropoff', to_jsonb(b),
    'distanceMi', miles, 'durationMin', mins,
    'quote', jsonb_build_object(
      'driverFare', fare, 'platformFee', c.platform_fee, 'taxesAndFees', c.taxes_and_fees,
      'tip', 0, 'total', fare + c.platform_fee + c.taxes_and_fees));
end $$;

-- ------------------------------------------------------------------ accounts
create or replace function public.create_profile(p_name text, p_role text) returns public.profiles
language plpgsql security definer set search_path = public as $$
declare p public.profiles; n text := btrim(regexp_replace(coalesce(p_name, ''), '\s+', ' ', 'g'));
begin
  if auth.uid() is null then raise exception 'Please sign in.' using errcode = 'P0001'; end if;
  if p_role not in ('rider', 'driver') then raise exception 'Invalid role.' using errcode = 'P0001'; end if;
  if char_length(n) < 2 or char_length(n) > 60 then raise exception 'Please enter your name.' using errcode = 'P0001'; end if;
  insert into public.profiles (id, name, email, role)
  values (auth.uid(), n, coalesce((select email from auth.users where id = auth.uid()), ''), p_role)
  on conflict (id) do nothing;
  select * into p from public.profiles where id = auth.uid();
  return p;
end $$;

create or replace function public.complete_driver_onboarding(p_make text, p_model text, p_color text, p_plate text)
returns void language plpgsql security definer set search_path = public as $$
declare me public.profiles := public._me();
  mk text := left(btrim(p_make), 30); md text := left(btrim(p_model), 30);
  cl text := left(btrim(p_color), 20); pl text := upper(left(btrim(p_plate), 10));
begin
  if me.role <> 'driver' then raise exception 'Driver account not found.' using errcode = 'P0001'; end if;
  if mk = '' or md = '' or cl = '' or char_length(pl) < 2 then
    raise exception 'Please complete all vehicle fields.' using errcode = 'P0001'; end if;
  insert into public.driver_profiles (user_id, make, model, color, plate)
  values (me.id, mk, md, cl, pl)
  on conflict (user_id) do update set make = mk, model = md, color = cl, plate = pl, updated_at = now();
end $$;

create or replace function public.set_driver_online(p_online boolean) returns void
language plpgsql security definer set search_path = public as $$
declare me public.profiles := public._me();
begin
  update public.driver_profiles set online = p_online, updated_at = now() where user_id = me.id;
  if not found then raise exception 'Finish driver onboarding first.' using errcode = 'P0001'; end if;
end $$;

-- ------------------------------------------------------------------ ride lifecycle
create or replace function public.request_ride(p_pickup text, p_dropoff text) returns uuid
language plpgsql security definer set search_path = public as $$
declare me public.profiles := public._me(); q jsonb := public.quote_trip(p_pickup, p_dropoff); new_id uuid;
begin
  if me.role <> 'rider' then raise exception 'Rider account not found.' using errcode = 'P0001'; end if;
  if exists (select 1 from public.rides where rider_id = me.id
             and status in ('requested','accepted','driver_en_route','picked_up','in_progress')) then
    raise exception 'You already have an active ride.' using errcode = 'P0001'; end if;
  insert into public.rides (rider_id, rider_name, pickup, dropoff, distance_mi, duration_min,
    driver_fare, platform_fee, taxes_and_fees, total, history)
  values (me.id, me.name, q->'pickup', q->'dropoff', (q->>'distanceMi')::numeric, (q->>'durationMin')::int,
    (q->'quote'->>'driverFare')::numeric, (q->'quote'->>'platformFee')::numeric,
    (q->'quote'->>'taxesAndFees')::numeric, (q->'quote'->>'total')::numeric,
    jsonb_build_array(jsonb_build_object('status', 'requested', 'at', public._ms(clock_timestamp()))))
  returning id into new_id;
  return new_id;
end $$;

create or replace function public.accept_ride(p_ride uuid) returns void
language plpgsql security definer set search_path = public as $$
declare me public.profiles := public._me(); r public.rides; d public.driver_profiles;
begin
  select * into d from public.driver_profiles where user_id = me.id;
  if d.user_id is null then raise exception 'Finish driver onboarding first.' using errcode = 'P0001'; end if;
  if not d.online then raise exception 'Go online to accept rides.' using errcode = 'P0001'; end if;
  select * into r from public.rides where id = p_ride for update;
  if r.id is null or r.status <> 'requested' or r.wants_simulated_driver then
    raise exception 'This request is no longer available.' using errcode = 'P0001'; end if;
  if exists (select 1 from public.rides where driver_id = me.id
             and status in ('accepted','driver_en_route','picked_up','in_progress')) then
    raise exception 'Finish your current trip first.' using errcode = 'P0001'; end if;
  update public.rides set driver_id = me.id, driver = jsonb_build_object(
      'id', me.id, 'name', me.name, 'simulated', false, 'start', public._nearby(r.pickup, r.id),
      'vehicle', jsonb_build_object('make', d.make, 'model', d.model, 'color', d.color, 'plate', d.plate))
  where id = p_ride;
  perform public._set_status(p_ride, 'accepted');
end $$;

create or replace function public.decline_ride(p_ride uuid) returns void
language plpgsql security definer set search_path = public as $$
declare me public.profiles := public._me();
begin
  update public.rides set declined_by = array_append(declined_by, me.id)
  where id = p_ride and status = 'requested' and not (me.id = any (declined_by));
end $$;

create or replace function public.advance_ride(p_ride uuid) returns void
language plpgsql security definer set search_path = public as $$
declare me public.profiles := public._me(); r public.rides; nxt text;
begin
  select * into r from public.rides where id = p_ride for update;
  if r.id is null or r.driver_id is distinct from me.id then raise exception 'Ride not found.' using errcode = 'P0001'; end if;
  nxt := public._next_status(r.status);
  if nxt is null then raise exception 'This trip cannot be advanced.' using errcode = 'P0001'; end if;
  perform public._set_status(p_ride, nxt);
end $$;

create or replace function public.cancel_ride(p_ride uuid) returns void
language plpgsql security definer set search_path = public as $$
declare me public.profiles := public._me(); r public.rides; by_role text;
begin
  select * into r from public.rides where id = p_ride for update;
  if r.id is null then raise exception 'Ride not found.' using errcode = 'P0001'; end if;
  if r.rider_id = me.id then
    by_role := 'rider';
    if r.status not in ('requested','accepted','driver_en_route') then
      raise exception 'This ride can no longer be cancelled.' using errcode = 'P0001'; end if;
  elsif r.driver_id = me.id then
    by_role := 'driver';
    if r.status not in ('accepted','driver_en_route') then
      raise exception 'This ride can no longer be cancelled.' using errcode = 'P0001'; end if;
  else
    raise exception 'Not allowed.' using errcode = 'P0001';
  end if;
  update public.rides set cancelled_by = by_role where id = p_ride;
  perform public._set_status(p_ride, 'cancelled');
end $$;

/** Tip after the ride — 100% to the driver. */
create or replace function public.set_tip(p_ride uuid, p_tip numeric) returns void
language plpgsql security definer set search_path = public as $$
declare me public.profiles := public._me(); r public.rides; t numeric := round(coalesce(p_tip, -1), 2);
begin
  if t < 0 or t > 500 then raise exception 'Invalid tip amount.' using errcode = 'P0001'; end if;
  select * into r from public.rides where id = p_ride for update;
  if r.id is null or r.rider_id <> me.id then raise exception 'Ride not found.' using errcode = 'P0001'; end if;
  if r.status <> 'completed' then raise exception 'You can tip after the ride is completed.' using errcode = 'P0001'; end if;
  update public.rides set tip = t, total = driver_fare + platform_fee + taxes_and_fees + t where id = p_ride;
end $$;

-- ------------------------------------------------------------------ simulated demo driver
create or replace function public.use_simulated_driver(p_ride uuid) returns void
language plpgsql security definer set search_path = public as $$
declare me public.profiles := public._me();
begin
  update public.rides set wants_simulated_driver = true, status_at = clock_timestamp()
  where id = p_ride and rider_id = me.id and status = 'requested';
end $$;

/** Advances the caller's simulated ride when the current step's time has elapsed. */
create or replace function public.sim_tick(p_ride uuid) returns void
language plpgsql security definer set search_path = public as $$
declare me public.profiles := public._me(); r public.rides; wait_ms int; nxt text;
begin
  select * into r from public.rides where id = p_ride and rider_id = me.id and wants_simulated_driver for update;
  if r.id is null then return; end if;
  wait_ms := case r.status when 'requested' then 3000 when 'accepted' then 2000 when 'driver_en_route' then 9000
    when 'picked_up' then 2500 when 'in_progress' then 12000 end;
  if wait_ms is null or public._ms(clock_timestamp()) - public._ms(r.status_at) < wait_ms then return; end if;
  if r.status = 'requested' then
    update public.rides set driver = jsonb_build_object(
        'id', 'sim-driver', 'name', 'Jordan (demo driver)', 'simulated', true, 'start', public._nearby(r.pickup, r.id),
        'vehicle', jsonb_build_object('make', 'Toyota', 'model', 'Camry', 'color', 'Gray', 'plate', 'DEMO-123'))
    where id = p_ride;
    perform public._set_status(p_ride, 'accepted');
  else
    nxt := public._next_status(r.status);
    if nxt is not null then perform public._set_status(p_ride, nxt); end if;
  end if;
end $$;

-- ------------------------------------------------------------------ security
alter table public.pricing_config enable row level security;
alter table public.places enable row level security;
alter table public.profiles enable row level security;
alter table public.driver_profiles enable row level security;
alter table public.rides enable row level security;

create policy "pricing readable" on public.pricing_config for select using (true);
create policy "places readable" on public.places for select using (true);
create policy "own profile" on public.profiles for select using (id = auth.uid());
create policy "own driver profile" on public.driver_profiles for select using (user_id = auth.uid());
create policy "rider, assigned driver, or online driver for open requests" on public.rides for select using (
  rider_id = auth.uid()
  or driver_id = auth.uid()
  or (status = 'requested' and not wants_simulated_driver
      and not (auth.uid() = any (declined_by)) and public.is_online_driver(auth.uid()))
);
-- No insert/update/delete policies: all writes go through the functions above.

revoke all on all tables in schema public from anon, authenticated;
grant select on public.pricing_config, public.places to anon, authenticated;
grant select on public.profiles, public.driver_profiles, public.rides to authenticated;

-- Supabase grants EXECUTE on new functions to anon/authenticated by default:
-- revoke everything, then allow only the public API (internal _helpers stay private).
revoke execute on all functions in schema public from public, anon, authenticated;
grant execute on function
  public.quote_trip(text, text), public.create_profile(text, text),
  public.complete_driver_onboarding(text, text, text, text), public.set_driver_online(boolean),
  public.request_ride(text, text), public.accept_ride(uuid), public.decline_ride(uuid),
  public.advance_ride(uuid), public.cancel_ride(uuid), public.set_tip(uuid, numeric),
  public.use_simulated_driver(uuid), public.sim_tick(uuid), public.is_online_driver(uuid)
to authenticated;

-- Realtime: clients get row changes they are allowed to see.
alter publication supabase_realtime add table public.rides;
alter publication supabase_realtime add table public.driver_profiles;
