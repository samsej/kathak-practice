-- The database behind the accounts. Run all of it in Supabase, SQL Editor. It can be run again safely.
-- Rules: a signed-in person reaches only their own rows; a visitor without a login reaches nothing.

-- the person who holds the account (for a child: the parent)
create table if not exists public.profiles (
  id uuid primary key references auth.users on delete cascade,
  first_name text not null check (char_length(btrim(first_name)) between 1 and 80),
  last_name  text not null check (char_length(btrim(last_name))  between 1 and 80),
  adult_at timestamptz not null default now(),          -- when they said they are 18 or older and accepted the privacy page
  cleared bigint not null default 0,                    -- history begun before this moment (ms) was cleared, on every device
  created_at timestamptz not null default now()
);

-- for the subscription to come. The page may read it and can never write it; only the server decides
create table if not exists public.plans (
  user_id uuid primary key references auth.users on delete cascade,
  plan text not null default 'free',
  until timestamptz,
  updated_at timestamptz not null default now()
);

-- the log: one row for every entry of log.js; d holds what is special to its kind
create table if not exists public.entries (
  user_id uuid not null default auth.uid() references auth.users on delete cascade,
  id text not null check (char_length(id) between 1 and 80),
  t bigint not null check (t > 0),                      -- when it began, ms
  u bigint not null check (u > 0),                      -- last changed, ms
  k text not null check (k in ('recite','play','chapter','read','quiz','watch','verse')),
  d jsonb not null default '{}' check (jsonb_typeof(d) = 'object' and pg_column_size(d) < 4000),
  got timestamptz not null default now(),               -- when the server last took it; devices ask for what is newer
  primary key (user_id, id)
);
create index if not exists entries_got on public.entries (user_id, got, id);

-- chapters read and best quiz scores, from the library
create table if not exists public.library (
  user_id uuid primary key default auth.uid() references auth.users on delete cascade,
  d jsonb not null check (jsonb_typeof(d) = 'object' and pg_column_size(d) < 40000)
);

alter table public.profiles enable row level security;
alter table public.plans    enable row level security;
alter table public.entries  enable row level security;
alter table public.library  enable row level security;

revoke all on public.profiles, public.plans, public.entries, public.library from anon, authenticated;
grant select, update (first_name, last_name) on public.profiles to authenticated;
grant select on public.plans to authenticated;
grant select, insert, update on public.entries, public.library to authenticated;

drop policy if exists own_read  on public.profiles;
drop policy if exists own_write on public.profiles;
drop policy if exists own_read  on public.plans;
drop policy if exists own       on public.entries;
drop policy if exists own       on public.library;
create policy own_read  on public.profiles for select to authenticated using (id = (select auth.uid()));
create policy own_write on public.profiles for update to authenticated using (id = (select auth.uid())) with check (id = (select auth.uid()));
create policy own_read  on public.plans    for select to authenticated using (user_id = (select auth.uid()));
create policy own       on public.entries  for all    to authenticated using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));
create policy own       on public.library  for all    to authenticated using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));

-- a new login gets its profile and plan. Without both names, or without the tick for 18 or older, there is no login
create or replace function public.new_account() returns trigger language plpgsql security definer set search_path = '' as $$
begin
  if coalesce(btrim(new.raw_user_meta_data->>'first_name'), '') = '' or coalesce(btrim(new.raw_user_meta_data->>'last_name'), '') = '' then
    raise exception 'first and last name are needed';
  end if;
  if coalesce(new.raw_user_meta_data->>'adult', '') <> 'true' then raise exception 'an adult holds the account'; end if;
  insert into public.profiles (id, first_name, last_name)
    values (new.id, btrim(new.raw_user_meta_data->>'first_name'), btrim(new.raw_user_meta_data->>'last_name'));
  insert into public.plans (user_id) values (new.id);
  return new;
end $$;
drop trigger if exists new_account on auth.users;
create trigger new_account after insert on auth.users for each row execute function public.new_account();

-- an entry coming in: older news never overwrites newer, cleared history stays cleared, and one account cannot fill the database
create or replace function public.take_entry() returns trigger language plpgsql security definer set search_path = '' as $$
begin
  if new.t < (select cleared from public.profiles where id = new.user_id) then return null; end if;
  if tg_op = 'UPDATE' then
    if new.u <= old.u then return null; end if;
  elsif not exists (select 1 from public.entries where user_id = new.user_id and id = new.id)
    and (select count(*) from public.entries where user_id = new.user_id) >= 20000 then
    raise exception 'this account is full';
  end if;
  new.got := now();
  return new;
end $$;
drop trigger if exists take_entry on public.entries;
create trigger take_entry before insert or update on public.entries for each row execute function public.take_entry();

-- the two buttons that remove things; each works only on the account of the person who presses it
create or replace function public.clear_history() returns bigint language plpgsql security definer set search_path = '' as $$
declare at bigint := floor(extract(epoch from clock_timestamp()) * 1000);
begin
  if auth.uid() is null then raise exception 'sign in first'; end if;
  update public.profiles set cleared = at where id = auth.uid();
  delete from public.entries where user_id = auth.uid();
  return at;
end $$;
create or replace function public.delete_account() returns void language plpgsql security definer set search_path = '' as $$
begin
  if auth.uid() is null then raise exception 'sign in first'; end if;
  delete from auth.users where id = auth.uid();         -- takes the profile, plan, log and library along
end $$;
revoke all on function public.new_account(), public.take_entry(), public.clear_history(), public.delete_account() from public, anon, authenticated;
grant execute on function public.clear_history(), public.delete_account() to authenticated;
