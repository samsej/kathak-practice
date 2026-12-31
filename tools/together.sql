-- Performances, the journey of each student with the guru, and kind words (together.js).
-- Run all of it in Supabase, SQL Editor, after forms.sql. It can be run again safely.
-- Rules: a performance and its pictures are seen by the teachers and the families of that class, nobody else. A journey is seen by the
-- teachers and by that one student and their parents. Kind words are shown only after a teacher agrees; on the registration page only
-- when an adult of the family also agreed. No picture is ever public.

create table if not exists public.class_shows (                                -- a performance, coming or past
  id uuid primary key default gen_random_uuid(),
  class_id uuid not null references public.classes on delete cascade,
  title text not null check (char_length(btrim(title)) between 1 and 120),
  day date, place text not null default '' check (char_length(place) <= 160),
  words text not null default '' check (char_length(words) <= 3000),
  link text not null default '' check (link = '' or (link like 'https://%' and char_length(link) <= 500)),
  by_name text not null default '', at timestamptz not null default now(),
  unique (id, class_id)
);
create index if not exists class_shows_class on public.class_shows (class_id, day);
create table if not exists public.class_show_who (                             -- who performs, and what
  show_id uuid not null, class_id uuid not null, student_id uuid not null,
  name text not null default '', part text not null default '' check (char_length(part) <= 120),
  primary key (show_id, student_id),
  foreign key (show_id, class_id) references public.class_shows (id, class_id) on delete cascade,
  foreign key (student_id, class_id) references public.class_students (id, class_id) on delete cascade
);
create table if not exists public.class_show_photos (
  id uuid primary key default gen_random_uuid(),
  show_id uuid not null, class_id uuid not null, at timestamptz not null default now(),
  foreign key (show_id, class_id) references public.class_shows (id, class_id) on delete cascade
);
create index if not exists class_show_photos_show on public.class_show_photos (show_id);
create table if not exists public.class_show_notes (                           -- a few words of joy from a family or a teacher
  id uuid primary key default gen_random_uuid(),
  show_id uuid not null, class_id uuid not null,
  user_id uuid not null references auth.users on delete cascade, name text not null default '',
  body text not null check (char_length(btrim(body)) between 1 and 300), at timestamptz not null default now(),
  foreign key (show_id, class_id) references public.class_shows (id, class_id) on delete cascade
);
create index if not exists class_show_notes_show on public.class_show_notes (show_id);
create table if not exists public.class_journey (                              -- between the guru and one student
  id uuid primary key default gen_random_uuid(),
  class_id uuid not null, student_id uuid not null,
  kind text not null check (kind in ('word','goal','reflect')),
  topic text not null default '' check (char_length(topic) <= 60),
  body text not null check (char_length(btrim(body)) between 1 and 2000),
  photo boolean not null default false, reached date,
  user_id uuid references auth.users on delete set null, by_name text not null default '',
  teacher boolean not null default false, seen boolean not null default false,  -- seen: by the other side
  at timestamptz not null default now(),
  foreign key (student_id, class_id) references public.class_students (id, class_id) on delete cascade
);
create index if not exists class_journey_student on public.class_journey (student_id, at);
create index if not exists class_journey_class on public.class_journey (class_id);
create table if not exists public.class_praise (                               -- kind words about the class
  id uuid primary key default gen_random_uuid(),
  class_id uuid not null references public.classes on delete cascade,
  user_id uuid not null references auth.users on delete cascade,
  name text not null check (char_length(btrim(name)) between 1 and 80),        -- signed as the writer chose
  body text not null check (char_length(btrim(body)) between 1 and 600),
  public_ok boolean not null default false,                                    -- the family's yes to the registration page
  state text not null default 'new' check (state in ('new','class','public')),
  at timestamptz not null default now(),
  check (state <> 'public' or public_ok)
);
create index if not exists class_praise_class on public.class_praise (class_id, state);

-- === who is who ===
create or replace function public.member(c uuid) returns boolean language sql stable security definer set search_path = '' as $$
  select exists (select 1 from public.class_students s where s.class_id = c and s.left_on is null and (s.user_id = auth.uid() or exists (select 1 from public.class_guardians g where g.student_id = s.id and g.user_id = auth.uid()))) $$;
create or replace function public.my_name(c uuid) returns text language sql stable security definer set search_path = '' as
  $$ select coalesce((select name from public.class_teachers where class_id = c and user_id = auth.uid()), (select btrim(first_name || ' ' || last_name) from public.profiles where id = auth.uid()), '') $$;
revoke execute on function public.my_name(uuid) from public, anon, authenticated;

do $$ declare t text; p record; begin
  foreach t in array array['class_shows','class_show_who','class_show_photos','class_show_notes','class_journey','class_praise'] loop
    execute format('alter table public.%I enable row level security', t);
    execute format('revoke all on public.%I from anon, authenticated', t);
    for p in select policyname from pg_policies where schemaname = 'public' and tablename = t loop execute format('drop policy %I on public.%I', p.policyname, t); end loop;
  end loop;
end $$;
grant select, delete, insert (id, class_id, title, day, place, words, link), update (title, day, place, words, link) on public.class_shows to authenticated;
grant select, delete, insert (show_id, class_id, student_id, part), update (part) on public.class_show_who to authenticated;
grant select, delete, insert (id, show_id, class_id) on public.class_show_photos to authenticated;
grant select, delete on public.class_show_notes to authenticated;
grant select, delete on public.class_journey to authenticated;
grant select, delete, update (state) on public.class_praise to authenticated;
create policy teach on public.class_shows for all to authenticated using (public.teaches(class_id)) with check (public.teaches(class_id));
create policy see   on public.class_shows for select to authenticated using (public.member(class_id));
create policy teach on public.class_show_who for all to authenticated using (public.teaches(class_id)) with check (public.teaches(class_id));
create policy see   on public.class_show_who for select to authenticated using (public.member(class_id));
create policy teach on public.class_show_photos for all to authenticated using (public.teaches(class_id)) with check (public.teaches(class_id));
create policy see   on public.class_show_photos for select to authenticated using (public.member(class_id));
create policy see   on public.class_show_notes for select to authenticated using (public.teaches(class_id) or public.member(class_id));
create policy drop_ on public.class_show_notes for delete to authenticated using (public.teaches(class_id) or user_id = (select auth.uid()));
create policy see   on public.class_journey for select to authenticated using (public.teaches(class_id) or public.family_of(student_id));
create policy drop_ on public.class_journey for delete to authenticated using (public.teaches(class_id) or (user_id = (select auth.uid()) and public.family_of(student_id)));
create policy see   on public.class_praise for select to authenticated using (public.teaches(class_id) or user_id = (select auth.uid()) or (state <> 'new' and public.member(class_id)));
create policy teach on public.class_praise for update to authenticated using (public.teaches(class_id)) with check (public.teaches(class_id));
create policy drop_ on public.class_praise for delete to authenticated using (public.teaches(class_id) or user_id = (select auth.uid()));

-- === what happens by itself ===
create or replace function public.show_new() returns trigger language plpgsql security definer set search_path = '' as $$
begin
  if tg_table_name = 'class_shows' then
    if (select count(*) from public.class_shows where class_id = new.class_id) >= 300 then raise exception 'too many shows'; end if;
    new.by_name := public.my_name(new.class_id); new.at := now();
  elsif tg_table_name = 'class_show_who' then new.name := (select name from public.class_students where id = new.student_id);
  elsif (select count(*) from public.class_show_photos where show_id = new.show_id) >= 12 then raise exception 'twelve pictures';
  end if;
  return new;
end $$;
drop trigger if exists show_new on public.class_shows;
create trigger show_new before insert on public.class_shows for each row execute function public.show_new();
drop trigger if exists show_new on public.class_show_who;
create trigger show_new before insert on public.class_show_who for each row execute function public.show_new();
drop trigger if exists show_new on public.class_show_photos;
create trigger show_new before insert on public.class_show_photos for each row execute function public.show_new();

-- === writing ===
create or replace function public.show_cheer(s uuid, words text) returns void language plpgsql security definer set search_path = '' as $$
declare c uuid;
begin
  select class_id into c from public.class_shows where id = s; if c is null or not (public.teaches(c) or public.member(c)) then raise exception 'not yours'; end if;
  if (select count(*) from public.class_show_notes where user_id = auth.uid() and at > now() - interval '1 day') >= 20 then raise exception 'too many notes'; end if;
  insert into public.class_show_notes (show_id, class_id, user_id, name, body) values (s, c, auth.uid(), public.my_name(c), btrim(words));
end $$;
create or replace function public.journey_add(id uuid, s uuid, k text, t text, words text, photo boolean) returns void language plpgsql security definer set search_path = '' as $$
declare c uuid; tch boolean;
begin
  select class_id into c from public.class_students where class_students.id = s and left_on is null; tch := public.teaches(c);
  if c is null or not (tch or public.family_of(s)) then raise exception 'not yours'; end if;
  if (k = 'word' and not tch) or (k = 'reflect' and tch) then raise exception 'not yours'; end if;
  if (select count(*) from public.class_journey where student_id = s) >= 600 or (not tch and (select count(*) from public.class_journey where user_id = auth.uid() and at > now() - interval '1 day') >= 20) then raise exception 'too many notes'; end if;
  insert into public.class_journey (id, class_id, student_id, kind, topic, body, photo, user_id, by_name, teacher) values (id, c, s, k, btrim(coalesce(t, '')), btrim(words), tch and coalesce(photo, false), auth.uid(), public.my_name(c), tch);
end $$;
create or replace function public.journey_reached(e uuid, yes boolean) returns void language plpgsql security definer set search_path = '' as $$
begin update public.class_journey set reached = case when yes then current_date end, seen = false, teacher = true where id = e and kind = 'goal' and public.teaches(class_id); if not found then raise exception 'not yours'; end if; end $$;
create or replace function public.journey_seen(s uuid) returns void language sql security definer set search_path = '' as $$
  update public.class_journey set seen = true where student_id = s and not seen
    and ((not teacher and public.teaches(class_id)) or (teacher and public.family_of(s) and not public.teaches(class_id))) $$;
create or replace function public.praise_send(c uuid, signed text, words text, may_public boolean) returns void language plpgsql security definer set search_path = '' as $$
declare grownup boolean;
begin
  if not public.member(c) then raise exception 'not yours'; end if;
  if (select count(*) from public.class_praise where class_id = c and user_id = auth.uid()) >= 5 then raise exception 'five already'; end if;
  -- only a parent, or a student who is 18, can agree to the registration page
  grownup := exists (select 1 from public.class_students s where s.class_id = c and s.left_on is null and (public.guards(s.id) or (s.user_id = auth.uid() and coalesce((select public.grown(r.d) from public.class_regs r where r.student_id = s.id), false))));
  insert into public.class_praise (class_id, user_id, name, body, public_ok) values (c, auth.uid(), btrim(signed), btrim(words), grownup and coalesce(may_public, false));
end $$;
-- what a family that holds the registration link reads there
create or replace function public.praise_public(k text) returns jsonb language sql stable security definer set search_path = '' as $$
  select coalesce(jsonb_agg(to_jsonb(q)), '[]') from (select p.name, p.body from public.class_praise p join public.class_doors d on d.class_id = p.class_id where d.code = k and d.is_open and p.state = 'public' order by p.at desc limit 8) q $$;
-- the numbers for the class pages and the parents' page
create or replace function public.together_news() returns jsonb language sql stable security definer set search_path = '' as $$
  with mine as (select s.id, s.class_id, s.user_id = auth.uid() own, public.guards(s.id) g, (select count(*) from public.class_journey j where j.student_id = s.id and j.teacher and not j.seen) n
    from public.class_students s where s.left_on is null and (s.user_id = auth.uid() or s.id in (select student_id from public.class_guardians where user_id = auth.uid())))
  select jsonb_build_object(
    'classes', (select coalesce(jsonb_object_agg(class_id, n), '{}') from mine where own),
    'kids', (select coalesce(jsonb_object_agg(id, n), '{}') from mine where g),
    'teach', (select coalesce(jsonb_object_agg(t.class_id, jsonb_build_object('praise', (select count(*) from public.class_praise p where p.class_id = t.class_id and p.state = 'new'), 'journey', (select count(*) from public.class_journey j where j.class_id = t.class_id and not j.teacher and not j.seen))), '{}') from public.class_teachers t where t.user_id = auth.uid())) $$;

-- === the store of the pictures: small ones only, made smaller by the browser ===
-- <class>/show/<performance>/<picture>.jpg and <class>/journey/<student>/<entry>.jpg
create or replace function public.may_moment(path text, act text) returns boolean language plpgsql stable security definer set search_path = '' as $$
declare p text[] := string_to_array(path, '/'); c uuid; a uuid; b uuid; u text := '^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}';
begin
  if coalesce(array_length(p, 1), 0) <> 4 or p[1] !~ (u || '$') or p[3] !~ (u || '$') or p[4] !~ (u || '\.jpg$') then return false; end if;
  c := p[1]::uuid; a := p[3]::uuid; b := left(p[4], 36)::uuid;
  if act = 'drop' then return public.teaches(c); end if;
  if p[2] = 'show' then
    if not exists (select 1 from public.class_show_photos where id = b and show_id = a and class_id = c) then return false; end if;
  elsif p[2] = 'journey' then
    if not exists (select 1 from public.class_journey where id = b and student_id = a and class_id = c and photo) then return false; end if;
  else return false; end if;
  -- all these pictures of the whole site stay under 80 MB, beside the 900 MB of the other files (free plan: 1 GB)
  if act = 'put' then return public.teaches(c) and (to_regclass('storage.objects') is null or public.moments_used() < 80000000); end if;
  return public.teaches(c) or case when p[2] = 'show' then public.member(c) else public.family_of(a) end;
end $$;
create or replace function public.moments_used() returns bigint language plpgsql stable security definer set search_path = '' as $$
declare n bigint; begin if to_regclass('storage.objects') is null then return 0; end if; select coalesce(sum((metadata->>'size')::bigint), 0) into n from storage.objects where bucket_id = 'class-moments'; return n; end $$;
revoke execute on function public.moments_used() from public, anon, authenticated;

do $$ begin
  if to_regclass('storage.objects') is null then return; end if;
  insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types) values ('class-moments', 'class-moments', false, 600000, array['image/jpeg'])
    on conflict (id) do update set public = false, file_size_limit = excluded.file_size_limit, allowed_mime_types = excluded.allowed_mime_types;
  drop policy if exists class_moments_put on storage.objects;
  drop policy if exists class_moments_see on storage.objects;
  drop policy if exists class_moments_drop on storage.objects;
  create policy class_moments_put  on storage.objects for insert to authenticated with check (bucket_id = 'class-moments' and public.may_moment(name, 'put'));
  create policy class_moments_see  on storage.objects for select to authenticated using (bucket_id = 'class-moments' and public.may_moment(name, 'see'));
  create policy class_moments_drop on storage.objects for delete to authenticated using (bucket_id = 'class-moments' and public.may_moment(name, 'drop'));
end $$;

-- who may call what
do $$ declare f text; begin
  foreach f in array array['member(uuid)','show_cheer(uuid,text)','journey_add(uuid,uuid,text,text,text,boolean)','journey_reached(uuid,boolean)','journey_seen(uuid)','praise_send(uuid,text,text,boolean)','together_news()','may_moment(text,text)'] loop
    execute format('revoke execute on function public.%s from public, anon', f); execute format('grant execute on function public.%s to authenticated', f);
  end loop;
end $$;
grant execute on function public.praise_public(text) to anon, authenticated;
notify pgrst, 'reload schema';
