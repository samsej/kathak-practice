-- The guide for the super admin: who that is, and the place where the guide is kept. Run in Supabase, SQL Editor, after accounts.sql
-- and class.sql. It can be run again safely. The text of the guide is private and is not in this repository.
-- A super admin is made in the SQL Editor only:   select public.make_super('their email');      select public.remove_super('their email');
alter table public.admins add column if not exists super boolean not null default false;

create table if not exists public.guide (
  id text primary key check (id ~ '^[a-z0-9-]{1,40}$'),
  n int not null default 0,                                    -- the order
  title text not null check (char_length(btrim(title)) between 1 and 120),
  body text not null default '' check (char_length(body) <= 60000),
  mine boolean not null default false,                         -- changed on the page; a newer text of the guide then leaves it alone
  at timestamptz not null default now()
);
create or replace function public.is_super() returns boolean language sql stable security definer set search_path = '' as
  $$ select exists (select 1 from public.admins where user_id = auth.uid() and super) $$;

alter table public.guide enable row level security;
revoke all on public.guide from anon, authenticated;
grant select, update (title, body) on public.guide to authenticated;
drop policy if exists super_read on public.guide;
drop policy if exists super_set  on public.guide;
create policy super_read on public.guide for select to authenticated using ((select public.is_super()));
create policy super_set  on public.guide for update to authenticated using ((select public.is_super())) with check ((select public.is_super()));
create or replace function public.take_guide() returns trigger language plpgsql security definer set search_path = '' as $$
begin new.mine := auth.uid() is not null; new.at := clock_timestamp(); return new; end $$;
drop trigger if exists take_guide on public.guide;
create trigger take_guide before update on public.guide for each row execute function public.take_guide();

-- how things stand, in numbers only
create or replace function public.site_health() returns jsonb language plpgsql stable security definer set search_path = '' as $$
begin
  if not public.is_super() then raise exception 'only for the super admin'; end if;
  return jsonb_build_object('accounts', (select count(*) from public.profiles), 'newest', (select max(created_at) from public.profiles), 'admins', (select count(*) from public.admins),
    'classes', (select count(*) from public.classes), 'students', (select count(*) from public.class_students where left_on is null), 'entries', (select count(*) from public.entries),
    'practice', (select max(got) from public.entries), 'demo', (select count(*) from auth.users where email like 'student._@demo.example'), 'mb', round(pg_database_size(current_database()) / 1048576.0));
end $$;

create or replace function public.make_super(mail text) returns text language plpgsql set search_path = '' as $$
declare who uuid;
begin
  select id into who from auth.users where lower(email) = lower(btrim(mail));
  if who is null then return 'No account with this email. They create one on the site first.'; end if;
  insert into public.admins (user_id, super) values (who, true) on conflict (user_id) do update set super = true;
  return 'Done. This account is a super admin now.';
end $$;
create or replace function public.remove_super(mail text) returns text language plpgsql set search_path = '' as $$
begin
  update public.admins set super = false where super and user_id = (select id from auth.users where lower(email) = lower(btrim(mail)));
  return case when found then 'Done. This account is an ordinary admin now.' else 'This account was not a super admin.' end;
end $$;
revoke all on function public.is_super(), public.take_guide(), public.site_health(), public.make_super(text), public.remove_super(text) from public, anon, authenticated;
grant execute on function public.is_super(), public.site_health() to authenticated;
