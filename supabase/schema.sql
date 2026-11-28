-- The City of Talents: database schema for Supabase (Postgres).
-- Run this once in the Supabase SQL editor (Dashboard > SQL Editor > New query).
-- Course content (titles, lessons, quizzes) lives in src/data/courses.ts, and
-- learner records reference a course by its slug. The `courses` and `lessons`
-- tables below are optional mirrors for when you later want to manage content
-- from the database instead of the code file.

create extension if not exists "pgcrypto";

-- Profiles -------------------------------------------------------------
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text,
  bio text default '',
  phone text default '',
  location text default '',
  created_at timestamptz not null default now()
);

-- Courses and lessons (public catalogue) --------------------------------
create table if not exists public.courses (
  slug text primary key,
  title text not null,
  description text,
  category text,
  level text,
  image_url text,
  published boolean not null default true,
  created_at timestamptz not null default now()
);

create table if not exists public.lessons (
  id text not null,
  course_slug text not null references public.courses(slug) on delete cascade,
  title text not null,
  position int not null default 0,
  video_url text,
  body text,
  minutes int default 0,
  primary key (course_slug, id)
);

-- Learner records ----------------------------------------------------------
create table if not exists public.enrollments (
  user_id uuid not null references auth.users(id) on delete cascade,
  course_slug text not null,
  enrolled_at timestamptz not null default now(),
  primary key (user_id, course_slug)
);

create table if not exists public.progress (
  user_id uuid not null references auth.users(id) on delete cascade,
  course_slug text not null,
  lesson_id text not null,
  completed_at timestamptz not null default now(),
  primary key (user_id, course_slug, lesson_id)
);

create table if not exists public.quiz_attempts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  course_slug text not null,
  score int not null,
  total int not null,
  percent int not null,
  passed boolean not null,
  created_at timestamptz not null default now()
);

create table if not exists public.assignment_submissions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  course_slug text not null,
  body text not null,
  created_at timestamptz not null default now(),
  unique (user_id, course_slug)
);

create table if not exists public.certificates (
  user_id uuid not null references auth.users(id) on delete cascade,
  course_slug text not null,
  issued_at timestamptz not null default now(),
  primary key (user_id, course_slug)
);

-- Row level security ---------------------------------------------------------
alter table public.profiles enable row level security;
alter table public.courses enable row level security;
alter table public.lessons enable row level security;
alter table public.enrollments enable row level security;
alter table public.progress enable row level security;
alter table public.quiz_attempts enable row level security;
alter table public.assignment_submissions enable row level security;
alter table public.certificates enable row level security;

-- profiles: each person reads and edits only their own row
create policy "profiles select own" on public.profiles for select using (auth.uid() = id);
create policy "profiles insert own" on public.profiles for insert with check (auth.uid() = id);
create policy "profiles update own" on public.profiles for update using (auth.uid() = id) with check (auth.uid() = id);

-- catalogue: anyone can read published courses and their lessons; only the service role writes
create policy "courses read published" on public.courses for select using (published);
create policy "lessons read" on public.lessons for select using (
  exists (select 1 from public.courses c where c.slug = course_slug and c.published)
);

-- learner records: each person reads and writes only their own rows
create policy "enrollments own all" on public.enrollments for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "progress own all" on public.progress for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "attempts own select" on public.quiz_attempts for select using (auth.uid() = user_id);
create policy "attempts own insert" on public.quiz_attempts for insert with check (auth.uid() = user_id);
create policy "submissions own all" on public.assignment_submissions for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "certificates own select" on public.certificates for select using (auth.uid() = user_id);
create policy "certificates own insert" on public.certificates for insert with check (auth.uid() = user_id);

-- Create a profile automatically when someone signs up --------------------------
create or replace function public.handle_new_user() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, full_name)
  values (new.id, coalesce(new.raw_user_meta_data->>'full_name', split_part(new.email, '@', 1)))
  on conflict (id) do nothing;
  return new;
end; $$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users
  for each row execute function public.handle_new_user();
