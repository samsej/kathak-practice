-- Sangrah, the page with all content of the portal (sangrah.js). Run in Supabase, SQL Editor, after accounts.sql, class.sql and guide.sql.
-- It can be run again safely, and class.sql can be run again after it.
-- The super admin sees and manages what every class has put on the portal; a teacher only what belongs to the own classes.
-- Videos, recordings, scores, messages and report cards of students are not content: nothing here reads them.

-- labels for finding things again, and what the super admin took out of sight. id: 'padhant:aamad', 'yt:<video>', 'clip:<chapter>', or 'file:<uuid>' of a class
create table if not exists public.content_marks (
  id text primary key check (id ~ '^[a-z]{2,10}:[A-Za-z0-9_:-]{1,80}$'),
  labels text[] not null default '{}' check (cardinality(labels) <= 12 and array_position(labels, null) is null and length(array_to_string(labels, '')) <= 400),
  hidden boolean not null default false,
  at timestamptz not null default now()
);
alter table public.content_marks enable row level security;
revoke all on public.content_marks from anon, authenticated;                   -- reached through the functions below only

-- the class a thing belongs to; null when there is no such thing
create or replace function public.content_class(k text) returns uuid language plpgsql stable security definer set search_path = '' as $$
declare i uuid;
begin
  if k !~ '^(file|rachna|sound|post|guide):[0-9a-f-]{36}$' then return null; end if; i := split_part(k, ':', 2)::uuid;
  return case split_part(k, ':', 1) when 'file' then (select class_id from public.class_files where id = i) when 'rachna' then (select class_id from public.class_rachna where id = i) when 'sound' then (select class_id from public.class_sounds where id = i)
    when 'post' then (select class_id from public.class_posts where id = i and student_id is null) when 'guide' then (select class_id from public.class_guides where id = i) end;
end $$;
create or replace function public.content_mine(k text) returns boolean language sql stable security definer set search_path = '' as
  $$ select coalesce(case when k ~ '^(file|rachna|sound|post|guide):' then public.content_class(k) is not null and (public.is_super() or public.teaches(public.content_class(k))) else public.is_super() end, false) $$;

-- the list. everything: all classes, for the super admin only; else the classes this account teaches
create or replace function public.content_list(everything boolean) returns jsonb language plpgsql stable security definer set search_path = '' as $$
declare super boolean := public.is_super(); r jsonb;
begin
  if not (super and everything) and not exists (select 1 from public.class_teachers where user_id = auth.uid()) then raise exception 'only for teachers'; end if;
  with mine as (select c.id, c.name, c.dance from public.classes c where (super and everything) or public.teaches(c.id)),
  l as (
    select 'file:' || f.id k, f.class_id, f.title, f.by_name, f.at, f.bytes, jsonb_build_object('sort', 'file', 'uid', f.id, 'note', f.note, 'kind', f.kind, 'u', f.u, 'ext', f.ext,
      'whom', (select coalesce(jsonb_agg(case when t.class_id = f.class_id then t.batch else coalesce(nullif(t.batch, ''), 'Everyone') || ', ' || o.name end order by t.batch), '[]') from public.class_file_for t join public.classes o on o.id = t.class_id where t.file_id = f.id)) d
      from public.class_files f join mine m on m.id = f.class_id where f.ready
    union all
    select 'rachna:' || r.id, r.class_id, r.title, r.by_name, r.at, coalesce(s.bytes, 0), jsonb_build_object('sort', 'rachna', 'uid', r.id, 'kind', r.kind, 'taal', r.taal, 'bpm', r.bpm, 'rows', r.d->'rows', 'words', r.d->'words', 'voice', r.d->>'voice', 'feet', jsonb_typeof(r.d->'feet') = 'array' and r.d->'feet' <> '[]', 'whom', to_jsonb(r.whom),
      'sound', case when s.ready and s.kind = 'take' then jsonb_build_object('id', s.id, 'class_id', s.class_id, 'ext', s.ext) end)
      from public.class_rachna r join mine m on m.id = r.class_id left join public.class_sounds s on s.id = r.sound_id
    union all
    select 'sound:' || s.id, s.class_id, 'Voice of ' || coalesce(nullif(s.by_name, ''), 'the guru') || ', bol by bol', s.by_name, s.at, s.bytes, jsonb_build_object('sort', 'sound', 'uid', s.id, 'ext', s.ext, 'whom', '[]'::jsonb, 'uses', (select count(*) from public.class_rachna x where x.sound_id = s.id))
      from public.class_sounds s join mine m on m.id = s.class_id where s.ready and s.kind = 'voice'
    union all
    select 'post:' || p.id, p.class_id, p.title, p.by_name, p.at, 0, jsonb_build_object('sort', 'post', 'uid', p.id, 'note', p.body, 'links', p.links, 'whom', jsonb_build_array(p.batch))
      from public.class_posts p join mine m on m.id = p.class_id where p.student_id is null
    union all
    select 'guide:' || g.id, g.class_id, g.name, g.by_name, g.at, 0, jsonb_build_object('sort', 'guide', 'uid', g.id, 'kind', g.kind, 'u', g.u, 'whom', '[""]'::jsonb, 'note', (select string_agg(e->>'p', E'\n') from jsonb_array_elements(g.points) e))
      from public.class_guides g join mine m on m.id = g.class_id)
  select jsonb_build_object('all', super and everything,
    'rows', (select coalesce(jsonb_agg(jsonb_build_object('id', l.k, 'class_id', l.class_id, 'class', m.name, 'dance', m.dance, 'title', l.title, 'by', l.by_name, 'at', l.at, 'bytes', l.bytes) || l.d order by l.at desc), '[]') from l join mine m on m.id = l.class_id),
    'marks', (select coalesce(jsonb_object_agg(x.id, jsonb_build_object('labels', to_jsonb(x.labels), 'hidden', x.hidden)), '{}') from public.content_marks x where (super and everything) or x.id in (select k from l)),
    'used', case when super and everything then public.store_used() end) into r;
  return r;
end $$;

-- labels: a teacher for the things of the own class, the super admin for everything. hide: things of the portal itself, by the super admin
create or replace function public.content_mark(k text, words text[], hide boolean) returns void language plpgsql security definer set search_path = '' as $$
declare super boolean := public.is_super(); l text[];
begin
  if not public.content_mine(k) then raise exception 'not yours'; end if;
  if hide and (not super or k !~ '^(padhant|clip|yt):') then raise exception 'not to be hidden'; end if;
  select coalesce(array_agg(distinct w), '{}') into l from (select left(btrim(x), 30) w from unnest(words) x) q where w <> '';
  if l = '{}' and not hide then delete from public.content_marks where id = k; return; end if;
  if not exists (select 1 from public.content_marks where id = k) and (select count(*) from public.content_marks) >= 20000 then raise exception 'too many'; end if;
  insert into public.content_marks (id, labels, hidden) values (k, l, hide) on conflict (id) do update set labels = excluded.labels, hidden = excluded.hidden, at = now();
end $$;

-- another title or note for a document, video or recording of a class
create or replace function public.content_name(k text, title text, note text) returns void language plpgsql security definer set search_path = '' as $$
begin
  if k is null or k !~ '^file:' or not public.content_mine(k) then raise exception 'not yours'; end if;
  update public.class_files f set title = btrim(content_name.title), note = left(content_name.note, 600) where f.id = split_part(k, ':', 2)::uuid;
end $$;

-- takes a thing of a class away for everyone. Its file has to go first (the page does that), or nobody could find it again.
-- Returns the recording that belonged to a deleted composition and to nothing else, for the page to remove
create or replace function public.content_drop(k text) returns jsonb language plpgsql security definer set search_path = '' as $$
declare i uuid; s uuid; r jsonb;
begin
  if k is null or k !~ '^(file|rachna|sound|post|guide):' or not public.content_mine(k) then raise exception 'not yours'; end if; i := split_part(k, ':', 2)::uuid;
  if k ~ '^file:' then
    if exists (select 1 from storage.objects o join public.class_files x on o.name = x.class_id || '/shelf/' || x.id || '.' || x.ext where x.id = i and o.bucket_id = 'class-files') then raise exception 'the file is still there'; end if;
    delete from public.class_files where id = i;
  elsif k ~ '^sound:' then
    if exists (select 1 from public.class_rachna where sound_id = i) then raise exception 'still used'; end if;
    if exists (select 1 from storage.objects o join public.class_sounds x on o.name = x.class_id || '/rachna/' || x.id || '.' || x.ext where x.id = i and o.bucket_id = 'class-files') then raise exception 'the file is still there'; end if;
    delete from public.class_sounds where id = i;
  elsif k ~ '^rachna:' then
    delete from public.class_rachna where id = i returning sound_id into s;
    select jsonb_build_object('id', x.id, 'class_id', x.class_id, 'ext', x.ext) into r from public.class_sounds x where x.id = s and x.kind = 'take' and not exists (select 1 from public.class_rachna y where y.sound_id = s);
  elsif k ~ '^post:' then delete from public.class_posts where id = i;
  else delete from public.class_guides where id = i; end if;
  delete from public.content_marks where id = k; return r;
end $$;

-- the names of what is hidden. Every visitor's page needs them, and they say nothing else
create or replace function public.site_hidden() returns jsonb language sql stable security definer set search_path = '' as
  $$ select coalesce(jsonb_agg(id order by id), '[]') from public.content_marks where hidden $$;

revoke all on function public.content_class(text), public.content_mine(text), public.content_list(boolean), public.content_mark(text, text[], boolean), public.content_name(text, text, text), public.content_drop(text), public.site_hidden() from public, anon, authenticated;
grant execute on function public.content_list(boolean), public.content_mark(text, text[], boolean), public.content_name(text, text, text), public.content_drop(text) to authenticated;
grant execute on function public.site_hidden() to anon, authenticated;

-- the files: the super admin may open and remove those of the shelf and of Rachna Studio. Spoken messages (<class>/<student>/...) and the
-- store of the students' videos are left out on purpose
create or replace function public.content_file(n text) returns boolean language sql stable security definer set search_path = '' as
  $$ select split_part(n, '/', 2) in ('shelf', 'rachna') and public.is_super() $$;
revoke all on function public.content_file(text) from public, anon, authenticated;
grant execute on function public.content_file(text) to authenticated;
drop policy if exists content_files_see  on storage.objects;
drop policy if exists content_files_drop on storage.objects;
create policy content_files_see  on storage.objects for select to authenticated using (bucket_id = 'class-files' and public.content_file(name));
create policy content_files_drop on storage.objects for delete to authenticated using (bucket_id = 'class-files' and public.content_file(name));

select 'Sangrah is switched on.' as result;
