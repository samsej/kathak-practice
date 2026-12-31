-- Registration, waivers, exam forms, permission to perform, and parents (forms.js).
-- Run all of it in Supabase, SQL Editor, after class.sql. It can be run again safely, also after class.sql was run again.
-- Rules: a teacher sees the registrations, forms and signatures of the classes they teach. A family sees only its own children.
-- Under 18 only a linked parent or guardian can sign, never the student's own login. What was signed is kept word for word, with
-- the name, the time and the account; nobody can change it afterwards, and only a guru can delete it.

create table if not exists public.class_doors (                                -- the registration link of a class
  class_id uuid primary key references public.classes on delete cascade,
  code text not null unique,
  is_open boolean not null default true,
  words text not null default '' check (char_length(words) <= 2000)
);
create table if not exists public.class_regs (                                 -- the details of a student as the family wrote them. 'new' until a teacher accepts
  id uuid primary key default gen_random_uuid(),
  class_id uuid not null references public.classes on delete cascade,
  student_id uuid unique,
  user_id uuid references auth.users on delete set null,                       -- who filled it in
  rel text not null default '' check (char_length(rel) <= 40),                 -- 'self', or what the signer is to the child
  signer text not null default '' check (char_length(signer) <= 120),
  d jsonb not null check (octet_length(d::text) < 12000),
  state text not null default 'new' check (state in ('new','in','no')),
  words text not null default '' check (char_length(words) <= 600),            -- why not
  at timestamptz not null default now(),
  foreign key (student_id, class_id) references public.class_students (id, class_id) on delete cascade
);
create index if not exists class_regs_class on public.class_regs (class_id, state);
create index if not exists class_regs_user on public.class_regs (user_id);
create table if not exists public.class_guardians (                            -- parents, each with a login of their own; one login may have several children
  student_id uuid not null,
  class_id uuid not null,
  user_id uuid not null references auth.users on delete cascade,
  name text not null, email text not null default '', rel text not null default 'Parent' check (char_length(rel) between 1 and 40),
  at timestamptz not null default now(),
  primary key (student_id, user_id),
  foreign key (student_id, class_id) references public.class_students (id, class_id) on delete cascade
);
create index if not exists class_guardians_user on public.class_guardians (user_id);
create table if not exists public.class_parent_links (                         -- one use, 14 days
  code text primary key,
  student_id uuid not null references public.class_students on delete cascade,
  at timestamptz not null default now()
);
create table if not exists public.class_papers (                               -- what families are asked: waiver, event (a waiver for one performance), exam (a form with questions), notice
  id uuid primary key default gen_random_uuid(),
  class_id uuid not null references public.classes on delete cascade,
  kind text not null check (kind in ('waiver','event','exam','notice')),
  title text not null check (char_length(btrim(title)) between 1 and 120),
  body text not null default '' check (char_length(body) <= 20000),
  event text not null default '' check (char_length(event) <= 120), day date, place text not null default '' check (char_length(place) <= 160),
  ask jsonb not null default '[]' check (jsonb_typeof(ask) = 'array' and jsonb_array_length(ask) <= 40 and octet_length(ask::text) < 9000),
  whom text[] not null default '{}' check (cardinality(whom) <= 40),           -- batches; '' is everyone
  seats uuid[] not null default '{}' check (cardinality(seats) <= 500),        -- single students
  opens date, due date,
  state text not null default 'draft' check (state in ('draft','open','closed')),
  ver int not null default 1,
  by_name text not null default '', at timestamptz not null default now()
);
create index if not exists class_papers_class on public.class_papers (class_id, at);
create table if not exists public.class_signs (                                -- an answer, with the very words that were signed
  id uuid primary key default gen_random_uuid(),
  class_id uuid not null references public.classes on delete cascade,
  paper_id uuid not null references public.class_papers,
  ver int not null,
  student_id uuid references public.class_students on delete set null,         -- a signature outlives the place in the class: insurers ask for it later
  reg_id uuid references public.class_regs on delete set null,
  student text not null, kind text not null, title text not null, body text not null,
  answers jsonb not null default '[]',
  yes boolean not null default true,                                           -- false: does not take part
  signer text not null, rel text not null, email text not null default '',
  user_id uuid references auth.users on delete set null,
  at timestamptz not null default now(),
  unique (paper_id, ver, student_id)
);
create index if not exists class_signs_student on public.class_signs (student_id);
create index if not exists class_signs_class on public.class_signs (class_id);
create index if not exists class_signs_reg on public.class_signs (reg_id);
create table if not exists public.class_asks (                                 -- a student asks the guru for permission to perform
  id uuid primary key default gen_random_uuid(),
  class_id uuid not null, student_id uuid not null,
  title text not null check (char_length(btrim(title)) between 1 and 120), day date, place text not null default '' check (char_length(place) <= 160),
  piece text not null default '' check (char_length(piece) <= 300), note text not null default '' check (char_length(note) <= 1000),
  user_id uuid references auth.users on delete set null, by_name text not null default '',
  agreed text not null default '', agreed_at timestamptz,                      -- the parent's yes, for a child
  state text not null default 'new' check (state in ('new','yes','no')),
  words text not null default '' check (char_length(words) <= 1000), answered text not null default '', answered_at timestamptz, seen boolean not null default false,
  at timestamptz not null default now(),
  foreign key (student_id, class_id) references public.class_students (id, class_id) on delete cascade
);
create index if not exists class_asks_class on public.class_asks (class_id, state);
create index if not exists class_asks_student on public.class_asks (student_id);
create table if not exists public.class_mails (what text not null, id uuid not null, day date not null default current_date, class_id uuid not null references public.classes on delete cascade, n int not null, at timestamptz not null default now(), primary key (what, id, day));
create table if not exists public.class_mail_off (user_id uuid primary key references auth.users on delete cascade);
create table if not exists public.site_mail_key (one boolean primary key default true check (one), k text not null);      -- shared with /api/notify, so that no browser can ask for addresses
insert into public.site_mail_key (k) values (replace(gen_random_uuid()::text || gen_random_uuid()::text, '-', '')) on conflict do nothing;

-- === who is who ===
create or replace function public.guards(s uuid) returns boolean language sql stable security definer set search_path = '' as
  $$ select exists (select 1 from public.class_guardians g join public.class_students t on t.id = g.student_id where g.student_id = s and g.user_id = auth.uid() and t.left_on is null) $$;
create or replace function public.family_of(s uuid) returns boolean language sql stable security definer set search_path = '' as
  $$ select public.guards(s) or exists (select 1 from public.class_students where id = s and user_id = auth.uid() and left_on is null) $$;
create or replace function public.grown(d jsonb) returns boolean language sql stable set search_path = '' as $$ select (d->>'born')::date <= (current_date - interval '18 years')::date $$;
-- an adult signs alone; for a child, or while the age is not known, a linked parent does
create or replace function public.may_sign(s uuid) returns boolean language sql stable security definer set search_path = '' as $$
  select case when coalesce((select public.grown(d) from public.class_regs where student_id = s), false)
    then exists (select 1 from public.class_students where id = s and left_on is null and (user_id = auth.uid() or user_id is null and public.guards(s))) else public.guards(s) end $$;
create or replace function public.photo_ok(s uuid) returns text language sql stable security definer set search_path = '' as
  $$ select case when public.teaches(t.class_id) or public.family_of(s) then coalesce((select r.d->>'photos' from public.class_regs r where r.student_id = s and r.state = 'in'), 'no') end from public.class_students t where t.id = s $$;
create or replace function public.asked(p public.class_papers, s public.class_students) returns boolean language sql stable set search_path = '' as
  $$ select p.class_id = s.class_id and s.left_on is null and ('' = any (p.whom) or (s.batch <> '' and s.batch = any (p.whom)) or s.id = any (p.seats)) $$;
-- the words with the names filled in, as they are read and as they are kept
create or replace function public.paper_words(p public.class_papers, student text) returns text language sql stable security definer set search_path = '' as $$
  select replace(replace(replace(replace(replace(p.body, '{class}', (select name from public.classes where id = p.class_id)), '{event}', p.event), '{day}', coalesce(to_char(p.day, 'FMDD FMMonth YYYY'), '')), '{place}', p.place), '{student}', student) $$;
revoke execute on function public.paper_words(public.class_papers, text), public.asked(public.class_papers, public.class_students) from public, anon, authenticated;

do $$ declare t text; p record; begin
  foreach t in array array['class_doors','class_regs','class_guardians','class_parent_links','class_papers','class_signs','class_asks','class_mails','class_mail_off','site_mail_key'] loop
    execute format('alter table public.%I enable row level security', t);
    execute format('revoke all on public.%I from anon, authenticated', t);
    for p in select policyname from pg_policies where schemaname = 'public' and tablename = t loop execute format('drop policy %I on public.%I', p.policyname, t); end loop;
  end loop;
end $$;
grant select, update (is_open, words) on public.class_doors to authenticated;
grant select, delete on public.class_regs, public.class_signs, public.class_asks, public.class_guardians to authenticated;
grant select, delete, insert (id, class_id, kind, title, body, event, day, place, ask, whom, seats, opens, due, state), update (title, body, event, day, place, ask, whom, seats, opens, due, state) on public.class_papers to authenticated;
grant select, insert, delete on public.class_mail_off to authenticated;
create policy teach on public.class_doors for all to authenticated using (public.teaches(class_id)) with check (public.teaches(class_id));
create policy teach on public.class_regs for select to authenticated using (public.teaches(class_id));
create policy drop_ on public.class_regs for delete to authenticated using (public.teaches(class_id) and state <> 'in');
create policy teach on public.class_guardians for select to authenticated using (public.teaches(class_id) or user_id = (select auth.uid()));
create policy drop_ on public.class_guardians for delete to authenticated using (public.teaches(class_id) or user_id = (select auth.uid()));
create policy teach on public.class_papers for all to authenticated using (public.teaches(class_id)) with check (public.teaches(class_id));
create policy teach on public.class_signs for select to authenticated using (public.teaches(class_id));
create policy drop_ on public.class_signs for delete to authenticated using (public.is_guru(class_id));
create policy teach on public.class_asks for select to authenticated using (public.teaches(class_id));
create policy drop_ on public.class_asks for delete to authenticated using (public.teaches(class_id));
create policy own   on public.class_mail_off for all to authenticated using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));

-- === what happens by itself ===
-- new words need new signatures; the old ones stay with the old words
create or replace function public.paper_change() returns trigger language plpgsql security definer set search_path = '' as $$
begin
  if tg_op = 'INSERT' then
    if (select count(*) from public.class_papers where class_id = new.class_id) >= 300 then raise exception 'too many papers'; end if;
    new.by_name := coalesce((select name from public.class_teachers where class_id = new.class_id and user_id = auth.uid()), ''); new.at := now(); new.ver := 1; return new;
  end if;
  new.kind := old.kind; new.class_id := old.class_id;
  if (new.title, new.body, new.event, new.day, new.place, new.ask) is distinct from (old.title, old.body, old.event, old.day, old.place, old.ask) and new.ver = old.ver
    and exists (select 1 from public.class_signs where paper_id = old.id and ver = old.ver) then new.ver := old.ver + 1; end if;
  return new;
end $$;
drop trigger if exists paper_change on public.class_papers;
create trigger paper_change before insert or update on public.class_papers for each row execute function public.paper_change();
-- a batch with a new name keeps its forms (name_batch in class.sql renames the row of the batch)
create or replace function public.paper_batch() returns trigger language plpgsql security definer set search_path = '' as $$
begin
  if tg_op = 'DELETE' then update public.class_papers set whom = array_remove(whom, old.name) where class_id = old.class_id and old.name = any (whom);
  elsif new.name <> old.name then update public.class_papers set whom = array_replace(array_remove(whom, new.name), old.name, new.name) where class_id = old.class_id and old.name = any (whom); end if;
  return null;
end $$;
drop trigger if exists paper_batch on public.class_batches;
create trigger paper_batch after update of name or delete on public.class_batches for each row execute function public.paper_batch();
-- a registration that nobody accepted goes with the account that sent it
create or replace function public.reg_left() returns trigger language plpgsql security definer set search_path = '' as $$
begin if new.user_id is null and new.state <> 'in' then delete from public.class_signs where reg_id = new.id and student_id is null; delete from public.class_regs where id = new.id; end if; return null; end $$;
drop trigger if exists reg_left on public.class_regs;
create trigger reg_left after update of user_id on public.class_regs for each row execute function public.reg_left();

-- === helpers, closed to browsers ===
create or replace function public.reg_clean(d jsonb) returns jsonb language plpgsql stable set search_path = '' as $$
declare o jsonb := '{}'; k text; v text; b date; mail text := '^[^@\s]+@[^@\s]+\.[^@\s]+$';
begin
  foreach k in array array['name','born','email','phone','address','past','wish','health','photos','p1','r1','e1','t1','p2','r2','e2','t2','en','et'] loop
    v := btrim(coalesce(d->>k, '')); if char_length(v) > (case when k in ('address','past','wish','health') then 1000 else 160 end) then raise exception 'too long'; end if;
    if v <> '' then o := o || jsonb_build_object(k, v); end if;
  end loop;
  begin b := (o->>'born')::date; exception when others then raise exception 'born'; end;
  if b is null or b > current_date - 700 or b < current_date - 40000 then raise exception 'born'; end if;
  if coalesce(o->>'name', '') = '' or char_length(o->>'name') > 80 or coalesce(o->>'en', '') = '' or coalesce(o->>'et', '') = '' then raise exception 'missing'; end if;
  if b > (current_date - interval '18 years')::date then
    if coalesce(o->>'p1', '') = '' or coalesce(o->>'t1', '') = '' or coalesce(o->>'e1', '') !~ mail then raise exception 'missing'; end if;
  elsif coalesce(o->>'phone', '') = '' or coalesce(o->>'email', '') !~ mail then raise exception 'missing'; end if;
  foreach k in array array['email','e1','e2'] loop if o ? k and o->>k !~ mail then raise exception 'email'; end if; end loop;
  foreach k in array array['phone','t1','t2','et'] loop if o ? k and char_length(regexp_replace(o->>k, '\D', '', 'g')) not between 7 and 15 then raise exception 'phone'; end if; end loop;
  if coalesce(o->>'photos', '') not in ('no','class','public') then o := o || '{"photos":"no"}'; end if;
  return o;
end $$;
create or replace function public.sign_one(p public.class_papers, s uuid, r uuid, student text, who text, what text, a jsonb, ok boolean) returns void language plpgsql security definer set search_path = '' as $$
declare q jsonb; i int := 0; l jsonb := '[]'; v text;
begin
  if char_length(btrim(coalesce(who, ''))) not between 3 and 120 or char_length(btrim(coalesce(what, ''))) not between 1 and 40 then raise exception 'sign'; end if;
  if not ok and p.kind not in ('event','exam') then raise exception 'sign'; end if;
  if ok then for q in select * from jsonb_array_elements(p.ask) loop
    v := left(btrim(coalesce(a->>i, '')), 1000); if v = '' and coalesce((q->>'must')::boolean, false) then raise exception 'missing'; end if;
    l := l || jsonb_build_array(jsonb_build_object('q', q->>'q', 'a', v)); i := i + 1;
  end loop; end if;
  insert into public.class_signs (class_id, paper_id, ver, student_id, reg_id, student, kind, title, body, answers, yes, signer, rel, email, user_id)
    values (p.class_id, p.id, p.ver, s, r, student, p.kind, p.title, public.paper_words(p, student), l, ok, btrim(who), btrim(what), coalesce((select email from auth.users where id = auth.uid()), ''), auth.uid());
end $$;
-- the waivers everybody signs, all at once with the registration. l: [{id, ver}], so that nobody signs words they have not seen
create or replace function public.sign_all(c uuid, s uuid, r uuid, student text, who text, what text, l jsonb) returns void language plpgsql security definer set search_path = '' as $$
declare p public.class_papers;
begin
  for p in select * from public.class_papers x where x.class_id = c and x.kind = 'waiver' and x.state = 'open' and '' = any (x.whom) and (x.opens is null or x.opens <= current_date)
    and (s is null or not exists (select 1 from public.class_signs g where g.paper_id = x.id and g.ver = x.ver and g.student_id = s)) loop
    if not exists (select 1 from jsonb_array_elements(l) e where e->>'id' = p.id::text and (e->>'ver')::int = p.ver) then raise exception 'words changed'; end if;
    perform public.sign_one(p, s, r, student, who, what, '[]', true);
  end loop;
end $$;
create or replace function public.guard_new(s uuid, what text) returns void language plpgsql security definer set search_path = '' as $$
begin
  if (select count(*) from public.class_guardians where student_id = s and user_id <> auth.uid()) >= 4 then raise exception 'four parents'; end if;
  insert into public.class_guardians (student_id, class_id, user_id, name, email, rel) select s, t.class_id, u.id, btrim(f.first_name || ' ' || f.last_name), coalesce(u.email, ''), left(btrim(what), 40)
    from public.class_students t, auth.users u join public.profiles f on f.id = u.id where t.id = s and u.id = auth.uid() on conflict (student_id, user_id) do update set rel = excluded.rel;
end $$;
revoke execute on function public.reg_clean(jsonb), public.sign_one(public.class_papers, uuid, uuid, text, text, text, jsonb, boolean), public.sign_all(uuid, uuid, uuid, text, text, text, jsonb), public.guard_new(uuid, text) from public, anon, authenticated;

-- === registration ===
create or replace function public.door(c uuid, fresh boolean) returns text language plpgsql security definer set search_path = '' as $$
declare k text;
begin
  if not public.teaches(c) then raise exception 'not your class'; end if;
  insert into public.class_doors (class_id, code) values (c, public.new_code()) on conflict (class_id) do update set code = case when fresh then excluded.code else public.class_doors.code end returning code into k; return k;
end $$;
-- what a family sees before it registers; whoever holds the link may know it, also before signing in
create or replace function public.reg_look(k text) returns jsonb language sql stable security definer set search_path = '' as $$
  select jsonb_build_object('id', c.id, 'class', c.name, 'logo', c.logo, 'dance', c.dance, 'open', d.is_open, 'words', d.words, 'guru', (select string_agg(name, ', ' order by added_at) from public.class_teachers where class_id = c.id and role = 'guru'),
    'batches', (select coalesce(jsonb_agg(jsonb_build_object('n', b.name, 'm', b.meets) order by b.name), '[]') from public.class_batches b where b.class_id = c.id),
    'waivers', (select coalesce(jsonb_agg(jsonb_build_object('id', p.id, 'ver', p.ver, 'title', p.title, 'body', public.paper_words(p, '{student}')) order by p.at), '[]') from public.class_papers p where p.class_id = c.id and p.kind = 'waiver' and p.state = 'open' and '' = any (p.whom) and (p.opens is null or p.opens <= current_date)))
  from public.class_doors d join public.classes c on c.id = d.class_id where d.code = k $$;
create or replace function public.reg_send(k text, d jsonb, who text, what text, l jsonb) returns uuid language plpgsql security definer set search_path = '' as $$
declare c uuid; o jsonb; r uuid;
begin
  if not exists (select 1 from public.profiles where id = auth.uid()) then raise exception 'sign in first'; end if;
  select class_id into c from public.class_doors where code = k and is_open; if c is null then raise exception 'closed'; end if;
  perform pg_advisory_xact_lock(hashtext(auth.uid()::text));
  o := public.reg_clean(d); if (what = 'self') <> public.grown(o) then raise exception 'parent signs'; end if;
  if (select count(*) from public.class_regs where user_id = auth.uid() and state = 'new') >= 8 or (select count(*) from public.class_regs where class_id = c and state = 'new') >= 200 then raise exception 'too many registrations'; end if;
  if exists (select 1 from public.class_regs x where x.class_id = c and x.user_id = auth.uid() and x.state <> 'no' and lower(x.d->>'name') = lower(o->>'name') and x.d->>'born' = o->>'born') then raise exception 'sent already'; end if;
  insert into public.class_regs (class_id, user_id, rel, signer, d) values (c, auth.uid(), what, btrim(who), o) returning id into r;
  perform public.sign_all(c, null, r, o->>'name', who, what, l); return r;
end $$;
-- the details of someone who is in the class already: filled in the first time, or changed. mine: 'self', or what the signer is to the child
create or replace function public.reg_fill(s uuid, d jsonb, who text, what text, l jsonb) returns void language plpgsql security definer set search_path = '' as $$
declare c uuid; o jsonb; r uuid;
begin
  if not public.family_of(s) then raise exception 'not yours'; end if;
  if char_length(btrim(coalesce(who, ''))) not between 3 and 120 then raise exception 'sign'; end if;
  select class_id into c from public.class_students where id = s; o := public.reg_clean(d);
  if (what = 'self') <> public.grown(o) then raise exception 'parent signs'; end if;
  -- a login that is already known to be a child's own cannot make itself a parent, nor make the child grown up
  if not public.guards(s) and exists (select 1 from public.class_guardians where student_id = s) and not coalesce((select public.grown(x.d) from public.class_regs x where x.student_id = s), false) then raise exception 'parent signs'; end if;
  if what <> 'self' then perform public.guard_new(s, what); end if;
  insert into public.class_regs (class_id, student_id, user_id, rel, signer, d, state) values (c, s, auth.uid(), what, btrim(who), o, 'in')
    on conflict (student_id) do update set d = excluded.d, user_id = excluded.user_id, rel = excluded.rel, signer = excluded.signer, at = now() returning id into r;
  perform public.sign_all(c, s, r, (select name from public.class_students where id = s), who, what, l);
end $$;
-- a teacher accepts: a new place in the class, or one that is there already
create or replace function public.reg_in(r uuid, b text, lev text, seat uuid) returns uuid language plpgsql security definer set search_path = '' as $$
declare x public.class_regs; s uuid := seat; t public.class_students;
begin
  select * into x from public.class_regs where id = r for update; if x.id is null or not public.teaches(x.class_id) then raise exception 'not your class'; end if; if x.state <> 'new' then raise exception 'done already'; end if;
  if x.user_id is null then raise exception 'done already'; end if;
  if s is null then insert into public.class_students (class_id, name, batch, level) values (x.class_id, x.d->>'name', btrim(coalesce(b, '')), coalesce(lev, '')) returning id into s;
  else
    select * into t from public.class_students where id = s and class_id = x.class_id and left_on is null for update; if t.id is null then raise exception 'not your class'; end if;
    if x.rel = 'self' and t.user_id is not null and t.user_id <> x.user_id then raise exception 'place taken'; end if;
    delete from public.class_regs where student_id = s;
  end if;
  if x.rel <> 'self' then insert into public.class_guardians (student_id, class_id, user_id, name, email, rel) select s, x.class_id, u.id, btrim(f.first_name || ' ' || f.last_name), coalesce(u.email, ''), x.rel from auth.users u join public.profiles f on f.id = u.id where u.id = x.user_id on conflict do nothing; end if;
  -- the login that registered is also the one the student practises with, for one child in a class
  if (select user_id from public.class_students where id = s) is null and not exists (select 1 from public.class_students where class_id = x.class_id and user_id = x.user_id) and not exists (select 1 from public.class_teachers where class_id = x.class_id and user_id = x.user_id) then
    update public.class_students set user_id = x.user_id, joined = now() where id = s; update public.class_private set code = null where student_id = s;
  end if;
  update public.class_regs set state = 'in', student_id = s where id = r;
  delete from public.class_signs g using public.class_signs h where g.reg_id = r and g.student_id is null and h.paper_id = g.paper_id and h.ver = g.ver and h.student_id = s;
  update public.class_signs set student_id = s where reg_id = r; return s;
end $$;
create or replace function public.reg_no(r uuid, why text) returns void language plpgsql security definer set search_path = '' as $$
begin
  if not exists (select 1 from public.class_regs where id = r and state = 'new' and public.teaches(class_id)) then raise exception 'done already'; end if;
  delete from public.class_signs where reg_id = r and student_id is null; update public.class_regs set state = 'no', words = btrim(coalesce(why, '')) where id = r;
end $$;
create or replace function public.reg_drop(r uuid) returns void language plpgsql security definer set search_path = '' as $$      -- the family takes it back
begin if not exists (select 1 from public.class_regs where id = r and user_id = auth.uid() and state <> 'in') then raise exception 'done already'; end if; delete from public.class_signs where reg_id = r and student_id is null; delete from public.class_regs where id = r; end $$;

-- === parents ===
create or replace function public.parent_link(s uuid) returns text language plpgsql security definer set search_path = '' as $$
declare k text := public.new_code();
begin
  if not (public.family_of(s) or public.teaches((select class_id from public.class_students where id = s))) then raise exception 'not yours'; end if;
  delete from public.class_parent_links where at < now() - interval '14 days';
  if (select count(*) from public.class_parent_links where student_id = s) >= 6 then raise exception 'too many open invitations'; end if;
  insert into public.class_parent_links (code, student_id) values (k, s); return k;
end $$;
create or replace function public.parent_look(k text) returns jsonb language sql stable security definer set search_path = '' as $$
  select jsonb_build_object('class', c.name, 'logo', c.logo, 'student', s.name) from public.class_parent_links l join public.class_students s on s.id = l.student_id join public.classes c on c.id = s.class_id where l.code = k and l.at > now() - interval '14 days' and s.left_on is null $$;
create or replace function public.parent_join(k text, what text) returns uuid language plpgsql security definer set search_path = '' as $$
declare s uuid;
begin
  if not exists (select 1 from public.profiles where id = auth.uid()) then raise exception 'sign in first'; end if;
  if what not in ('Mother','Father','Parent','Guardian') then raise exception 'sign'; end if;
  select l.student_id into s from public.class_parent_links l join public.class_students t on t.id = l.student_id where l.code = k and l.at > now() - interval '14 days' and t.left_on is null for update of l; if s is null then raise exception 'link used'; end if;
  perform public.guard_new(s, what); delete from public.class_parent_links where code = k; return s;
end $$;

-- === signing and asking ===
create or replace function public.sign_paper(p uuid, v int, s uuid, who text, a jsonb, ok boolean) returns void language plpgsql security definer set search_path = '' as $$
declare x public.class_papers; t public.class_students;
begin
  select * into x from public.class_papers where id = p for share; select * into t from public.class_students where id = s;
  if x.id is null or t.id is null or not public.family_of(s) or not public.asked(x, t) or x.state <> 'open' or (x.opens is not null and x.opens > current_date + 1) then raise exception 'closed'; end if;
  if not public.may_sign(s) then raise exception 'parent signs'; end if; if x.ver <> v then raise exception 'words changed'; end if;
  if exists (select 1 from public.class_signs where paper_id = p and ver = v and student_id = s) then raise exception 'done already'; end if;
  perform public.sign_one(x, s, null, t.name, who, coalesce((select rel from public.class_guardians where student_id = s and user_id = auth.uid()), 'self'), a, ok);
end $$;
create or replace function public.paper_again(p uuid) returns void language plpgsql security definer set search_path = '' as $$      -- a new year: everyone signs the same words again
begin if not exists (select 1 from public.class_papers where id = p and public.teaches(class_id)) then raise exception 'not your class'; end if; update public.class_papers set ver = ver + 1, state = 'open' where id = p; end $$;
create or replace function public.ask_perform(s uuid, what text, d date, wh text, pc text, nt text) returns uuid language plpgsql security definer set search_path = '' as $$
declare a uuid; g boolean := public.guards(s); n text;
begin
  if not public.family_of(s) then raise exception 'not yours'; end if; if (select count(*) from public.class_asks where student_id = s and state = 'new') >= 10 then raise exception 'too many asks'; end if;
  select btrim(first_name || ' ' || last_name) into n from public.profiles where id = auth.uid();
  insert into public.class_asks (class_id, student_id, title, day, place, piece, note, user_id, by_name, agreed, agreed_at) select class_id, id, btrim(what), d, btrim(wh), btrim(pc), btrim(nt), auth.uid(), n, case when g then n else '' end, case when g then now() end from public.class_students where id = s returning id into a; return a;
end $$;
create or replace function public.ask_agree(a uuid) returns void language plpgsql security definer set search_path = '' as $$
begin update public.class_asks set agreed = (select btrim(first_name || ' ' || last_name) from public.profiles where id = auth.uid()), agreed_at = now() where id = a and public.guards(student_id) and agreed = ''; if not found then raise exception 'not yours'; end if; end $$;
create or replace function public.ask_drop(a uuid) returns void language plpgsql security definer set search_path = '' as $$
begin delete from public.class_asks where id = a and state = 'new' and public.family_of(student_id); if not found then raise exception 'done already'; end if; end $$;
-- the guru's answer; a yes may put the student on a waiver for that performance
create or replace function public.ask_answer(a uuid, yes boolean, say text, paper uuid) returns void language plpgsql security definer set search_path = '' as $$
declare x public.class_asks;
begin
  select * into x from public.class_asks where id = a for update; if x.id is null or not public.teaches(x.class_id) then raise exception 'not your class'; end if;
  update public.class_asks set state = case when yes then 'yes' else 'no' end, words = btrim(coalesce(say, '')), answered = coalesce((select name from public.class_teachers where class_id = x.class_id and user_id = auth.uid()), ''), answered_at = now(), seen = false where id = a;
  if yes and paper is not null then update public.class_papers set seats = array_append(seats, x.student_id) where id = paper and class_id = x.class_id and not x.student_id = any (seats); end if;
end $$;

-- === the page of a family: every child of this login, or one place in a class ===
create or replace function public.family_home(only_one uuid default null) returns jsonb language sql stable security definer set search_path = '' as $$
  select jsonb_build_object('mail', not exists (select 1 from public.class_mail_off where user_id = auth.uid()),
  'waiting', (select coalesce(jsonb_agg(jsonb_build_object('id', r.id, 'class', c.name, 'name', r.d->>'name', 'state', r.state, 'words', r.words, 'at', r.at) order by r.at desc), '[]') from public.class_regs r join public.classes c on c.id = r.class_id where r.user_id = auth.uid() and r.state <> 'in' and only_one is null),
  'children', (select coalesce(jsonb_agg(x.j order by x.n, x.c), '[]') from (
    select s.name n, c.name c, jsonb_build_object('id', s.id, 'name', s.name, 'batch', s.batch, 'level', coalesce(nullif(s.level, ''), b.level, ''), 'meets', coalesce(b.meets, ''), 'class', jsonb_build_object('id', c.id, 'name', c.name, 'logo', c.logo, 'dance', c.dance, 'money', c.money, 'year_start', c.year_start),
      'parent', me.g, 'own', coalesce(s.user_id = auth.uid(), false), 'login', s.user_id is not null, 'may', public.may_sign(s.id), 'known', r.id is not null, 'grown', coalesce(public.grown(r.d), false), 'photos', r.d->>'photos',
      'd', case when me.g or public.grown(r.d) then r.d end,                                             -- a child's own login does not read the parents' details
      'parents', (select coalesce(jsonb_agg(jsonb_build_object('name', g.name, 'rel', g.rel, 'me', g.user_id = auth.uid()) order by g.at), '[]') from public.class_guardians g where g.student_id = s.id),
      'papers', (select coalesce(jsonb_agg(jsonb_build_object('id', p.id, 'ver', p.ver, 'kind', p.kind, 'title', p.title, 'body', public.paper_words(p, s.name), 'event', p.event, 'day', p.day, 'place', p.place, 'ask', p.ask, 'due', p.due, 'by', p.by_name, 'all', '' = any (p.whom)) order by p.due nulls last, p.at), '[]') from public.class_papers p where p.class_id = c.id and p.state = 'open' and (p.opens is null or p.opens <= current_date) and public.asked(p, s) and not exists (select 1 from public.class_signs g where g.paper_id = p.id and g.ver = p.ver and g.student_id = s.id)),
      'signs', (select coalesce(jsonb_agg(jsonb_build_object('id', g.id, 'kind', g.kind, 'title', g.title, 'body', g.body, 'answers', case when me.g or public.grown(r.d) then g.answers else '[]' end, 'yes', g.yes, 'signer', g.signer, 'rel', g.rel, 'at', g.at) order by g.at desc), '[]') from public.class_signs g where g.student_id = s.id),
      'asks', (select coalesce(jsonb_agg(to_jsonb(a) - 'user_id' - 'class_id' order by a.at desc), '[]') from public.class_asks a where a.student_id = s.id))
      || case when only_one is null then jsonb_build_object(
      'todo', (select coalesce(jsonb_agg(to_jsonb(q) order by q.due nulls last), '[]') from (select p.title, p.body, p.due, p.by_name, exists (select 1 from public.class_done d where d.post_id = p.id and d.student_id = s.id) done from public.class_posts p where p.class_id = c.id and (p.student_id is null or p.student_id = s.id) and (p.batch = '' or p.batch = s.batch) order by p.at desc limit 20) q),
      'lessons', (select coalesce(jsonb_agg(to_jsonb(q) order by q.day, q.starts), '[]') from (select d.day, d.starts, d.plan, d.links from public.class_days d where d.class_id = c.id and d.day between current_date - 1 and current_date + 60 and (d.batch = '' or d.batch = s.batch) and (d.starts <> '' or d.plan <> '') order by d.day, d.starts limit 6) q),
      'came', (select jsonb_build_object('p', count(*) filter (where mark = 'p'), 'l', count(*) filter (where mark = 'l'), 'a', count(*) filter (where mark = 'a'), 'e', count(*) filter (where mark = 'e')) from public.attendance where student_id = s.id and day > current_date - 90),
      'fees', (select coalesce(jsonb_agg(to_jsonb(q)), '[]') from (select f.label, f.amount, f.due, f.paid from public.class_fees f where f.student_id = s.id order by f.at desc limit 12) q),
      'cards', (select coalesce(jsonb_agg(to_jsonb(q)), '[]') from (select f.period, f.d, f.by_name, f.at from public.class_reports f where f.student_id = s.id and f.shared order by f.period desc limit 12) q),
      'talk', (select coalesce(jsonb_agg(to_jsonb(q) order by q.at), '[]') from (select m.teacher, m.by_name, m.body, m.at, m.voice <> '' as voice from public.class_talk m where m.student_id = s.id and m.ready order by m.at desc limit 30) q)) else '{}' end j
    from public.class_students s join public.classes c on c.id = s.class_id left join public.class_batches b on b.class_id = c.id and b.name = s.batch left join public.class_regs r on r.student_id = s.id and r.state = 'in' cross join lateral (select public.guards(s.id) g) me
    where s.left_on is null and (only_one is null and me.g or s.id = only_one and (me.g or s.user_id = auth.uid()))) x)) $$;
create or replace function public.family_say(s uuid, words text) returns void language plpgsql security definer set search_path = '' as $$
begin if not public.guards(s) then raise exception 'not yours'; end if; insert into public.class_talk (class_id, student_id, body) select class_id, id, btrim(words) from public.class_students where id = s; end $$;
create or replace function public.asks_seen(s uuid) returns void language sql security definer set search_path = '' as $$ update public.class_asks set seen = true where student_id = s and state <> 'new' and not seen and public.family_of(s) $$;
-- numbers for the menu and the class: children of this login, what waits for a signature, and for a teacher what waits for an answer
create or replace function public.forms_news() returns jsonb language sql stable security definer set search_path = '' as $$
  with f as (select s.id, s.class_id, coalesce(s.user_id = auth.uid(), false) own, public.guards(s.id) g, (select count(*) from public.class_papers p where p.class_id = s.class_id and p.state = 'open' and (p.opens is null or p.opens <= current_date) and public.asked(p, s) and not exists (select 1 from public.class_signs x where x.paper_id = p.id and x.ver = p.ver and x.student_id = s.id)) + (select count(*) from public.class_asks a where a.student_id = s.id and (a.state <> 'new' and not a.seen)) n
    from public.class_students s where s.left_on is null and (s.user_id = auth.uid() or s.id in (select student_id from public.class_guardians where user_id = auth.uid())))
  select jsonb_build_object('children', (select count(*) from f where g), 'waiting', (select count(*) from public.class_regs where user_id = auth.uid() and state = 'new'), 'todo', (select coalesce(sum(n), 0) from f where g),
    'classes', (select coalesce(jsonb_object_agg(class_id, n), '{}') from f where own),
    'teach', (select coalesce(jsonb_object_agg(t.class_id, jsonb_build_object('regs', (select count(*) from public.class_regs r where r.class_id = t.class_id and r.state = 'new'), 'asks', (select count(*) from public.class_asks a where a.class_id = t.class_id and a.state = 'new'))), '{}') from public.class_teachers t where t.user_id = auth.uid())) $$;

-- === mail. Only /api/notify can call it, with the key; letters go to confirmed logins only, once a day for each matter, 90 a day for the site ===
create or replace function public.mail_out(key text, what text, ref uuid) returns jsonb language plpgsql security definer set search_path = '' as $$
declare c uuid; l text[]; o jsonb; n int; p public.class_papers; a public.class_asks; r public.class_regs; nm text;
begin
  if not exists (select 1 from public.site_mail_key where k = key) then raise exception 'mail is off'; end if;
  if what = 'paper' then
    select * into p from public.class_papers where id = ref; c := p.class_id; if not public.teaches(c) or p.state <> 'open' or p.opens > current_date then raise exception 'not yours'; end if;
    select array_agg(distinct u.id::text) into l from public.class_students s join lateral (select g.user_id from public.class_guardians g where g.student_id = s.id union select s.user_id where s.user_id is not null) w on true join auth.users u on u.id = w.user_id
      where public.asked(p, s) and not exists (select 1 from public.class_signs g where g.paper_id = p.id and g.ver = p.ver and g.student_id = s.id);
    o := jsonb_build_object('kind', p.kind, 'title', p.title, 'due', p.due);
  elsif what in ('answer', 'ask') then
    select * into a from public.class_asks where id = ref; c := a.class_id;
    if what = 'answer' then if not public.teaches(c) or a.state = 'new' then raise exception 'not yours'; end if;
      select array_agg(distinct w.user_id::text) into l from (select user_id from public.class_guardians where student_id = a.student_id union select user_id from public.class_students where id = a.student_id) w;
    else if not public.family_of(a.student_id) then raise exception 'not yours'; end if; select array_agg(user_id::text) into l from public.class_teachers where class_id = c and role = 'guru'; end if;
    select name into nm from public.class_students where id = a.student_id; o := jsonb_build_object('title', a.title, 'student', nm);
  elsif what in ('in', 'reg') then
    select * into r from public.class_regs where id = ref; c := r.class_id;
    if what = 'in' then if not public.teaches(c) or r.state = 'new' then raise exception 'not yours'; end if; l := array[r.user_id::text];
    else if r.user_id is distinct from auth.uid() or r.state <> 'new' then raise exception 'not yours'; end if; select array_agg(user_id::text) into l from public.class_teachers where class_id = c and role = 'guru'; end if;
    o := jsonb_build_object('student', r.d->>'name', 'ok', r.state = 'in');
  else raise exception 'unknown'; end if;
  select array_agg(u.email::text) into l from auth.users u where u.id::text = any (l) and u.email_confirmed_at is not null and not exists (select 1 from public.class_mail_off f where f.user_id = u.id);
  n := coalesce(cardinality(l), 0); if n = 0 then return jsonb_build_object('to', '[]'::jsonb); end if;
  perform pg_advisory_xact_lock(727275);
  if exists (select 1 from public.class_mails m where m.what = mail_out.what and m.id = ref and m.day = current_date) then raise exception 'mailed today'; end if;
  if (select coalesce(sum(m.n), 0) from public.class_mails m where m.day = current_date) + n > 90 then raise exception 'mail is full'; end if;
  insert into public.class_mails (what, id, class_id, n) values (what, ref, c, n);
  return o || jsonb_build_object('to', to_jsonb(l), 'class', (select name from public.classes where id = c), 'id', c);
end $$;

-- who may call what
do $$ declare f text; begin
  foreach f in array array['guards(uuid)','family_of(uuid)','may_sign(uuid)','photo_ok(uuid)','door(uuid,boolean)','reg_send(text,jsonb,text,text,jsonb)','reg_fill(uuid,jsonb,text,text,jsonb)','reg_in(uuid,text,text,uuid)','reg_no(uuid,text)','reg_drop(uuid)','parent_link(uuid)','parent_join(text,text)','sign_paper(uuid,integer,uuid,text,jsonb,boolean)','paper_again(uuid)','ask_perform(uuid,text,date,text,text,text)','ask_agree(uuid)','ask_drop(uuid)','ask_answer(uuid,boolean,text,uuid)','family_home(uuid)','family_say(uuid,text)','asks_seen(uuid)','forms_news()','mail_out(text,text,uuid)'] loop
    execute format('revoke execute on function public.%s from public, anon', f); execute format('grant execute on function public.%s to authenticated', f);
  end loop;
end $$;
grant execute on function public.reg_look(text), public.parent_look(text) to anon, authenticated;
notify pgrst, 'reload schema';
-- the value for MAIL_KEY in Cloudflare (see the site guide). Keep it to yourself
select k as "MAIL_KEY" from public.site_mail_key;
