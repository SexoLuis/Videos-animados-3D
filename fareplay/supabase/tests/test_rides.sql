-- Behavioral tests for the FAREPLAY schema, run as real "authenticated" users with RLS on.
insert into auth.users values
  ('00000000-0000-0000-0000-00000000000a', 'riley@example.com'),
  ('00000000-0000-0000-0000-00000000000b', 'dana@example.com'),
  ('00000000-0000-0000-0000-00000000000c', 'sam@example.com'),
  ('00000000-0000-0000-0000-00000000000d', 'eve@example.com');

create function pg_temp.as_user(u text) returns void language sql as
  $$ select set_config('request.jwt.claim.sub', u, false) $$;
create function pg_temp.expect_error(q text, msg text) returns void language plpgsql as $$
declare failed boolean := false; err text;
begin
  begin
    execute q;
  exception when others then
    failed := true; err := sqlerrm;
  end;
  if not failed then raise exception 'EXPECTED FAILURE did not happen: %', q; end if;
  if err not like '%' || msg || '%' then raise exception 'wrong error for %: % (wanted %)', q, err, msg; end if;
end $$;
grant execute on all functions in schema pg_temp to authenticated;

set role authenticated;

-- Sanity check of the helper itself
do $$ begin
  perform pg_temp.expect_error('select 1', 'x');
  raise exception 'helper-broken';
exception when others then
  if sqlerrm not like 'EXPECTED FAILURE%' then raise; end if;
end $$;

-- Accounts
select pg_temp.as_user('00000000-0000-0000-0000-00000000000a');
select pg_temp.expect_error($$select create_profile('A', 'rider')$$, 'enter your name');
select pg_temp.expect_error($$select create_profile('Riley', 'admin')$$, 'Invalid role');
select create_profile('Riley   Rider', 'rider');
select pg_temp.as_user('00000000-0000-0000-0000-00000000000b');
select create_profile('Dana Driver', 'driver');
select pg_temp.expect_error($$select set_driver_online(true)$$, 'onboarding');
select complete_driver_onboarding('Honda', 'Civic', 'Blue', 'vfp2026');
select set_driver_online(true);
select pg_temp.as_user('00000000-0000-0000-0000-00000000000c');
select create_profile('Sam Second', 'driver');
select complete_driver_onboarding('Ford', 'Focus', 'Red', 'SAM1');
select set_driver_online(true);
select pg_temp.as_user('00000000-0000-0000-0000-00000000000d');
select create_profile('Eve Other', 'rider');

-- Internal helpers cannot be called by users
select pg_temp.expect_error($$select _set_status(gen_random_uuid(), 'completed')$$, 'permission denied');
select pg_temp.expect_error($$select _me()$$, 'permission denied');

-- Direct writes are blocked
select pg_temp.expect_error($$insert into rides (rider_id) values (auth.uid())$$, 'permission denied');
select pg_temp.expect_error($$update profiles set suspended = false$$, 'permission denied');
select pg_temp.expect_error($$update pricing_config set platform_fee = 5$$, 'permission denied');

-- Quote is computed server-side with the flat $1 fee
do $$ declare q jsonb := quote_trip('monroe-park', 'carytown'); begin
  assert (q->'quote'->>'platformFee')::numeric = 1.00, 'platform fee must be $1';
  assert (q->'quote'->>'total')::numeric = (q->'quote'->>'driverFare')::numeric + 1, 'total = fare + $1';
end $$;
select pg_temp.expect_error($$select quote_trip('carytown', 'carytown')$$, 'must be different');

-- Rider requests
select pg_temp.as_user('00000000-0000-0000-0000-00000000000a');
create temp table ctx as select request_ride('monroe-park', 'carytown') as ride;
grant select on ctx to authenticated;
select pg_temp.expect_error($$select request_ride('monroe-park', 'maymont')$$, 'already have an active ride');
select pg_temp.expect_error($$select accept_ride((select ride from ctx))$$, 'onboarding');

-- Another rider cannot see it; online drivers can
select pg_temp.as_user('00000000-0000-0000-0000-00000000000d');
do $$ begin assert (select count(*) from rides) = 0, 'other rider must not see ride'; end $$;
select pg_temp.as_user('00000000-0000-0000-0000-00000000000c');
do $$ begin assert (select count(*) from rides) = 1, 'online driver sees open request'; end $$;
select decline_ride((select ride from ctx));
do $$ begin assert (select count(*) from rides) = 0, 'declined request hidden'; end $$;

-- Driver accepts; second driver can no longer take it
select pg_temp.as_user('00000000-0000-0000-0000-00000000000b');
select accept_ride((select ride from ctx));
select pg_temp.as_user('00000000-0000-0000-0000-00000000000c');
select pg_temp.expect_error($$select accept_ride((select ride from ctx))$$, 'no longer available');
select pg_temp.expect_error($$select advance_ride((select ride from ctx))$$, 'Ride not found');

-- Lifecycle
select pg_temp.as_user('00000000-0000-0000-0000-00000000000b');
select advance_ride((select ride from ctx));  -- driver_en_route
select advance_ride((select ride from ctx));  -- picked_up
select pg_temp.as_user('00000000-0000-0000-0000-00000000000a');
select pg_temp.expect_error($$select cancel_ride((select ride from ctx))$$, 'can no longer be cancelled');
select pg_temp.expect_error($$select set_tip((select ride from ctx), 3)$$, 'after the ride is completed');
select pg_temp.as_user('00000000-0000-0000-0000-00000000000b');
select advance_ride((select ride from ctx));  -- in_progress
select advance_ride((select ride from ctx));  -- completed
select pg_temp.expect_error($$select advance_ride((select ride from ctx))$$, 'cannot be advanced');

-- Tip: 100% to driver, total consistent
select pg_temp.as_user('00000000-0000-0000-0000-00000000000a');
select pg_temp.expect_error($$select set_tip((select ride from ctx), -1)$$, 'Invalid tip');
select set_tip((select ride from ctx), 3);
do $$ declare r rides; begin
  select * into r from rides where id = (select ride from ctx);
  assert r.status = 'completed';
  assert r.tip = 3 and r.total = r.driver_fare + 1 + 3, 'tip and total';
  assert r.payment->>'status' = 'demo_not_charged';
  assert jsonb_array_length(r.history) = 6, 'history has every status';
  assert r.driver->'vehicle'->>'plate' = 'VFP2026';
end $$;
select pg_temp.as_user('00000000-0000-0000-0000-00000000000b');
do $$ begin assert (select tip from rides where id = (select ride from ctx)) = 3, 'driver sees tip'; end $$;

-- Simulated driver path
select pg_temp.as_user('00000000-0000-0000-0000-00000000000a');
create temp table ctx2 as select request_ride('carytown', 'maymont') as ride;
grant select on ctx2 to authenticated;
select use_simulated_driver((select ride from ctx2));
select pg_temp.as_user('00000000-0000-0000-0000-00000000000b');
do $$ begin assert not exists (select 1 from rides where id = (select ride from ctx2)), 'sim ride hidden from real drivers'; end $$;
reset role;
update rides set status_at = now() - interval '1 minute' where id = (select ride from ctx2);
set role authenticated;
select pg_temp.as_user('00000000-0000-0000-0000-00000000000a');
select sim_tick((select ride from ctx2));
do $$ begin assert (select status from rides where id = (select ride from ctx2)) = 'accepted'; end $$;
select sim_tick((select ride from ctx2));  -- too soon: no change
do $$ begin assert (select status from rides where id = (select ride from ctx2)) = 'accepted', 'respects timing'; end $$;
select cancel_ride((select ride from ctx2));

-- Suspension blocks actions
reset role;
update profiles set suspended = true where id = '00000000-0000-0000-0000-00000000000d';
set role authenticated;
select pg_temp.as_user('00000000-0000-0000-0000-00000000000d');
select pg_temp.expect_error($$select request_ride('monroe-park', 'maymont')$$, 'suspended');

-- Anonymous users cannot call ride functions
reset role; set role anon;
select pg_temp.expect_error($$select request_ride('monroe-park', 'maymont')$$, 'permission denied');
reset role;
