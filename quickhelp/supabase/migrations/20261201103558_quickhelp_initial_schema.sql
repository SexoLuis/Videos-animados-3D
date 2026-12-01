-- ============ PROFILES ============
create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text not null check (char_length(display_name) between 1 and 80),
  city text check (char_length(city) <= 80),
  avatar_url text,
  created_at timestamptz not null default now()
);
alter table public.profiles enable row level security;

create policy "Profiles are visible to everyone" on public.profiles
  for select to anon, authenticated using (true);
create policy "Users update their own profile" on public.profiles
  for update to authenticated
  using ((select auth.uid()) = id) with check ((select auth.uid()) = id);

-- Create a profile automatically when someone signs up (private schema, not exposed)
create schema if not exists private;
create or replace function private.handle_new_user()
returns trigger language plpgsql security definer set search_path = '' as $$
begin
  insert into public.profiles (id, display_name, city)
  values (
    new.id,
    coalesce(nullif(trim(new.raw_user_meta_data->>'full_name'), ''), split_part(new.email, '@', 1)),
    nullif(trim(new.raw_user_meta_data->>'city'), '')
  );
  return new;
end $$;
revoke all on function private.handle_new_user() from public, anon, authenticated;
create trigger on_auth_user_created after insert on auth.users
  for each row execute function private.handle_new_user();

-- ============ FREE ITEMS ============
create table public.free_items (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null default auth.uid() references public.profiles(id) on delete cascade,
  title text not null check (char_length(title) between 2 and 100),
  description text check (char_length(description) <= 1000),
  category text not null check (category in ('furniture','electronics','appliances','home')),
  image_path text,
  neighborhood text check (char_length(neighborhood) <= 80),
  city text not null check (char_length(city) between 2 and 80),
  state text not null default 'VA' check (char_length(state) = 2),
  status text not null default 'available' check (status in ('available','pending','claimed')),
  created_at timestamptz not null default now()
);
create index free_items_owner_idx on public.free_items(owner_id);
create index free_items_feed_idx on public.free_items(created_at desc);
alter table public.free_items enable row level security;

create policy "Free items are visible to everyone" on public.free_items
  for select to anon, authenticated using (true);
create policy "Users post their own items" on public.free_items
  for insert to authenticated with check ((select auth.uid()) = owner_id);
create policy "Owners update their items" on public.free_items
  for update to authenticated
  using ((select auth.uid()) = owner_id) with check ((select auth.uid()) = owner_id);
create policy "Owners delete their items" on public.free_items
  for delete to authenticated using ((select auth.uid()) = owner_id);

-- ============ SERVICE OFFERS ============
create table public.service_offers (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null default auth.uid() references public.profiles(id) on delete cascade,
  category text not null check (category in ('assembly','moving','yard','cleaning','repairs','delivery','general')),
  title text not null check (char_length(title) between 2 and 100),
  description text check (char_length(description) <= 1000),
  city text not null check (char_length(city) between 2 and 80),
  state text not null default 'VA' check (char_length(state) = 2),
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);
create index service_offers_owner_idx on public.service_offers(owner_id);
create index service_offers_category_idx on public.service_offers(category) where is_active;
alter table public.service_offers enable row level security;

create policy "Active offers are visible to everyone" on public.service_offers
  for select to anon, authenticated using (is_active or (select auth.uid()) = owner_id);
create policy "Users publish their own offers" on public.service_offers
  for insert to authenticated with check ((select auth.uid()) = owner_id);
create policy "Owners update their offers" on public.service_offers
  for update to authenticated
  using ((select auth.uid()) = owner_id) with check ((select auth.uid()) = owner_id);
create policy "Owners delete their offers" on public.service_offers
  for delete to authenticated using ((select auth.uid()) = owner_id);

-- ============ REQUESTS (claim an item / ask for help) ============
create table public.item_requests (
  id uuid primary key default gen_random_uuid(),
  item_id uuid not null references public.free_items(id) on delete cascade,
  requester_id uuid not null default auth.uid() references public.profiles(id) on delete cascade,
  message text check (char_length(message) <= 500),
  status text not null default 'pending' check (status in ('pending','accepted','declined')),
  created_at timestamptz not null default now(),
  unique (item_id, requester_id)
);
create index item_requests_requester_idx on public.item_requests(requester_id);
alter table public.item_requests enable row level security;

create policy "Requester or item owner can see a request" on public.item_requests
  for select to authenticated using (
    (select auth.uid()) = requester_id
    or exists (select 1 from public.free_items i where i.id = item_id and i.owner_id = (select auth.uid()))
  );
create policy "Users request items they do not own" on public.item_requests
  for insert to authenticated with check (
    (select auth.uid()) = requester_id
    and exists (select 1 from public.free_items i where i.id = item_id and i.owner_id <> (select auth.uid()) and i.status <> 'claimed')
  );
create policy "Requesters cancel their requests" on public.item_requests
  for delete to authenticated using ((select auth.uid()) = requester_id);

create table public.service_requests (
  id uuid primary key default gen_random_uuid(),
  offer_id uuid not null references public.service_offers(id) on delete cascade,
  requester_id uuid not null default auth.uid() references public.profiles(id) on delete cascade,
  message text check (char_length(message) <= 500),
  status text not null default 'pending' check (status in ('pending','accepted','declined')),
  created_at timestamptz not null default now()
);
create index service_requests_offer_idx on public.service_requests(offer_id);
create index service_requests_requester_idx on public.service_requests(requester_id);
alter table public.service_requests enable row level security;

create policy "Requester or helper can see a request" on public.service_requests
  for select to authenticated using (
    (select auth.uid()) = requester_id
    or exists (select 1 from public.service_offers o where o.id = offer_id and o.owner_id = (select auth.uid()))
  );
create policy "Users ask others for help" on public.service_requests
  for insert to authenticated with check (
    (select auth.uid()) = requester_id
    and exists (select 1 from public.service_offers o where o.id = offer_id and o.owner_id <> (select auth.uid()) and o.is_active)
  );
create policy "Requesters cancel their requests" on public.service_requests
  for delete to authenticated using ((select auth.uid()) = requester_id);

-- Explicit Data API grants (RLS above decides which rows)
grant select on public.profiles, public.free_items, public.service_offers to anon;
grant select, update on public.profiles to authenticated;
grant select, insert, update, delete on public.free_items, public.service_offers to authenticated;
grant select, insert, delete on public.item_requests, public.service_requests to authenticated;

-- ============ STORAGE: item photos ============
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('item-photos', 'item-photos', true, 5242880, array['image/jpeg','image/png','image/webp','image/heic'])
on conflict (id) do nothing;

create policy "Users upload photos to their own folder" on storage.objects
  for insert to authenticated
  with check (bucket_id = 'item-photos' and (storage.foldername(name))[1] = (select auth.uid())::text);
create policy "Users delete their own photos" on storage.objects
  for delete to authenticated
  using (bucket_id = 'item-photos' and (storage.foldername(name))[1] = (select auth.uid())::text);
