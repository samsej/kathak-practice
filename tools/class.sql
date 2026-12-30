-- Classes: gurus, teachers, students, register, instructions and report cards.
-- Run all of it in Supabase, SQL Editor, after accounts.sql. It can be run again safely.
-- Rules: a teacher reaches only the classes they teach; a student sees the class, its teachers, what is meant for them,
-- their own register and the report cards that were shared, never another student. Practice is seen by the teachers only
-- from the moment the student (for a child: the parent) opened the personal link, and only while they stay in the class.

create table if not exists public.classes (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(btrim(name)) between 1 and 80),
  logo text not null default '' check (logo = '' or (char_length(logo) < 80000 and logo ~ '^data:image/(png|jpeg|webp);base64,[A-Za-z0-9+/=]+$')),
  year_start int not null default 1 check (year_start between 1 and 12),       -- the month in which the year of the report cards begins
  goal int not null default 60 check (goal between 5 and 2000),                -- minutes of practice a week that count as good
  created_at timestamptz not null default now()
);
create table if not exists public.class_teachers (
  class_id uuid not null references public.classes on delete cascade,
  user_id uuid not null references auth.users on delete cascade,
  role text not null default 'teacher' check (role in ('guru','teacher')),
  name text not null,
  added_at timestamptz not null default clock_timestamp(),
  primary key (class_id, user_id)
);
create index if not exists class_teachers_user on public.class_teachers (user_id);
-- a student's place in the class. It works without a login (register, report card); user_id is filled when the link is opened
create table if not exists public.class_students (
  id uuid primary key default gen_random_uuid(),
  class_id uuid not null references public.classes on delete cascade,
  name text not null check (char_length(btrim(name)) between 1 and 80),
  batch text not null default '' check (char_length(batch) <= 40),
  level text not null default '' check (char_length(level) <= 40),             -- a level of the syllabus (course.js)
  user_id uuid references auth.users on delete set null,
  joined timestamptz,                                                          -- the practice is shared from here on
  left_on date,
  added_at timestamptz not null default clock_timestamp(),
  unique (id, class_id), unique (class_id, user_id)
);
create index if not exists class_students_user on public.class_students (user_id);
-- what only teachers see: the code of the personal link and a note
create table if not exists public.class_private (
  student_id uuid primary key,
  class_id uuid not null,
  code text unique,
  note text not null default '' check (char_length(note) <= 4000),
  foreign key (student_id, class_id) references public.class_students (id, class_id) on delete cascade
);
create table if not exists public.class_invites (                              -- links for further teachers: one use, 14 days
  code text primary key,
  class_id uuid not null references public.classes on delete cascade,
  at timestamptz not null default now()
);
create table if not exists public.class_days (                                 -- what was done in class; batch '' is everyone
  class_id uuid not null references public.classes on delete cascade,
  day date not null,
  batch text not null default '' check (char_length(batch) <= 40),
  note text not null default '' check (char_length(note) <= 2000),
  primary key (class_id, day, batch)
);
create table if not exists public.attendance (
  class_id uuid not null,
  student_id uuid not null,
  day date not null,
  mark text not null check (mark in ('p','l','a','e')),                        -- present, late, absent, excused
  primary key (student_id, day),
  foreign key (student_id, class_id) references public.class_students (id, class_id) on delete cascade
);
create index if not exists attendance_class on public.attendance (class_id, day);
create table if not exists public.class_posts (
  id uuid primary key default gen_random_uuid(),
  class_id uuid not null references public.classes on delete cascade,
  batch text not null default '' check (char_length(batch) <= 40),
  student_id uuid,                                                             -- empty: for the whole class, or the batch
  title text not null check (char_length(btrim(title)) between 1 and 120),
  body text not null default '' check (char_length(body) <= 6000),
  links jsonb not null default '[]' check (jsonb_typeof(links) = 'array' and pg_column_size(links) < 6000),
  due date,
  pinned boolean not null default false,
  by_name text not null default '',
  at timestamptz not null default now(),
  foreign key (student_id, class_id) references public.class_students (id, class_id) on delete cascade
);
create index if not exists class_posts_class on public.class_posts (class_id, at);
create table if not exists public.class_done (
  post_id uuid not null references public.class_posts on delete cascade,
  student_id uuid not null references public.class_students on delete cascade,
  at timestamptz not null default now(),
  primary key (post_id, student_id)
);
create table if not exists public.class_reports (
  class_id uuid not null,
  student_id uuid not null,
  period text not null check (period ~ '^\d{4}-(Q[1-4]|Y)$'),
  d jsonb not null check (jsonb_typeof(d) = 'object' and pg_column_size(d) < 20000),
  shared boolean not null default false,
  by_name text not null default '',
  at timestamptz not null default now(),
  primary key (student_id, period),
  foreign key (student_id, class_id) references public.class_students (id, class_id) on delete cascade
);

-- === since 26 December, evening: the dance of a class, batches with a plan, lessons, fees, messages, visits ===
alter table public.classes add column if not exists dance text not null default 'kathak' check (dance in ('kathak','bharatanatyam'));
alter table public.classes add column if not exists money text not null default '' check (char_length(money) <= 5);        -- the sign before an amount
-- a batch is the name that stands in class_students.batch; this row holds what the teachers chose for it
create table if not exists public.class_batches (
  class_id uuid not null references public.classes on delete cascade,
  name text not null check (char_length(btrim(name)) between 1 and 40),
  level text not null default '' check (char_length(level) <= 40),             -- for every student of the batch without a level of their own
  reach text not null default 'guided' check (reach in ('level','guided','all')),  -- what lies beyond the level: closed, open with a word of guidance, or plainly open
  plan jsonb not null default '[]' check (jsonb_typeof(plan) = 'array' and pg_column_size(plan) < 8000),   -- what the batch practises now: [{u: address, n: name, m: minutes, bpm: tempo}]
  meets text not null default '' check (char_length(meets) <= 120),            -- 'Saturdays, 10 to 11'
  fee numeric(10,2) check (fee >= 0),                                          -- the usual amount
  primary key (class_id, name)
);
alter table public.class_days add column if not exists starts text not null default '' check (starts ~ '^(\d\d:\d\d)?$');
alter table public.class_days add column if not exists plan text not null default '' check (char_length(plan) <= 2000);     -- what is planned; note is what was done
alter table public.class_days add column if not exists links jsonb not null default '[]' check (jsonb_typeof(links) = 'array' and pg_column_size(links) < 6000);
create table if not exists public.class_fees (                                 -- a register of fees. No money moves here
  id uuid primary key default gen_random_uuid(),
  class_id uuid not null,
  student_id uuid not null,
  label text not null check (char_length(btrim(label)) between 1 and 80),
  amount numeric(10,2) not null check (amount >= 0),
  due date,
  paid date,
  how text not null default '' check (char_length(how) <= 40),
  at timestamptz not null default now(),
  unique (student_id, label),
  foreign key (student_id, class_id) references public.class_students (id, class_id) on delete cascade
);
create index if not exists class_fees_class on public.class_fees (class_id, at);
create table if not exists public.class_talk (                                 -- messages between a student (a child's parent) and all teachers of the class
  id uuid primary key default gen_random_uuid(),
  class_id uuid not null,
  student_id uuid not null,
  body text not null check (char_length(btrim(body)) between 1 and 2000),
  teacher boolean not null default false,
  by_name text not null default '',
  at timestamptz not null default clock_timestamp(),
  seen timestamptz,                                                            -- when the other side read it
  foreign key (student_id, class_id) references public.class_students (id, class_id) on delete cascade
);
create index if not exists class_talk_student on public.class_talk (student_id, at);
create index if not exists class_talk_open on public.class_talk (class_id) where seen is null;
create table if not exists public.class_visits (                               -- the days on which a student opened the site signed in
  student_id uuid not null references public.class_students on delete cascade,
  day date not null,
  primary key (student_id, day)
);

-- === since 27 December: videos a student sends to the teachers, and what the teachers say about them ===
-- the file lies in the private store 'class-videos' as <class>/<student>/<id>.<kind>. It is taken away 30 days after the answer; the words stay
create table if not exists public.class_videos (
  id uuid primary key default gen_random_uuid(),
  class_id uuid not null,
  student_id uuid not null,
  title text not null check (char_length(btrim(title)) between 1 and 120),
  u text not null default '' check (char_length(u) <= 200),                     -- the page of this site it belongs to
  note text not null default '' check (char_length(note) <= 1000),             -- the student's question
  secs numeric(6,1) not null check (secs > 0 and secs <= 200),
  bytes int not null check (bytes > 0 and bytes <= 50000000),
  kind text not null check (kind in ('mp4','webm')),
  at timestamptz not null default now(),
  ready boolean not null default false,                                        -- the file has arrived
  kept boolean not null default true,                                          -- the file is still there
  say text not null default '' check (char_length(say) <= 4000),               -- the teacher's answer as a whole
  again boolean not null default false,                                        -- practise, and send it once more
  by_name text not null default '',
  reviewed timestamptz,
  seen timestamptz,                                                            -- when the student read the answer
  foreign key (student_id, class_id) references public.class_students (id, class_id) on delete cascade
);
create index if not exists class_videos_class on public.class_videos (class_id, at);
create index if not exists class_videos_student on public.class_videos (student_id, at);
create table if not exists public.class_video_notes (                          -- one moment of a video; x and y are the place of the ring, from 0 to 1
  id uuid primary key default gen_random_uuid(),
  video_id uuid not null references public.class_videos on delete cascade,
  t numeric(6,1) not null check (t >= 0 and t <= 200),
  tag text not null check (tag in ('good','pose','hands','feet','taal','face','other')),
  body text not null default '' check (char_length(body) <= 1000),
  x real check (x between 0 and 1),
  y real check (y between 0 and 1),
  by_name text not null default '',
  at timestamptz not null default now(),
  check ((x is null) = (y is null))
);
create index if not exists class_video_notes_video on public.class_video_notes (video_id, t);

-- === since 27 December, afternoon: live classes ===
-- Picture and sound go straight between the guru's device and each student's. Here stand only who is there and the letters with which two devices
-- find each other (offer and answer); they are removed when the class ends. Nobody reads or writes these tables but through the functions below
create table if not exists public.class_live (
  id uuid primary key default gen_random_uuid(),
  class_id uuid not null references public.classes on delete cascade,
  batch text not null default '' check (char_length(batch) <= 40),
  host uuid not null references auth.users on delete cascade,
  by_name text not null default '',
  day date not null,                                                           -- the guru's own day, for the register
  started timestamptz not null default now(),
  beat timestamptz not null default now(),                                     -- when the guru's page was last heard of
  ended timestamptz
);
create index if not exists class_live_open on public.class_live (class_id) where ended is null;
create table if not exists public.class_live_seats (
  live_id uuid not null references public.class_live on delete cascade,
  student_id uuid not null references public.class_students on delete cascade,
  key uuid not null,                                                           -- a new one for each try to connect
  offer text not null default '' check (char_length(offer) <= 60000),
  answer text not null default '' check (char_length(answer) <= 60000),
  seen timestamptz not null default now(),
  sent_out boolean not null default false,                                     -- the guru closed the door for this student
  primary key (live_id, student_id)
);

-- === since 27 December, evening: practice with AI (coach.js) ===
-- a pose or mudra that a teacher held before the camera: where the joints were (numbers, worked out on the teacher's device), what to look at, and,
-- if the teacher wished, a small picture. The student's own device compares; nothing about the student's practice is stored
create table if not exists public.class_poses (
  id uuid primary key default gen_random_uuid(),
  class_id uuid not null references public.classes on delete cascade,
  kind text not null check (kind in ('pose','hand')),
  name text not null check (char_length(name) between 1 and 60),
  note text not null default '' check (char_length(note) <= 300),
  marks jsonb not null check (jsonb_typeof(marks) = 'object' and char_length(marks::text) <= 6000),
  parts text[] not null default '{}' check (parts <@ array['arms','legs','body']),
  strict smallint not null default 2 check (strict between 1 and 3),
  pic text not null default '' check (pic = '' or (char_length(pic) < 80000 and pic ~ '^data:image/jpeg;base64,[A-Za-z0-9+/=]+$')),
  by_name text not null default '',
  at timestamptz not null default now()
);
create index if not exists class_poses_class on public.class_poses (class_id, at);

-- === since 27 December, night: the Teaching area ===
-- the shelf: a document, video, recording or web address, kept by one class and shown to any classes and batches of the same teacher
create table if not exists public.class_files (
  id uuid primary key default gen_random_uuid(),
  class_id uuid not null references public.classes on delete cascade,          -- where it was put; its teachers may change it
  title text not null check (char_length(btrim(title)) between 1 and 120),
  note text not null default '' check (char_length(note) <= 600),
  kind text not null check (kind in ('doc','video','audio','picture')),
  u text not null default '' check (u = '' or (char_length(u) <= 1000 and u ~ '^https://')),
  ext text not null default '' check (ext in ('','pdf','jpg','png','webp','mp3','m4a','mp4','webm','docx','pptx','xlsx')),   -- a file lies in the store 'class-files' as <class>/shelf/<id>.<ext>
  bytes bigint not null default 0 check (bytes between 0 and 50000000),
  ready boolean not null default false,
  by_name text not null default '',
  at timestamptz not null default now(),
  check ((u = '') <> (ext = ''))
);
create index if not exists class_files_class on public.class_files (class_id, at);
create table if not exists public.class_file_for (                             -- for whom: a class, or one batch of it. Without a line only the teachers see it
  file_id uuid not null references public.class_files on delete cascade,
  class_id uuid not null references public.classes on delete cascade,
  batch text not null default '' check (char_length(batch) <= 40),
  primary key (file_id, class_id, batch)
);
create index if not exists class_file_for_class on public.class_file_for (class_id);
-- a message may be spoken: the recording lies in 'class-files' as <class>/<student>/<id>.<voice>, and shows once it has arrived
alter table public.class_talk add column if not exists voice text not null default '' check (voice in ('','m4a','webm'));
alter table public.class_talk add column if not exists secs int not null default 0 check (secs between 0 and 200);
alter table public.class_talk add column if not exists bytes bigint not null default 0 check (bytes between 0 and 5000000);
alter table public.class_talk add column if not exists ready boolean not null default true;
alter table public.class_talk drop constraint if exists class_talk_body_check;
alter table public.class_talk add constraint class_talk_body_check check (char_length(body) <= 2000 and (voice <> '' or char_length(btrim(body)) >= 1));

-- === since 29 December: Rachna Studio, the guru's own compositions (studio.js) ===
-- a recording for them: 'voice' = the guru's own bols, one after the other, with d = where each lies; 'take' = one whole recitation. In 'class-files' as <class>/rachna/<id>.<ext>
create table if not exists public.class_sounds (
  id uuid primary key default gen_random_uuid(),
  class_id uuid not null references public.classes on delete cascade,
  kind text not null check (kind in ('voice','take')),
  d jsonb not null default '{}' check (jsonb_typeof(d) = 'object' and length(d::text) < 200000),
  ext text not null check (ext in ('mp3','m4a','webm','wav')),
  bytes bigint not null default 0 check (bytes between 0 and 50000000),
  ready boolean not null default false,
  by_name text not null default '',
  at timestamptz not null default now(),
  unique (id, class_id)
);
create index if not exists class_sounds_class on public.class_sounds (class_id);
-- one composition. whom: the batches that see it, '' = everyone, none = a draft for the teachers. d: {rows: notation, feet: steps, hands, voice, guide} (HANDOVER.md, "Rachna Studio")
create table if not exists public.class_rachna (
  id uuid primary key default gen_random_uuid(),
  class_id uuid not null references public.classes on delete cascade,
  title text not null check (char_length(btrim(title)) between 1 and 100),
  kind text not null default 'other' check (kind ~ '^[a-z]{2,20}$'),
  taal text not null check (taal ~ '^[a-z0-9-]{2,30}$'),
  bpm real not null check (bpm between 20 and 300),
  whom text[] not null default '{}' check (cardinality(whom) <= 60 and array_position(whom, null) is null),
  d jsonb not null check (jsonb_typeof(d) = 'object' and jsonb_typeof(d->'rows') = 'array' and length(d::text) < 200000),
  sound_id uuid,
  by_name text not null default '',
  at timestamptz not null default now(),
  foreign key (sound_id, class_id) references public.class_sounds (id, class_id)
);
create index if not exists class_rachna_class on public.class_rachna (class_id, at);
create index if not exists class_rachna_sound on public.class_rachna (sound_id);
-- a word of this guru that the table in vani.js does not know, taught once: 'ta ka' for how it is counted
create table if not exists public.class_words (
  class_id uuid not null references public.classes on delete cascade,
  word text not null check (char_length(btrim(word)) between 1 and 40),
  parts text not null check (char_length(btrim(parts)) between 1 and 80),
  primary key (class_id, word)
);

-- === since 28 December: a recording checked on the student's own device, by the guidance of the teacher (check.js, measure.js) ===
-- what is right for one thing (a taal, a nritta, a gesture ...): up to 10 points {p: what should be right, fix: what to tell the student if it is not,
-- test: what the device measures for it (measure.js; without it the teacher judges), ref: the pose or mudra it is compared with}
create or replace function public.good_points(l jsonb) returns boolean language sql immutable set search_path = '' as $$
  select case when jsonb_typeof(l) <> 'array' or jsonb_array_length(l) not between 1 and 10 then false else not exists (select 1 from jsonb_array_elements(l) e
    where jsonb_typeof(e) <> 'object' or coalesce(char_length(btrim(e->>'p')) not between 1 and 240, true) or coalesce(char_length(e->>'fix'), 0) > 300 or (select count(*) from jsonb_object_keys(case when jsonb_typeof(e) = 'object' then e else '{}' end) k where k not in ('p','fix','test','ref')) > 0
      or coalesce(e->>'test', '') !~ '^[a-z]{0,12}$' or coalesce(e->>'ref', '') !~ '^([0-9a-f-]{36})?$') end $$;
create table if not exists public.class_guides (
  id uuid primary key default gen_random_uuid(),
  class_id uuid not null references public.classes on delete cascade,
  kind text not null check (kind in ('taal','nritta','chapter','hands','feet','say','bols','face','other')),
  name text not null check (char_length(btrim(name)) between 1 and 100),
  u text not null default '' check (char_length(u) <= 200),                    -- the page of this site it belongs to
  points jsonb not null check (public.good_points(points)),
  by_name text not null default '',
  at timestamptz not null default now()
);
create index if not exists class_guides_class on public.class_guides (class_id, kind, name);
-- an earlier draft of this file made this table with other columns, and nothing could be written into it
do $$ declare n int; begin
  if exists (select 1 from information_schema.columns where table_schema = 'public' and table_name = 'class_checks' and column_name = 'units') then
    execute 'select count(*) from public.class_checks where marks is not null' into n; if n = 0 then drop table public.class_checks; end if;
  end if;
end $$;
-- one check. The recording never leaves the student's device; here is only what was asked and what the device found. Without a student: a teacher tried it
create table if not exists public.class_checks (
  id uuid primary key default gen_random_uuid(),
  class_id uuid not null references public.classes on delete cascade,
  student_id uuid,
  who uuid not null references auth.users on delete cascade,
  guide_id uuid references public.class_guides on delete set null,
  kind text not null,
  name text not null,
  points jsonb not null,                                                       -- as they were on that day
  media text not null check (media in ('audio','video')),
  secs int not null check (secs between 1 and 120),
  marks jsonb not null,                                                        -- for each point {v: yes, partly, no or unsure, say: what was measured}
  at timestamptz not null default now(),
  say text not null default '' check (char_length(say) <= 2000),               -- a teacher's own word on it
  by_name text not null default '',
  seen timestamptz,
  foreign key (student_id, class_id) references public.class_students (id, class_id) on delete cascade
);
create index if not exists class_checks_class on public.class_checks (class_id, at);
create index if not exists class_checks_student on public.class_checks (student_id, at);
create index if not exists class_checks_at on public.class_checks (at);

-- === who is who ===
create or replace function public.teaches(c uuid) returns boolean language sql stable security definer set search_path = '' as
  $$ select exists (select 1 from public.class_teachers where class_id = c and user_id = auth.uid()) $$;
create or replace function public.is_guru(c uuid) returns boolean language sql stable security definer set search_path = '' as
  $$ select exists (select 1 from public.class_teachers where class_id = c and user_id = auth.uid() and role = 'guru') $$;
create or replace function public.attends(c uuid) returns boolean language sql stable security definer set search_path = '' as
  $$ select exists (select 1 from public.class_students where class_id = c and user_id = auth.uid() and left_on is null) $$;
create or replace function public.my_seat(s uuid) returns boolean language sql stable security definer set search_path = '' as
  $$ select exists (select 1 from public.class_students where id = s and user_id = auth.uid()) $$;
-- is something for this batch, or this one student, meant for me?
create or replace function public.for_me(c uuid, b text, s uuid) returns boolean language sql stable security definer set search_path = '' as
  $$ select exists (select 1 from public.class_students where class_id = c and user_id = auth.uid() and left_on is null and (s is null or s = id) and (b = '' or b = batch)) $$;
-- a video: 'teach' for a teacher of its class, 'own' for the student who sent it, 'told' for that student once it is answered
create or replace function public.my_video(v uuid, part text) returns boolean language sql stable security definer set search_path = '' as
  $$ select exists (select 1 from public.class_videos x where x.id = v and case part when 'teach' then public.teaches(x.class_id) when 'own' then public.my_seat(x.student_id) when 'told' then x.reviewed is not null and public.my_seat(x.student_id) else false end) $$;
-- the file of a video: 'put' while it is on its way, by the student who sends it; 'use' (watch, remove) by that student and the teachers
create or replace function public.may_film(n text, part text) returns boolean language sql stable security definer set search_path = '' as
  $$ select exists (select 1 from public.class_videos v where v.id::text = split_part(split_part(n, '/', 3), '.', 1) and n = v.class_id || '/' || v.student_id || '/' || v.id || '.' || v.kind
    and case part when 'put' then not v.ready and public.my_seat(v.student_id) and public.attends(v.class_id) when 'use' then public.my_seat(v.student_id) or public.teaches(v.class_id) else false end) $$;

create or replace function public.sees_file(f uuid) returns boolean language sql stable security definer set search_path = '' as
  $$ select exists (select 1 from public.class_files x where x.id = f and public.teaches(x.class_id))
    or exists (select 1 from public.class_file_for t join public.class_files x on x.id = t.file_id where t.file_id = f and x.ready and (public.teaches(t.class_id) or public.for_me(t.class_id, t.batch, null))) $$;
create or replace function public.sees_rachna(r uuid) returns boolean language sql stable security definer set search_path = '' as
  $$ select exists (select 1 from public.class_rachna x where x.id = r and (public.teaches(x.class_id) or exists (select 1 from public.class_students s where s.class_id = x.class_id and s.user_id = auth.uid() and s.left_on is null and ('' = any (x.whom) or (s.batch <> '' and s.batch = any (x.whom)))))) $$;
create or replace function public.sees_sound(f uuid) returns boolean language sql stable security definer set search_path = '' as
  $$ select exists (select 1 from public.class_sounds x where x.id = f and public.teaches(x.class_id)) or exists (select 1 from public.class_rachna r join public.class_sounds x on x.id = r.sound_id where r.sound_id = f and x.ready and public.sees_rachna(r.id)) $$;
create or replace function public.may_file(n text, part text) returns boolean language sql stable security definer set search_path = '' as $$
  select case when split_part(n, '/', 2) = 'shelf'
    then exists (select 1 from public.class_files x where x.id::text = split_part(split_part(n, '/', 3), '.', 1) and n = x.class_id || '/shelf/' || x.id || '.' || x.ext
      and case part when 'put' then not x.ready and public.teaches(x.class_id) when 'see' then public.sees_file(x.id) when 'drop' then public.teaches(x.class_id) else false end)
    when split_part(n, '/', 2) = 'rachna'
    then exists (select 1 from public.class_sounds x where x.id::text = split_part(split_part(n, '/', 3), '.', 1) and n = x.class_id || '/rachna/' || x.id || '.' || x.ext
      and case part when 'put' then not x.ready and public.teaches(x.class_id) when 'see' then public.sees_sound(x.id) when 'drop' then public.teaches(x.class_id) else false end)
    else exists (select 1 from public.class_talk m where m.id::text = split_part(split_part(n, '/', 3), '.', 1) and m.voice <> '' and n = m.class_id || '/' || m.student_id || '/' || m.id || '.' || m.voice
      and case part when 'put' then not m.ready and case when m.teacher then public.teaches(m.class_id) else public.my_seat(m.student_id) and public.attends(m.class_id) end
        when 'see' then public.teaches(m.class_id) or public.my_seat(m.student_id) when 'drop' then public.teaches(m.class_id) or (not m.teacher and public.my_seat(m.student_id)) else false end) end $$;

do $$ declare t text; p record; begin
  foreach t in array array['classes','class_teachers','class_students','class_private','class_invites','class_days','attendance','class_posts','class_done','class_reports','class_batches','class_fees','class_talk','class_visits','class_videos','class_video_notes','class_live','class_live_seats','class_poses','class_files','class_file_for','class_sounds','class_rachna','class_words','class_guides','class_checks'] loop
    execute format('alter table public.%I enable row level security', t);
    execute format('revoke all on public.%I from anon, authenticated', t);
    for p in select policyname from pg_policies where schemaname = 'public' and tablename = t loop execute format('drop policy %I on public.%I', p.policyname, t); end loop;
  end loop;
end $$;
grant select, update (name, logo, year_start, goal, dance, money) on public.classes to authenticated;
grant select on public.class_teachers, public.class_done to authenticated;
grant select, insert (class_id, name, batch, level), update (name, batch, level, left_on), delete on public.class_students to authenticated;
grant select, update (note) on public.class_private to authenticated;
grant select, insert, update, delete on public.class_days, public.attendance to authenticated;
grant select, insert (class_id, batch, student_id, title, body, links, due, pinned), update (batch, student_id, title, body, links, due, pinned), delete on public.class_posts to authenticated;
grant select, insert (class_id, student_id, period, d, shared), update (class_id, student_id, period, d, shared), delete on public.class_reports to authenticated;

grant select, insert, update, delete on public.class_batches, public.class_fees to authenticated;
grant select, insert (id, class_id, student_id, body, voice, secs, bytes) on public.class_talk to authenticated;
grant select, insert (id, class_id, title, note, kind, u, ext, bytes), update (title, note), delete on public.class_files to authenticated;
grant select on public.class_file_for to authenticated;
grant select, insert (id, class_id, kind, d, ext, bytes), delete on public.class_sounds to authenticated;
grant select, insert (id, class_id, title, kind, taal, bpm, whom, d, sound_id), update (title, kind, taal, bpm, whom, d, sound_id), delete on public.class_rachna to authenticated;
grant select, insert, update (parts), delete on public.class_words to authenticated;
grant select on public.class_visits to authenticated;
grant select, insert (id, class_id, student_id, title, u, note, secs, bytes, kind), delete on public.class_videos to authenticated;
grant select, insert (video_id, t, tag, body, x, y), delete on public.class_video_notes to authenticated;
grant select, insert (class_id, kind, name, note, marks, parts, strict, pic), delete on public.class_poses to authenticated;
grant select, insert (class_id, kind, name, u, points), update (kind, name, u, points), delete on public.class_guides to authenticated;
grant select, delete on public.class_checks to authenticated;

create policy see on public.classes for select to authenticated using (public.teaches(id) or public.attends(id));
create policy set on public.classes for update to authenticated using (public.is_guru(id)) with check (public.is_guru(id));
create policy see on public.class_teachers for select to authenticated using (public.teaches(class_id) or public.attends(class_id));
create policy teach on public.class_students for all to authenticated using (public.teaches(class_id)) with check (public.teaches(class_id));
create policy own   on public.class_students for select to authenticated using (user_id = (select auth.uid()));
create policy teach on public.class_private for all to authenticated using (public.teaches(class_id)) with check (public.teaches(class_id));
create policy teach on public.class_days for all to authenticated using (public.teaches(class_id)) with check (public.teaches(class_id));
create policy own   on public.class_days for select to authenticated using (public.for_me(class_id, batch, null));
create policy teach on public.attendance for all to authenticated using (public.teaches(class_id)) with check (public.teaches(class_id));
create policy own   on public.attendance for select to authenticated using (public.my_seat(student_id));
create policy teach on public.class_posts for all to authenticated using (public.teaches(class_id)) with check (public.teaches(class_id));
create policy own   on public.class_posts for select to authenticated using (public.for_me(class_id, batch, student_id));
create policy teach on public.class_done for select to authenticated using (exists (select 1 from public.class_posts p where p.id = post_id and public.teaches(p.class_id)));
create policy own   on public.class_done for select to authenticated using (public.my_seat(student_id));
create policy teach on public.class_reports for all to authenticated using (public.teaches(class_id)) with check (public.teaches(class_id));
create policy own   on public.class_reports for select to authenticated using (shared and public.my_seat(student_id));

create policy teach on public.class_batches for all to authenticated using (public.teaches(class_id)) with check (public.teaches(class_id));
create policy teach on public.class_fees for all to authenticated using (public.teaches(class_id)) with check (public.teaches(class_id));
create policy own   on public.class_fees for select to authenticated using (public.my_seat(student_id));
create policy see   on public.class_talk for select to authenticated using (public.teaches(class_id) or public.my_seat(student_id));
create policy teach on public.class_files for all to authenticated using (public.teaches(class_id)) with check (public.teaches(class_id));
create policy see   on public.class_files for select to authenticated using (public.sees_file(id));
create policy see   on public.class_file_for for select to authenticated using (public.teaches(class_id) or exists (select 1 from public.class_files x where x.id = file_id and public.teaches(x.class_id)));
create policy teach on public.class_sounds for all to authenticated using (public.teaches(class_id)) with check (public.teaches(class_id));
create policy see   on public.class_sounds for select to authenticated using (public.sees_sound(id));
create policy teach on public.class_rachna for all to authenticated using (public.teaches(class_id)) with check (public.teaches(class_id));
create policy see   on public.class_rachna for select to authenticated using (public.sees_rachna(id));
create policy teach on public.class_words for all to authenticated using (public.teaches(class_id)) with check (public.teaches(class_id));
create policy tell  on public.class_talk for insert to authenticated with check (public.teaches(class_id) or (public.my_seat(student_id) and public.attends(class_id)));
create policy teach on public.class_visits for select to authenticated using (public.teaches((select class_id from public.class_students where id = student_id)));
create policy see   on public.class_videos for select to authenticated using (public.teaches(class_id) or public.my_seat(student_id));
create policy send  on public.class_videos for insert to authenticated with check (public.my_seat(student_id) and public.attends(class_id));
create policy drop_ on public.class_videos for delete to authenticated using (public.teaches(class_id) or public.my_seat(student_id));
create policy teach on public.class_poses for all to authenticated using (public.teaches(class_id)) with check (public.teaches(class_id));
create policy teach on public.class_guides for all to authenticated using (public.teaches(class_id)) with check (public.teaches(class_id));
create policy learn on public.class_guides for select to authenticated using (public.attends(class_id));
create policy see   on public.class_checks for select to authenticated using (public.teaches(class_id) or public.my_seat(student_id));
create policy drop_ on public.class_checks for delete to authenticated using (public.teaches(class_id) or public.my_seat(student_id));
create policy learn on public.class_poses for select to authenticated using (public.attends(class_id));
create policy teach on public.class_video_notes for all to authenticated using (public.my_video(video_id, 'teach')) with check (public.my_video(video_id, 'teach'));
create policy told  on public.class_video_notes for select to authenticated using (public.my_video(video_id, 'told'));
-- the store of the files: private, 50 MB a file. Outside Supabase (a test database) there is none
do $$ begin
  if to_regclass('storage.objects') is null then return; end if;
  insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types) values ('class-videos', 'class-videos', false, 50000000, array['video/mp4','video/webm'])
    on conflict (id) do update set public = false, file_size_limit = excluded.file_size_limit, allowed_mime_types = excluded.allowed_mime_types;
  drop policy if exists class_videos_put on storage.objects;
  drop policy if exists class_videos_see on storage.objects;
  drop policy if exists class_videos_drop on storage.objects;
  create policy class_videos_put  on storage.objects for insert to authenticated with check (bucket_id = 'class-videos' and public.may_film(name, 'put'));
  create policy class_videos_see  on storage.objects for select to authenticated using (bucket_id = 'class-videos' and public.may_film(name, 'use'));
  create policy class_videos_drop on storage.objects for delete to authenticated using (bucket_id = 'class-videos' and public.may_film(name, 'use'));
  insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types) values ('class-files', 'class-files', false, 50000000, array['application/pdf','image/jpeg','image/png','image/webp','audio/mpeg','audio/mp4','audio/webm','audio/wav','video/mp4','video/webm',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document','application/vnd.openxmlformats-officedocument.presentationml.presentation','application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'])
    on conflict (id) do update set public = false, file_size_limit = excluded.file_size_limit, allowed_mime_types = excluded.allowed_mime_types;
  drop policy if exists class_files_put on storage.objects;
  drop policy if exists class_files_see on storage.objects;
  drop policy if exists class_files_drop on storage.objects;
  create policy class_files_put  on storage.objects for insert to authenticated with check (bucket_id = 'class-files' and public.may_file(name, 'put'));
  create policy class_files_see  on storage.objects for select to authenticated using (bucket_id = 'class-files' and public.may_file(name, 'see'));
  create policy class_files_drop on storage.objects for delete to authenticated using (bucket_id = 'class-files' and public.may_file(name, 'drop'));
end $$;

-- === what happens by itself ===
create or replace function public.new_code() returns text language sql volatile set search_path = '' as $$ select replace(gen_random_uuid()::text, '-', '') $$;
create or replace function public.seat_change() returns trigger language plpgsql security definer set search_path = '' as $$
begin
  if tg_op = 'INSERT' then
    if (select count(*) from public.class_students where class_id = new.class_id) >= 500 then raise exception 'this class is full'; end if;
    return new;
  end if;
  if old.left_on is not null and new.left_on is null then new.user_id := null; end if;     -- coming back needs a new yes of the family
  if new.user_id is null then new.joined := null; end if;
  if old.user_id is not null and new.user_id is null then update public.class_private set code = public.new_code() where student_id = new.id; end if;
  return new;
end $$;
drop trigger if exists seat_change on public.class_students;
create trigger seat_change before insert or update on public.class_students for each row execute function public.seat_change();
create or replace function public.seat_new() returns trigger language plpgsql security definer set search_path = '' as $$
begin insert into public.class_private (student_id, class_id, code) values (new.id, new.class_id, public.new_code()); return null; end $$;
drop trigger if exists seat_new on public.class_students;
create trigger seat_new after insert on public.class_students for each row execute function public.seat_new();

-- a class is never without a guru: the teacher who is there longest takes over. Without any teacher the class goes
create or replace function public.teacher_gone() returns trigger language plpgsql security definer set search_path = '' as $$
begin
  if not exists (select 1 from public.class_teachers where class_id = old.class_id) then delete from public.classes where id = old.class_id;
  elsif not exists (select 1 from public.class_teachers where class_id = old.class_id and role = 'guru') then
    update public.class_teachers set role = 'guru' where class_id = old.class_id and user_id = (select user_id from public.class_teachers where class_id = old.class_id order by added_at limit 1);
  end if;
  return null;
end $$;
drop trigger if exists teacher_gone on public.class_teachers;
create trigger teacher_gone after delete on public.class_teachers for each row execute function public.teacher_gone();

create or replace function public.signed_by() returns trigger language plpgsql security definer set search_path = '' as $$
begin
  if tg_table_name = 'class_posts' and tg_op = 'INSERT' and (select count(*) from public.class_posts where class_id = new.class_id) >= 5000 then raise exception 'too many posts'; end if;
  if tg_table_name = 'class_reports' then new.at := clock_timestamp(); end if;
  new.by_name := coalesce((select name from public.class_teachers where class_id = new.class_id and user_id = auth.uid()), new.by_name, '');
  return new;
end $$;
drop trigger if exists signed_by on public.class_posts;
drop trigger if exists signed_by on public.class_reports;
create trigger signed_by before insert on public.class_posts for each row execute function public.signed_by();
create trigger signed_by before insert or update on public.class_reports for each row execute function public.signed_by();

-- who wrote a message is decided here, not by the page; two hundred a day in one thread are enough
-- what the store holds, or is about to: the free plan gives 1 GB for the whole site
create or replace function public.store_used() returns bigint language sql stable security definer set search_path = '' as
  $$ select (select coalesce(sum(bytes), 0) from public.class_videos where kept) + (select coalesce(sum(bytes), 0) from public.class_files) + (select coalesce(sum(bytes), 0) from public.class_sounds) + (select coalesce(sum(bytes), 0) from public.class_talk where voice <> '') $$;
create or replace function public.talk_by() returns trigger language plpgsql security definer set search_path = '' as $$
begin
  if (select count(*) from public.class_talk where student_id = new.student_id and at > now() - interval '1 day') >= 200 then raise exception 'too many messages'; end if;
  if new.voice <> '' then perform pg_advisory_xact_lock(727274); if public.store_used() + new.bytes > 900000000 then raise exception 'no room for files'; end if; end if;
  new.ready := new.voice = ''; new.teacher := public.teaches(new.class_id); new.at := clock_timestamp(); new.seen := null;
  new.by_name := coalesce(case when new.teacher then (select name from public.class_teachers where class_id = new.class_id and user_id = auth.uid()) else (select btrim(first_name || ' ' || last_name) from public.profiles where id = auth.uid()) end, '');
  return new;
end $$;
drop trigger if exists talk_by on public.class_talk;
create trigger talk_by before insert on public.class_talk for each row execute function public.talk_by();

-- the store of the free plan holds 1 GB for the whole site: ten waiting videos for one student, and 900 MB in all
create or replace function public.video_new() returns trigger language plpgsql security definer set search_path = '' as $$
begin
  perform pg_advisory_xact_lock(727274);
  if (select count(*) from public.class_videos where student_id = new.student_id and kept and reviewed is null) >= 10 then raise exception 'too many videos'; end if;
  if public.store_used() + new.bytes > 900000000 then raise exception 'no room for videos'; end if;
  return new;
end $$;
drop trigger if exists video_new on public.class_videos;
create trigger video_new before insert on public.class_videos for each row execute function public.video_new();
create or replace function public.file_new() returns trigger language plpgsql security definer set search_path = '' as $$
begin
  perform pg_advisory_xact_lock(727274);
  if (select count(*) from public.class_files where class_id = new.class_id) >= 300 then raise exception 'too many files'; end if;
  if new.ext <> '' and (new.bytes < 1 or public.store_used() + new.bytes > 900000000) then raise exception 'no room for files'; end if;
  new.ready := new.ext = ''; if new.ext = '' then new.bytes := 0; end if;
  new.by_name := coalesce((select name from public.class_teachers where class_id = new.class_id and user_id = auth.uid()), ''); return new;
end $$;
drop trigger if exists file_new on public.class_files;
create trigger file_new before insert on public.class_files for each row execute function public.file_new();
create or replace function public.video_note_by() returns trigger language plpgsql security definer set search_path = '' as $$
begin
  if (select count(*) from public.class_video_notes where video_id = new.video_id) >= 100 then raise exception 'too many notes'; end if;
  new.by_name := coalesce((select t.name from public.class_teachers t join public.class_videos v on v.class_id = t.class_id where v.id = new.video_id and t.user_id = auth.uid()), ''); return new;
end $$;
drop trigger if exists video_note_by on public.class_video_notes;
create trigger video_note_by before insert on public.class_video_notes for each row execute function public.video_note_by();

-- === what the page calls ===
-- the file has arrived: its true size is taken from the store. Only then do the teachers see the video
create or replace function public.video_ready(v uuid) returns void language plpgsql security definer set search_path = '' as $$
declare n bigint;
begin
  if not public.my_video(v, 'own') then raise exception 'not yours'; end if;
  select (o.metadata->>'size')::bigint into n from storage.objects o join public.class_videos x on o.name = x.class_id || '/' || x.student_id || '/' || x.id || '.' || x.kind where x.id = v and o.bucket_id = 'class-videos';
  if n is null then raise exception 'no file'; end if;
  update public.class_videos set ready = true, bytes = greatest(1, least(n, 50000000)), at = now() where id = v and not ready;
end $$;
-- the answer goes to the student, whole; sending it again changes it
create or replace function public.video_answer(v uuid, words text, once_more boolean) returns void language plpgsql security definer set search_path = '' as $$
begin
  if not public.my_video(v, 'teach') then raise exception 'not yours'; end if;
  update public.class_videos x set say = btrim(words), again = once_more, reviewed = now(), seen = null, by_name = coalesce((select t.name from public.class_teachers t where t.class_id = x.class_id and t.user_id = auth.uid()), '') where x.id = v and x.ready;
end $$;
create or replace function public.video_seen(v uuid) returns void language plpgsql security definer set search_path = '' as $$
begin
  if not public.my_video(v, 'told') then raise exception 'not yours'; end if;
  update public.class_videos set seen = now() where id = v and seen is null;
end $$;
-- after the file was removed from the store: the words stay, the place is free again
create or replace function public.video_gone(v uuid) returns void language plpgsql security definer set search_path = '' as $$
begin
  if not (public.my_video(v, 'teach') or public.my_video(v, 'own')) then raise exception 'not yours'; end if;
  if exists (select 1 from storage.objects o join public.class_videos x on o.name = x.class_id || '/' || x.student_id || '/' || x.id || '.' || x.kind where x.id = v and o.bucket_id = 'class-videos') then raise exception 'the file is still there'; end if;
  update public.class_videos set kept = false where id = v;
end $$;
-- the other side's messages in one thread are read now
create or replace function public.talk_seen(s uuid) returns void language plpgsql security definer set search_path = '' as $$
declare t boolean := public.teaches((select class_id from public.class_students where id = s));
begin
  if not (t or public.my_seat(s)) then raise exception 'not yours'; end if;
  update public.class_talk set seen = now() where student_id = s and seen is null and teacher <> t;
end $$;
-- a file or a spoken message has arrived in the store: now the others see it, with its true size
create or replace function public.file_ready(f uuid) returns void language plpgsql security definer set search_path = '' as $$
declare n bigint;
begin
  if not exists (select 1 from public.class_files x where x.id = f and public.teaches(x.class_id)) then raise exception 'not yours'; end if;
  select (o.metadata->>'size')::bigint into n from storage.objects o join public.class_files x on o.name = x.class_id || '/shelf/' || x.id || '.' || x.ext where x.id = f and o.bucket_id = 'class-files';
  if n is null then raise exception 'no file'; end if; update public.class_files set ready = true, bytes = n where id = f;
end $$;
create or replace function public.sound_new() returns trigger language plpgsql security definer set search_path = '' as $$
begin
  perform pg_advisory_xact_lock(727274);
  if (select count(*) from public.class_sounds where class_id = new.class_id) >= 300 then raise exception 'too many files'; end if;
  if new.bytes < 1 or public.store_used() + new.bytes > 900000000 then raise exception 'no room for files'; end if;
  new.ready := false; new.by_name := coalesce((select name from public.class_teachers where class_id = new.class_id and user_id = auth.uid()), ''); return new;
end $$;
drop trigger if exists sound_new on public.class_sounds;
create trigger sound_new before insert on public.class_sounds for each row execute function public.sound_new();
create or replace function public.sound_ready(f uuid) returns void language plpgsql security definer set search_path = '' as $$
declare n bigint;
begin
  if not exists (select 1 from public.class_sounds x where x.id = f and public.teaches(x.class_id)) then raise exception 'not yours'; end if;
  select (o.metadata->>'size')::bigint into n from storage.objects o join public.class_sounds x on o.name = x.class_id || '/rachna/' || x.id || '.' || x.ext where x.id = f and o.bucket_id = 'class-files';
  if n is null then raise exception 'no file'; end if; update public.class_sounds set ready = true, bytes = n where id = f;
end $$;
create or replace function public.rachna_new() returns trigger language plpgsql security definer set search_path = '' as $$
begin
  if tg_op = 'INSERT' and (select count(*) from public.class_rachna where class_id = new.class_id) >= 500 then raise exception 'too many files'; end if;
  if tg_op = 'INSERT' then new.by_name := coalesce((select name from public.class_teachers where class_id = new.class_id and user_id = auth.uid()), ''); end if;
  new.at := now(); return new;
end $$;
drop trigger if exists rachna_new on public.class_rachna;
create trigger rachna_new before insert or update on public.class_rachna for each row execute function public.rachna_new();
create or replace function public.voice_ready(m uuid) returns void language plpgsql security definer set search_path = '' as $$
declare n bigint;
begin
  if not exists (select 1 from public.class_talk x where x.id = m and case when x.teacher then public.teaches(x.class_id) else public.my_seat(x.student_id) end) then raise exception 'not yours'; end if;
  select (o.metadata->>'size')::bigint into n from storage.objects o join public.class_talk x on o.name = x.class_id || '/' || x.student_id || '/' || x.id || '.' || x.voice where x.id = m and o.bucket_id = 'class-files';
  if n is null then raise exception 'no file'; end if; if n > 5000000 then raise exception 'too long'; end if;
  update public.class_talk set ready = true, bytes = n, at = clock_timestamp() where id = m and not ready;
end $$;
-- takes a spoken message back, once its file is gone
create or replace function public.voice_drop(m uuid) returns void language plpgsql security definer set search_path = '' as $$
begin
  if not exists (select 1 from public.class_talk x where x.id = m and x.voice <> '' and case when x.teacher then public.teaches(x.class_id) else public.my_seat(x.student_id) end) then raise exception 'not yours'; end if;
  if exists (select 1 from storage.objects o join public.class_talk x on o.name = x.class_id || '/' || x.student_id || '/' || x.id || '.' || x.voice where x.id = m and o.bucket_id = 'class-files') then raise exception 'the file is still there'; end if;
  delete from public.class_talk where id = m;
end $$;
-- for whom a thing on the shelf is: [{c: class, b: batch or empty}]. Only classes one teaches; what another teacher chose for another class stays
create or replace function public.file_share(f uuid, whom jsonb) returns void language plpgsql security definer set search_path = '' as $$
begin
  if not exists (select 1 from public.class_files x where x.id = f and public.teaches(x.class_id)) then raise exception 'not yours'; end if;
  if jsonb_typeof(whom) <> 'array' or jsonb_array_length(whom) > 100 then raise exception 'too many'; end if;
  if exists (select 1 from jsonb_array_elements(whom) w where not public.teaches((w->>'c')::uuid)) then raise exception 'not your class'; end if;
  delete from public.class_file_for where file_id = f and public.teaches(class_id);
  insert into public.class_file_for (file_id, class_id, batch) select f, (w->>'c')::uuid, coalesce(w->>'b', '') from jsonb_array_elements(whom) w on conflict do nothing;
end $$;
create or replace function public.guide_new() returns trigger language plpgsql security definer set search_path = '' as $$
begin
  if tg_op = 'INSERT' and (select count(*) from public.class_guides where class_id = new.class_id) >= 200 then raise exception 'too much guidance'; end if;
  new.at := now(); new.by_name := coalesce((select name from public.class_teachers where class_id = new.class_id and user_id = auth.uid()), ''); return new;
end $$;
drop trigger if exists guide_new on public.class_guides;
create trigger guide_new before insert or update on public.class_guides for each row execute function public.guide_new();
-- the device of a student of the class, or of a teacher who tries it, writes what it found. With guidance g its points count, otherwise the general ones (pts)
create or replace function public.check_save(c uuid, g uuid, what text, title text, pts jsonb, med text, len int, l jsonb) returns uuid language plpgsql security definer set search_path = '' as $$
declare s uuid; n uuid; w public.class_guides;
begin
  select id into s from public.class_students where class_id = c and user_id = auth.uid() and left_on is null limit 1;
  if s is null and not public.teaches(c) then raise exception 'not your class'; end if; if public.teaches(c) then s := null; end if;
  if g is not null then select * into w from public.class_guides where id = g and class_id = c; if w.id is null then raise exception 'no such guidance'; end if; what := w.kind; title := w.name; if w.points is distinct from pts then raise exception 'guidance changed'; end if; end if;
  if coalesce(med, '') not in ('audio','video') or len is null or len not between 1 and 120 or public.good_points(pts) is not true or coalesce(char_length(btrim(title)), 0) not between 1 and 100 or coalesce(what, '') not in ('taal','nritta','chapter','hands','feet','say','bols','face','other') then raise exception 'not a check'; end if;
  if jsonb_typeof(l) is distinct from 'array' then raise exception 'not an answer'; end if;
  if jsonb_array_length(l) <> jsonb_array_length(pts) or exists (select 1 from jsonb_array_elements(l) e where coalesce(e->>'v', '') not in ('yes','partly','no','unsure') or coalesce(char_length(e->>'say'), 0) > 300 or (select count(*) from jsonb_object_keys(case when jsonb_typeof(e) = 'object' then e else '{}' end) k where k not in ('v','say')) > 0) then raise exception 'not an answer'; end if;
  perform pg_advisory_xact_lock(hashtext('check' || auth.uid()::text));
  if (select count(*) from public.class_checks where who = auth.uid() and at > now() - interval '1 day') >= 40 then raise exception 'enough checks'; end if;
  insert into public.class_checks (class_id, student_id, who, guide_id, kind, name, points, media, secs, marks) values (c, s, auth.uid(), g, what, btrim(title), pts, med, len, l) returning id into n; return n;
end $$;
create or replace function public.check_say(k uuid, words text) returns void language plpgsql security definer set search_path = '' as $$
begin
  if not exists (select 1 from public.class_checks x where x.id = k and public.teaches(x.class_id)) then raise exception 'not yours'; end if;
  update public.class_checks x set say = left(btrim(words), 2000), seen = null, by_name = coalesce((select t.name from public.class_teachers t where t.class_id = x.class_id and t.user_id = auth.uid()), '') where x.id = k;
end $$;
create or replace function public.check_seen(k uuid) returns void language sql security definer set search_path = '' as $$ update public.class_checks x set seen = now() where x.id = k and x.say <> '' and x.seen is null and public.my_seat(x.student_id) $$;
-- five poses and five mudras for each class, while this is on trial
create or replace function public.pose_new() returns trigger language plpgsql security definer set search_path = '' as $$
begin
  perform 1 from public.classes where id = new.class_id for update;
  if (select count(*) from public.class_poses where class_id = new.class_id and kind = new.kind) >= 5 then raise exception 'five at most'; end if;
  new.by_name := coalesce((select name from public.class_teachers where class_id = new.class_id and user_id = auth.uid()), ''); return new;
end $$;
drop trigger if exists pose_new on public.class_poses;
create trigger pose_new before insert on public.class_poses for each row execute function public.pose_new();
-- === the live class ===
-- the student's own place in a live class that is open and meant for them; null for everybody else
create or replace function public.live_seat(l uuid) returns uuid language sql stable security definer set search_path = '' as $$
  select s.id from public.class_live v join public.class_students s on s.class_id = v.class_id and s.user_id = auth.uid() and s.left_on is null and (v.batch = '' or v.batch = s.batch) where v.id = l and v.ended is null $$;
create or replace function public.live_host(l uuid) returns boolean language sql stable security definer set search_path = '' as
  $$ select exists (select 1 from public.class_live v where v.id = l and v.host = auth.uid() and v.ended is null and public.teaches(v.class_id)) $$;
create or replace function public.live_member(l uuid) returns boolean language sql stable security definer set search_path = '' as
  $$ select public.live_host(l) or public.live_seat(l) is not null $$;
create or replace function public.live_start(c uuid, b text, d date) returns uuid language plpgsql security definer set search_path = '' as $$
declare l uuid;
begin
  if not public.teaches(c) then raise exception 'not your class'; end if; if abs(d - current_date) > 1 then raise exception 'wrong day'; end if;
  perform 1 from public.classes where id = c for update;
  if exists (select 1 from public.class_live where class_id = c and ended is null and host <> auth.uid() and beat > now() - interval '1 minute' and (batch = b or batch = '' or b = '')) then raise exception 'another live class'; end if;
  delete from public.class_live_seats where live_id in (select id from public.class_live where class_id = c and (ended is not null or host = auth.uid() or batch = b or batch = '' or b = ''));
  update public.class_live set ended = now() where class_id = c and ended is null and (host = auth.uid() or batch = b or batch = '' or b = '');
  insert into public.class_live (class_id, batch, host, by_name, day) values (c, b, auth.uid(), coalesce((select name from public.class_teachers where class_id = c and user_id = auth.uid()), ''), d) returning id into l;
  return l;
end $$;
create or replace function public.live_end(l uuid) returns void language plpgsql security definer set search_path = '' as $$
begin
  if not exists (select 1 from public.class_live v where v.id = l and public.teaches(v.class_id)) then raise exception 'not your class'; end if;
  update public.class_live set ended = now() where id = l and ended is null; delete from public.class_live_seats where live_id = l;
end $$;
-- the guru's page asks this every two seconds: who is at the door (with an offer) and who is still there
create or replace function public.live_room(l uuid) returns jsonb language plpgsql security definer set search_path = '' as $$
begin
  if not public.live_host(l) then raise exception 'not open'; end if;
  update public.class_live set beat = now() where id = l and beat < now() - interval '8 seconds';
  return (select coalesce(jsonb_agg(jsonb_build_object('s', x.student_id, 'name', s.name, 'key', x.key, 'offer', case when x.answer = '' then x.offer else '' end) order by s.name), '[]')
    from public.class_live_seats x join public.class_students s on s.id = x.student_id where x.live_id = l and not x.sent_out and x.key is not null and x.offer <> '' and x.seen > now() - interval '40 seconds');
end $$;
-- the guru lets a student in: the register says present, unless it says something already
create or replace function public.live_answer(l uuid, s uuid, k uuid, words text) returns boolean language plpgsql security definer set search_path = '' as $$
begin
  if not public.live_host(l) then raise exception 'not open'; end if;
  update public.class_live_seats set answer = words where live_id = l and student_id = s and key = k and not sent_out; if not found then return false; end if;
  insert into public.attendance (class_id, student_id, day, mark) select v.class_id, s, v.day, 'p' from public.class_live v where v.id = l on conflict do nothing;
  return true;
end $$;
create or replace function public.live_out(l uuid, s uuid) returns void language plpgsql security definer set search_path = '' as $$
begin if not public.live_host(l) then raise exception 'not open'; end if; update public.class_live_seats set sent_out = true, offer = '', answer = '' where live_id = l and student_id = s; end $$;
-- a student knocks, with a new key and offer each time
create or replace function public.live_knock(l uuid, k uuid, words text) returns void language plpgsql security definer set search_path = '' as $$
declare me uuid := public.live_seat(l);
begin
  if me is null then raise exception 'not open'; end if;
  if exists (select 1 from public.class_live_seats where live_id = l and student_id = me and sent_out) then raise exception 'sent out'; end if;
  if (select count(*) from public.class_live_seats where live_id = l and student_id <> me and offer <> '' and seen > now() - interval '40 seconds') >= 12 then raise exception 'live class full'; end if;
  insert into public.class_live_seats (live_id, student_id, key, offer) values (l, me, k, words) on conflict (live_id, student_id) do update set key = excluded.key, offer = excluded.offer, answer = '', seen = now();
end $$;
create or replace function public.live_look(l uuid, k uuid) returns jsonb language plpgsql security definer set search_path = '' as $$
declare me uuid := public.live_seat(l); r record;
begin
  if me is null then return jsonb_build_object('open', false); end if;
  update public.class_live_seats set seen = now() where live_id = l and student_id = me and key = k returning answer, sent_out into r;
  return jsonb_build_object('open', true, 'here', (select beat > now() - interval '40 seconds' from public.class_live where id = l), 'mine', r.answer is not null and not r.sent_out, 'answer', coalesce(r.answer, ''));
end $$;
create or replace function public.live_leave(l uuid, k uuid) returns void language sql security definer set search_path = '' as
  $$ update public.class_live_seats set offer = '', answer = '' where live_id = l and student_id = public.live_seat(l) and key = k $$;
-- a student opened the site today; the day of the student's own clock, never far from the server's
create or replace function public.here_today(d date) returns void language plpgsql security definer set search_path = '' as $$
begin
  if abs(d - current_date) > 1 then return; end if;
  insert into public.class_visits (student_id, day) select id, d from public.class_students where user_id = auth.uid() and left_on is null on conflict do nothing;
end $$;
-- a batch gets a new name everywhere, or goes: its students stay in the class without a batch
create or replace function public.name_batch(c uuid, old text, fresh text) returns void language plpgsql security definer set search_path = '' as $$
begin
  if not public.teaches(c) then raise exception 'not your class'; end if; fresh := btrim(fresh); if old = '' or old = fresh then return; end if;
  if fresh <> '' and (exists (select 1 from public.class_batches where class_id = c and name = fresh) or exists (select 1 from public.class_students where class_id = c and batch = fresh)) then raise exception 'batch exists'; end if;
  update public.class_students set batch = fresh where class_id = c and batch = old;
  if fresh = '' then
    update public.class_rachna set whom = array_remove(whom, old) where class_id = c and old = any (whom);
    delete from public.class_file_for where class_id = c and batch = old;
    delete from public.class_posts where class_id = c and batch = old; delete from public.class_days where class_id = c and batch = old; delete from public.class_batches where class_id = c and name = old;
  else
    update public.class_rachna set whom = array_replace(array_remove(whom, fresh), old, fresh) where class_id = c and old = any (whom);
    delete from public.class_file_for t where t.class_id = c and t.batch = fresh; update public.class_file_for set batch = fresh where class_id = c and batch = old;
    update public.class_posts set batch = fresh where class_id = c and batch = old; update public.class_days set batch = fresh where class_id = c and batch = old; update public.class_batches set name = fresh where class_id = c and name = old;
  end if;
end $$;
drop function if exists public.make_class(text);
create or replace function public.make_class(title text, style text default 'kathak') returns uuid language plpgsql security definer set search_path = '' as $$
declare c uuid; n text;
begin
  select btrim(first_name || ' ' || last_name) into n from public.profiles where id = auth.uid();
  if n is null then raise exception 'sign in first'; end if;
  if (select count(*) from public.class_teachers where user_id = auth.uid() and role = 'guru') >= 3 then raise exception 'three classes at most'; end if;
  insert into public.classes (name, dance) values (btrim(title), style) returning id into c;
  insert into public.class_teachers (class_id, user_id, role, name) values (c, auth.uid(), 'guru', n);
  return c;
end $$;
create or replace function public.delete_class(c uuid) returns void language plpgsql security definer set search_path = '' as $$
begin if not public.is_guru(c) then raise exception 'only a guru can do this'; end if; delete from public.classes where id = c; end $$;
create or replace function public.invite_teacher(c uuid) returns text language plpgsql security definer set search_path = '' as $$
declare k text := public.new_code();
begin
  if not public.is_guru(c) then raise exception 'only a guru can do this'; end if;
  delete from public.class_invites where at < now() - interval '14 days';
  if (select count(*) from public.class_invites where class_id = c) >= 20 then raise exception 'too many open invitations'; end if;
  insert into public.class_invites (code, class_id) values (k, c); return k;
end $$;
-- a guru changes the part of a teacher or removes them; anyone may take themselves out. The last guru cannot step down while alone
create or replace function public.set_teacher(c uuid, who uuid, part text) returns void language plpgsql security definer set search_path = '' as $$
begin
  if not (public.is_guru(c) or (who = auth.uid() and part = 'out' and public.teaches(c))) then raise exception 'only a guru can do this'; end if;
  perform 1 from public.classes where id = c for update;
  if part in ('teacher', 'out') and not exists (select 1 from public.class_teachers where class_id = c and role = 'guru' and user_id <> who) then raise exception 'the class needs a guru'; end if;
  if part = 'out' then delete from public.class_teachers where class_id = c and user_id = who;
  elsif part in ('guru', 'teacher') then update public.class_teachers set role = part where class_id = c and user_id = who;
  else raise exception 'unknown'; end if;
end $$;
-- what a link is for; whoever holds the code may know, also before signing in
create or replace function public.look_join(k text) returns jsonb language sql stable security definer set search_path = '' as $$
  select jsonb_build_object('kind', 'student', 'class', c.name, 'logo', c.logo, 'name', s.name) from public.class_private p join public.class_students s on s.id = p.student_id join public.classes c on c.id = s.class_id where p.code = k and s.user_id is null and s.left_on is null
  union all
  select jsonb_build_object('kind', 'teacher', 'class', c.name, 'logo', c.logo) from public.class_invites i join public.classes c on c.id = i.class_id where i.code = k and i.at > now() - interval '14 days'
  limit 1 $$;
create or replace function public.join_class(k text) returns uuid language plpgsql security definer set search_path = '' as $$
declare c uuid; s uuid; n text;
begin
  select btrim(first_name || ' ' || last_name) into n from public.profiles where id = auth.uid();
  if n is null then raise exception 'sign in first'; end if;
  delete from public.class_invites where code = k and at > now() - interval '14 days' returning class_id into c;
  if c is not null then
    if exists (select 1 from public.class_students where class_id = c and user_id = auth.uid()) then raise exception 'you are a student here'; end if;
    insert into public.class_teachers (class_id, user_id, name) values (c, auth.uid(), n) on conflict do nothing; return c;
  end if;
  select p.student_id, p.class_id into s, c from public.class_private p join public.class_students x on x.id = p.student_id where p.code = k and x.user_id is null and x.left_on is null for update;
  if s is null then raise exception 'link used'; end if;
  if public.teaches(c) then raise exception 'you teach here'; end if;
  if exists (select 1 from public.class_students where class_id = c and user_id = auth.uid()) then raise exception 'already here'; end if;
  update public.class_students set user_id = auth.uid(), joined = now() where id = s;
  update public.class_private set code = null where student_id = s;
  return c;
end $$;
-- the family stops sharing, or a teacher disconnects a login; the place in the class stays and gets a new link
create or replace function public.unlink_student(s uuid) returns void language plpgsql security definer set search_path = '' as $$
begin
  if not (public.my_seat(s) or public.teaches((select class_id from public.class_students where id = s))) then raise exception 'not yours'; end if;
  update public.class_students set user_id = null where id = s;
end $$;
create or replace function public.post_done(p uuid, s uuid, yes boolean) returns void language plpgsql security definer set search_path = '' as $$
begin
  if not public.my_seat(s) or not exists (select 1 from public.class_posts x join public.class_students t on t.id = s and t.class_id = x.class_id where x.id = p and t.left_on is null and (x.student_id is null or x.student_id = s) and (x.batch = '' or x.batch = t.batch)) then raise exception 'not yours'; end if;
  if yes then insert into public.class_done (post_id, student_id) values (p, s) on conflict do nothing; else delete from public.class_done where post_id = p and student_id = s; end if;
end $$;
-- my classes, as teacher and as student, with what is new
create or replace function public.my_classes() returns jsonb language sql stable security definer set search_path = '' as $$
  select coalesce(jsonb_agg(x.j order by x.o, x.n), '[]') from (
    select 1 o, c.name n, jsonb_build_object('id', c.id, 'name', c.name, 'logo', c.logo, 'year_start', c.year_start, 'goal', c.goal, 'role', t.role, 'dance', c.dance, 'money', c.money,
      'batches', (select coalesce(jsonb_agg(jsonb_build_object('name', b.name, 'level', b.level, 'reach', b.reach, 'plan', b.plan) order by b.name), '[]') from public.class_batches b where b.class_id = c.id),
      'unread', (select count(*) from public.class_talk m where m.class_id = c.id and m.seen is null and m.ready and not m.teacher),
      'coach', (select count(*) from public.class_poses p where p.class_id = c.id),
      'shelf', (select count(*) from public.class_files f where f.class_id = c.id),
      'rachna', (select count(*) from public.class_rachna r where r.class_id = c.id),
      'check', (select count(*) from public.class_guides g where g.class_id = c.id),
      'live', (select jsonb_build_object('id', v.id, 'batch', v.batch) from public.class_live v where v.class_id = c.id and v.host = auth.uid() and v.ended is null and v.started > now() - interval '12 hours' order by v.started desc limit 1),
      'videos', (select count(*) from public.class_videos v where v.class_id = c.id and v.ready and v.kept and v.reviewed is null),
      'students', (select count(*) from public.class_students s where s.class_id = c.id and s.left_on is null)) j
    from public.class_teachers t join public.classes c on c.id = t.class_id where t.user_id = auth.uid()
    union all
    select 2, c.name, jsonb_build_object('id', c.id, 'name', c.name, 'logo', c.logo, 'year_start', c.year_start, 'goal', c.goal, 'role', 'student', 'seat', s.id, 'student', s.name, 'joined', s.joined, 'dance', c.dance, 'money', c.money,
      'batch', s.batch, 'level', coalesce(nullif(s.level, ''), b.level, ''), 'reach', coalesce(b.reach, 'guided'), 'plan', coalesce(b.plan, '[]'), 'meets', coalesce(b.meets, ''),
      'unread', (select count(*) from public.class_talk m where m.student_id = s.id and m.seen is null and m.ready and m.teacher),
      'coach', (select count(*) from public.class_poses p where p.class_id = c.id),
      'rachna', (select count(*) from public.class_rachna r where r.class_id = c.id and ('' = any (r.whom) or (s.batch <> '' and s.batch = any (r.whom)))),
      'shelf', (select count(distinct t.file_id) from public.class_file_for t join public.class_files f on f.id = t.file_id where t.class_id = c.id and f.ready and (t.batch = '' or t.batch = s.batch)),
      'check', (select count(*) from public.class_checks x where x.student_id = s.id and x.say <> '' and x.seen is null),
      'live', (select jsonb_build_object('id', v.id, 'by', v.by_name) from public.class_live v where v.class_id = c.id and v.ended is null and v.beat > now() - interval '1 minute' and (v.batch = '' or v.batch = s.batch) order by v.started desc limit 1),
      'videos', (select count(*) from public.class_videos v where v.student_id = s.id and v.reviewed is not null and v.seen is null),
      'owed', (select count(*) from public.class_fees f where f.student_id = s.id and f.paid is null and (f.due is null or f.due <= current_date + 7)),
      'lessons', (select coalesce(jsonb_agg(jsonb_build_object('day', q.day, 'starts', q.starts, 'plan', q.plan, 'links', q.links) order by q.day, q.starts), '[]') from (select * from public.class_days d where d.class_id = c.id and d.day between current_date - 1 and current_date + 30 and (d.batch = '' or d.batch = s.batch) and (d.starts <> '' or d.plan <> '') order by d.day, d.starts limit 4) q),
      'todo', (select count(*) from public.class_posts p where p.class_id = c.id and (p.student_id is null or p.student_id = s.id) and (p.batch = '' or p.batch = s.batch) and not exists (select 1 from public.class_done d where d.post_id = p.id and d.student_id = s.id)))
    from public.class_students s join public.classes c on c.id = s.class_id left join public.class_batches b on b.class_id = c.id and b.name = s.batch where s.user_id = auth.uid() and s.left_on is null) x $$;

-- a number out of an entry; an entry is written by the student's browser, so nothing in it is taken for granted
create or replace function public.num(d jsonb, k text, most numeric) returns numeric language sql immutable set search_path = '' as
  $$ select case when jsonb_typeof(d->k) = 'number' then least(greatest((d->>k)::numeric, 0), most) end $$;
-- the figures of the overview and the report cards, from f to t (ms), days counted in the time zone z; one student, or all of the class
create or replace function public.class_figures(c uuid, f bigint, t bigint, z text, only_one uuid default null) returns jsonb language plpgsql stable security definer set search_path = '' as $$
begin
  if not (public.teaches(c) or (only_one is not null and public.my_seat(only_one))) then raise exception 'not your class'; end if;
  return (with st as (select id, user_id, extract(epoch from joined) * 1000 as j from public.class_students where class_id = c and left_on is null and user_id is not null and (only_one is null or id = only_one)),
    e as materialized (select st.id s, x.t, x.k, x.d, left(coalesce(x.d->>'key', ''), 120) key, left(coalesce(x.d->>'name', ''), 160) name, left(coalesce(x.d->>'taal', ''), 40) taal, public.num(x.d, 's', 14400) secs, public.num(x.d, 'score', 100) score, public.num(x.d, 'right', 1000) hit, public.num(x.d, 'of', 1000) outof
      from st join public.entries x on x.user_id = st.user_id and x.t >= greatest(f, st.j) and x.t < class_figures.t)
    select coalesce(jsonb_object_agg(st.id, jsonb_build_object(
      'last', (select max(x.t) from public.entries x where x.user_id = st.user_id and x.t >= st.j),
      'days', (select count(distinct (to_timestamp(e.t / 1000.0) at time zone z)::date) from e where e.s = st.id),
      'secs', (select coalesce(sum(secs), 0) from e where e.s = st.id and k in ('play', 'recite')),
      'said', (select count(*) from e where e.s = st.id and k = 'recite'),
      'score', (select round(avg(score)) from e where e.s = st.id and k = 'recite'),
      'read', (select count(distinct key) from e where e.s = st.id and k = 'read'),
      'hit', (select sum(hit) from e where e.s = st.id and k = 'quiz' and key not like 'syllabus--%'), 'outof', (select sum(outof) from e where e.s = st.id and k = 'quiz' and key not like 'syllabus--%'),
      'xhit', (select sum(hit) from e where e.s = st.id and k = 'quiz' and key like 'syllabus--%'), 'xof', (select sum(outof) from e where e.s = st.id and k = 'quiz' and key like 'syllabus--%'),
      'taals', (select coalesce(jsonb_agg(jsonb_build_object('taal', taal, 'secs', q.secs, 'said', q.said, 'score', q.score) order by q.secs desc), '[]') from (select taal, coalesce(sum(secs), 0) secs, count(*) filter (where k = 'recite') said, round(avg(score) filter (where k = 'recite')) score from e where e.s = st.id and k in ('play', 'recite') and taal <> '' group by taal order by 2 desc limit 30) q),
      'quizzes', (select coalesce(jsonb_agg(jsonb_build_object('key', key, 'name', q.name, 'n', q.n, 'hit', q.hit, 'of', q.outof)), '[]') from (select key, (array_agg(name order by e.t desc))[1] name, count(*) n, sum(hit) hit, sum(outof) outof from e where e.s = st.id and k = 'quiz' group by key order by max(e.t) desc limit 60) q),
      'weak', (select coalesce(jsonb_agg(jsonb_build_object('b', b, 'n', n)), '[]') from (select left(b, 30) b, count(*) n from e, jsonb_array_elements_text(case when jsonb_typeof(e.d->'weak') = 'array' then e.d->'weak' else '[]' end) b where e.s = st.id and k = 'recite' group by 1 order by 2 desc limit 6) q)
    )), '{}') from st);
end $$;
-- for the student's own page: the entries, newest first, the chapters read and the syllabus lines ticked, all since joining
create or replace function public.student_log(s uuid, f bigint) returns jsonb language plpgsql stable security definer set search_path = '' as $$
declare who uuid; j numeric;
begin
  if not public.teaches((select class_id from public.class_students where id = s)) then raise exception 'not your class'; end if;
  select user_id, extract(epoch from joined) * 1000 into who, j from public.class_students where id = s and left_on is null;
  return jsonb_build_object(
    'log', (select coalesce(jsonb_agg(jsonb_build_object('t', q.t, 'k', q.k, 'd', q.d) order by q.t desc), '[]') from (select t, k, d from public.entries where user_id = who and t >= greatest(f, j) order by t desc limit 1000) q),
    'read', (select coalesce(jsonb_agg(distinct left(d->>'key', 120)), '[]') from public.entries where user_id = who and t >= j and k = 'read' and jsonb_typeof(d->'key') = 'string'),
    'tick', (select coalesce(jsonb_object_agg(e.key, e.value), '{}') from public.library l, jsonb_each(case when jsonb_typeof(l.d->'tick') = 'object' then l.d->'tick' else '{}' end) e where l.user_id = who and jsonb_typeof(e.value) = 'number' and abs((e.value #>> '{}')::numeric) >= j));
end $$;

do $$ declare f text; begin
  for f in select p.oid::regprocedure::text from pg_proc p join pg_namespace n on n.oid = p.pronamespace where n.nspname = 'public' and p.proname in ('good_points','guide_new','check_save','check_say','check_seen','teaches','is_guru','attends','my_seat','for_me','new_code','seat_change','seat_new','teacher_gone','signed_by','make_class','delete_class','invite_teacher','set_teacher','look_join','join_class','unlink_student','post_done','talk_by','talk_seen','here_today','name_batch','my_classes','num','my_video','may_film','video_new','video_note_by','video_ready','video_answer','video_seen','video_gone','pose_new','sees_file','sees_rachna','sees_sound','sound_new','sound_ready','rachna_new','may_file','store_used','file_new','file_ready','voice_ready','voice_drop','file_share','live_seat','live_host','live_member','live_start','live_end','live_room','live_answer','live_out','live_knock','live_look','live_leave','class_figures','student_log') loop
    execute 'revoke all on function ' || f || ' from public, anon, authenticated';
    if f !~ '(new_code|seat_change|seat_new|teacher_gone|signed_by|talk_by|num|video_new|video_note_by|pose_new|file_new|sound_new|rachna_new|store_used|guide_new)\(' then execute 'grant execute on function ' || f || ' to authenticated'; end if;
  end loop;
end $$;
grant execute on function public.look_join(text) to anon;
