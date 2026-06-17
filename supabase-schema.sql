create table if not exists public.students (
  student_id text primary key,
  name text not null,
  form_name text,
  phone text,
  total_xp integer not null default 0,
  games integer not null default 0,
  best_score integer not null default 0,
  pet_profile jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

create table if not exists public.sessions (
  session_id text primary key,
  student_id text not null references public.students(student_id) on delete cascade,
  name text not null,
  form_name text,
  phone text,
  chapter_id text,
  chapter_title text,
  game_mode text,
  score integer not null default 0,
  total integer not null default 0,
  accuracy integer not null default 0,
  xp integer not null default 0,
  coins integer not null default 0,
  best_streak integer not null default 0,
  answers jsonb not null default '[]'::jsonb,
  completed_at timestamptz not null default now()
);

create index if not exists students_total_xp_idx on public.students (total_xp desc);
create index if not exists sessions_completed_at_idx on public.sessions (completed_at desc);
create index if not exists sessions_student_id_idx on public.sessions (student_id);

alter table public.students enable row level security;
alter table public.sessions enable row level security;

drop policy if exists "students_public_insert" on public.students;
drop policy if exists "students_public_update" on public.students;
drop policy if exists "students_public_select" on public.students;
drop policy if exists "sessions_public_insert" on public.sessions;
drop policy if exists "sessions_public_select" on public.sessions;

create policy "students_public_insert"
on public.students for insert
to anon
with check (true);

create policy "students_public_update"
on public.students for update
to anon
using (true)
with check (true);

create policy "students_public_select"
on public.students for select
to anon
using (true);

create policy "sessions_public_insert"
on public.sessions for insert
to anon
with check (true);

create policy "sessions_public_select"
on public.sessions for select
to anon
using (true);
