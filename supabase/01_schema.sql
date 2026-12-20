-- NeuroHaven database schema. Paste into Supabase > SQL Editor > New query, then Run.

create extension if not exists pgcrypto;

create table if not exists families (
  id uuid primary key default gen_random_uuid(),
  user_id uuid unique references auth.users on delete cascade, -- null for demo families
  parent_name text not null,
  city text not null default 'Bengaluru',
  neighbourhood text,
  lat double precision,
  lng double precision,
  bio text,
  verification text not null default 'community' check (verification in ('community', 'pending', 'verified')),
  is_demo boolean not null default false,
  created_at timestamptz not null default now()
);

create table if not exists children (
  id uuid primary key default gen_random_uuid(),
  family_id uuid not null references families on delete cascade,
  first_name text not null,
  age int not null check (age between 1 and 18),
  noise_tolerance int not null default 3 check (noise_tolerance between 1 and 5),
  crowd_tolerance int not null default 3 check (crowd_tolerance between 1 and 5),
  interests text[] not null default '{}',
  communication text not null default 'Speaks fluently',
  avoid text[] not null default '{}',
  notes text
);

create table if not exists connections (
  id uuid primary key default gen_random_uuid(),
  from_family uuid not null references families on delete cascade,
  to_family uuid not null references families on delete cascade,
  status text not null default 'pending' check (status in ('pending', 'accepted', 'skipped')),
  created_at timestamptz not null default now(),
  unique (from_family, to_family)
);

create table if not exists messages (
  id uuid primary key default gen_random_uuid(),
  connection_id uuid not null references connections on delete cascade,
  sender_family uuid not null references families on delete cascade,
  body text not null check (length(body) between 1 and 2000),
  created_at timestamptz not null default now()
);

create table if not exists spaces (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  host_name text not null,
  neighbourhood text not null,
  city text not null default 'Bengaluru',
  lat double precision not null,
  lng double precision not null,
  price_per_hour int not null, -- in rupees
  capacity int not null,
  description text not null,
  noise_level int not null check (noise_level between 1 and 5),
  lighting text not null check (lighting in ('dim', 'natural', 'adjustable')),
  quiet_corner boolean not null default false,
  fenced boolean not null default false,
  sensory_tools boolean not null default false,
  image_url text,
  rating numeric(2, 1) not null default 4.5
);

create table if not exists bookings (
  id uuid primary key default gen_random_uuid(),
  space_id uuid not null references spaces on delete cascade,
  organiser_family uuid not null references families on delete cascade,
  starts_at timestamptz not null,
  hours int not null check (hours between 1 and 6),
  total_price int not null,
  status text not null default 'confirmed' check (status in ('confirmed', 'cancelled')),
  created_at timestamptz not null default now()
);

create table if not exists booking_families (
  booking_id uuid not null references bookings on delete cascade,
  family_id uuid not null references families on delete cascade,
  share int not null,
  paid boolean not null default false,
  primary key (booking_id, family_id)
);

create table if not exists reviews (
  id uuid primary key default gen_random_uuid(),
  booking_id uuid not null references bookings on delete cascade,
  family_id uuid not null references families on delete cascade,
  space_rating int not null check (space_rating between 1 and 5),
  would_meet_again boolean not null default true,
  notes text,
  created_at timestamptz not null default now(),
  unique (booking_id, family_id)
);

-- Helpers (security definer so policies don't recurse)
create or replace function my_family_id() returns uuid
language sql stable security definer set search_path = public as $$
  select id from families where user_id = auth.uid()
$$;

create or replace function is_booking_member(b uuid) returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from booking_families where booking_id = b and family_id = my_family_id())
      or exists (select 1 from bookings where id = b and organiser_family = my_family_id())
$$;

create or replace function in_connection(c uuid) returns boolean
language sql stable security definer set search_path = public as $$
  select exists (
    select 1 from connections
    where id = c and status = 'accepted' and my_family_id() in (from_family, to_family)
  )
$$;

-- Row level security
alter table families enable row level security;
alter table children enable row level security;
alter table connections enable row level security;
alter table messages enable row level security;
alter table spaces enable row level security;
alter table bookings enable row level security;
alter table booking_families enable row level security;
alter table reviews enable row level security;

drop policy if exists "families readable" on families;
create policy "families readable" on families for select to authenticated using (true);
drop policy if exists "own family insert" on families;
create policy "own family insert" on families for insert to authenticated with check (user_id = auth.uid());
drop policy if exists "own family update" on families;
create policy "own family update" on families for update to authenticated using (user_id = auth.uid());

drop policy if exists "children readable" on children;
create policy "children readable" on children for select to authenticated using (true);
drop policy if exists "own children write" on children;
create policy "own children write" on children for all to authenticated
  using (family_id = my_family_id()) with check (family_id = my_family_id());

drop policy if exists "my connections" on connections;
create policy "my connections" on connections for select to authenticated
  using (my_family_id() in (from_family, to_family));
drop policy if exists "start connection" on connections;
create policy "start connection" on connections for insert to authenticated
  with check (from_family = my_family_id());
drop policy if exists "answer connection" on connections;
create policy "answer connection" on connections for update to authenticated
  using (my_family_id() in (from_family, to_family));

drop policy if exists "read messages" on messages;
create policy "read messages" on messages for select to authenticated using (in_connection(connection_id));
drop policy if exists "send messages" on messages;
create policy "send messages" on messages for insert to authenticated
  with check (in_connection(connection_id) and sender_family = my_family_id());

drop policy if exists "spaces public" on spaces;
create policy "spaces public" on spaces for select using (true);

drop policy if exists "my bookings" on bookings;
create policy "my bookings" on bookings for select to authenticated using (is_booking_member(id));
drop policy if exists "create booking" on bookings;
create policy "create booking" on bookings for insert to authenticated
  with check (organiser_family = my_family_id());
drop policy if exists "organiser updates booking" on bookings;
create policy "organiser updates booking" on bookings for update to authenticated
  using (organiser_family = my_family_id());

drop policy if exists "booking shares readable" on booking_families;
create policy "booking shares readable" on booking_families for select to authenticated
  using (is_booking_member(booking_id));
drop policy if exists "organiser adds shares" on booking_families;
create policy "organiser adds shares" on booking_families for insert to authenticated
  with check (exists (select 1 from bookings where id = booking_id and organiser_family = my_family_id()));
drop policy if exists "pay own share" on booking_families;
create policy "pay own share" on booking_families for update to authenticated
  using (family_id = my_family_id());

drop policy if exists "reviews readable" on reviews;
create policy "reviews readable" on reviews for select to authenticated using (true);
drop policy if exists "write own review" on reviews;
create policy "write own review" on reviews for insert to authenticated
  with check (family_id = my_family_id() and is_booking_member(booking_id));

-- Lets the demo families (seed data) reply in chat, so the demo feels alive.
create or replace function demo_reply(c uuid, reply text) returns void
language plpgsql security definer set search_path = public as $$
declare other uuid;
begin
  if not in_connection(c) then raise exception 'not your connection'; end if;
  select case when from_family = my_family_id() then to_family else from_family end into other
  from connections where id = c;
  if not exists (select 1 from families where id = other and is_demo) then
    raise exception 'only demo families auto-reply';
  end if;
  insert into messages (connection_id, sender_family, body) values (c, other, left(reply, 2000));
end $$;
-- Parents' side of matching: what they can share and what they'd like to learn. Safe to run more than once.
alter table families add column if not exists can_share text[] not null default '{}';
alter table families add column if not exists want_to_learn text[] not null default '{}';

-- Give the demo families some topics so matching shows the parent side too.
with topics as (
  select array['Managing meltdowns','Sleep routines','School & IEP support','Therapies (OT, speech)',
               'Picky eating','Screen time','Siblings','The diagnosis journey','Self-care for parents',
               'Toilet training','Communication & AAC','Social skills'] as t
)
update families f set
  can_share = (select array_agg(x) from (select unnest(t) x from topics order by md5(f.id::text || x) limit 3) s),
  want_to_learn = (select array_agg(x) from (select unnest(t) x from topics order by md5(x || f.id::text) limit 2) s)
where f.is_demo;
