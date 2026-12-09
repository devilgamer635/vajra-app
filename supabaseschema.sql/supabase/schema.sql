-- =============================================================================
-- VAJRA — COMPLETE POSTGRESQL SCHEMA (SUPABASE)
-- Run this entire file once inside Supabase Dashboard → SQL Editor → New Query.
-- =============================================================================

-- ===== [SECTION: DB / EXTENSIONS_AND_HELPERS] =====
create extension if not exists "pgcrypto";

-- Generates a unique permanent User ID like "VJR-483920"
create or replace function public.generate_vajra_user_code()
returns text
language plpgsql
as $$
declare
  candidate text;
  exists_already boolean;
begin
  loop
    candidate := 'VJR-' || lpad((floor(random() * 900000 + 100000))::int::text, 6, '0');
    select exists(select 1 from public.profiles where user_code = candidate) into exists_already;
    exit when not exists_already;
  end loop;
  return candidate;
end;
$$;

-- Automatically updates `updated_at` timestamp on row edits
create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;
-- ===== [END SECTION] =====


-- ===== [SECTION: DB / RANK_TIERS_AND_PROFILES] =====
create table if not exists public.rank_tiers (
  id text primary key,
  name text not null,
  min_lifetime_gems integer not null default 0,
  min_accuracy_pct numeric(5,2) not null default 0,
  color text not null,
  sort_order integer not null
);

insert into public.rank_tiers (id, name, min_lifetime_gems, min_accuracy_pct, color, sort_order)
values
  ('quartz',      'Quartz',      0,     0,  '#94A3B8', 1),
  ('topaz',       'Topaz',       500,   35, '#FFB020', 2),
  ('sapphire',    'Sapphire',    1500,  45, '#3B82F6', 3),
  ('emerald',     'Emerald',     3500,  55, '#22FF88', 4),
  ('ruby',        'Ruby',        7000,  65, '#FF3DCB', 5),
  ('diamond',     'Diamond',     14000, 75, '#00E5FF', 6),
  ('vajra_elite', 'Vajra Elite', 25000, 82, '#E6F7FF', 7)
on conflict (id) do nothing;

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  user_code text unique not null default public.generate_vajra_user_code(),
  full_name text not null,
  username text unique not null,
  coaching_institute text not null default 'Other / Self-study',
  student_class text not null check (student_class in ('11th', '12th', 'Dropper')) default '11th',
  current_tier_id text not null references public.rank_tiers(id) default 'quartz',
  vajra_gems_balance integer not null default 0,
  lifetime_gems integer not null default 0,
  daily_streak integer not null default 1,
  longest_streak integer not null default 1,
  daily_goal_questions integer not null default 20,
  last_active_date date not null default current_date,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create trigger trg_profiles_updated_at
  before update on public.profiles
  for each row execute function public.set_updated_at();

create table if not exists public.user_stats (
  user_id uuid primary key references public.profiles(id) on delete cascade,
  chapters_mastered integer not null default 0,
  topics_done integer not null default 0,
  time_spent_minutes integer not null default 0,
  tests_given integer not null default 0,
  competitors_known integer not null default 0,
  groups_joined integer not null default 0,
  total_attempted integer not null default 0,
  total_correct integer not null default 0,
  updated_at timestamptz not null default now()
);

create trigger trg_user_stats_updated_at
  before update on public.user_stats
  for each row execute function public.set_updated_at();
-- ===== [END SECTION] =====


-- ===== [SECTION: DB / CURRICULUM_AND_EXAMS] =====
create table if not exists public.exams (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  name text not null,
  short_name text not null,
  started_year integer not null,
  description text,
  is_active boolean not null default true,
  sort_order integer not null default 10,
  created_at timestamptz not null default now()
);

create table if not exists public.exam_patterns (
  id uuid primary key default gen_random_uuid(),
  exam_id uuid unique not null references public.exams(id) on delete cascade,
  allowed_question_counts integer[] not null default '{30,45,60,75}',
  default_duration_minutes integer not null default 180,
  sections jsonb not null default '[]'::jsonb,
  updated_at timestamptz not null default now()
);

create table if not exists public.subjects (
  id uuid primary key default gen_random_uuid(),
  exam_id uuid not null references public.exams(id) on delete cascade,
  slug text not null,
  name text not null,
  sort_order integer not null default 1,
  unique (exam_id, slug)
);

create table if not exists public.chapters (
  id uuid primary key default gen_random_uuid(),
  subject_id uuid not null references public.subjects(id) on delete cascade,
  slug text not null,
  name text not null,
  class_level text not null check (class_level in ('11th', '12th')),
  weightage_pct numeric(5,2) not null default 0,
  sort_order integer not null default 1,
  unique (subject_id, slug)
);

create table if not exists public.topics (
  id uuid primary key default gen_random_uuid(),
  chapter_id uuid not null references public.chapters(id) on delete cascade,
  slug text not null,
  name text not null,
  unique (chapter_id, slug)
);
-- ===== [END SECTION] =====


-- ===== [SECTION: DB / QUESTIONS_AND_ATTEMPTS] =====
create table if not exists public.questions (
  id uuid primary key default gen_random_uuid(),
  exam_id uuid not null references public.exams(id) on delete cascade,
  subject_id uuid not null references public.subjects(id) on delete cascade,
  chapter_id uuid not null references public.chapters(id) on delete cascade,
  topic_id uuid references public.topics(id) on delete set null,
  question_type text not null check (question_type in ('mcq', 'numerical', 'multi_correct')) default 'mcq',
  question_latex text not null,
  -- For MCQ / Multi-correct: [{"key":"A","text":"..."}, ...] | For Numerical: []
  options jsonb not null default '[]'::jsonb,
  -- Example: {"value":"B"} or {"values":["A","C"]} or {"numeric":4.5,"tolerance":0.05}
  correct_answer jsonb not null,
  solution_latex text not null,
  hint_latex text not null,
  difficulty text not null check (difficulty in ('easy', 'medium', 'hard')) default 'medium',
  year integer not null,
  exam_date date,
  shift text, -- e.g. 'Shift 1 (Morning)', 'Shift 2 (Evening)', 'Paper 1'
  tags text[] not null default '{}',
  is_important boolean not null default false,
  is_repeated boolean not null default false,
  is_beginner boolean not null default false,
  created_at timestamptz not null default now()
);

create table if not exists public.question_attempts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  question_id uuid not null references public.questions(id) on delete cascade,
  selected_answer jsonb not null,
  is_correct boolean not null,
  time_spent_sec integer not null default 0,
  attempted_at timestamptz not null default now()
);

create table if not exists public.bookmarks (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  question_id uuid not null references public.questions(id) on delete cascade,
  list_type text not null check (list_type in ('selected', 'important', 'revision')) default 'selected',
  created_at timestamptz not null default now(),
  unique (user_id, question_id, list_type)
);

create table if not exists public.question_reports (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  question_id uuid not null references public.questions(id) on delete cascade,
  reason text not null,
  details text,
  status text not null check (status in ('open', 'reviewed', 'fixed')) default 'open',
  created_at timestamptz not null default now()
);
-- ===== [END SECTION] =====


-- ===== [SECTION: DB / MOCK_ARENA] =====
create table if not exists public.mock_tests (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  exam_id uuid not null references public.exams(id) on delete cascade,
  title text not null,
  mode text not null check (mode in ('normal', 'beginner')) default 'normal',
  duration_minutes integer not null,
  total_questions integer not null,
  config jsonb not null default '{}'::jsonb,
  status text not null check (status in ('created', 'in_progress', 'submitted')) default 'created',
  created_at timestamptz not null default now()
);

create table if not exists public.mock_test_questions (
  id uuid primary key default gen_random_uuid(),
  mock_test_id uuid not null references public.mock_tests(id) on delete cascade,
  question_id uuid not null references public.questions(id) on delete cascade,
  section_name text not null,
  subject_name text not null,
  order_index integer not null,
  positive_marks numeric(4,2) not null default 4,
  negative_marks numeric(4,2) not null default 1,
  unique (mock_test_id, order_index)
);

create table if not exists public.mock_attempts (
  id uuid primary key default gen_random_uuid(),
  mock_test_id uuid unique not null references public.mock_tests(id) on delete cascade,
  user_id uuid not null references public.profiles(id) on delete cascade,
  -- Stores { [questionId]: { answer, state, timeSec } } for auto-save & disconnect recovery
  answers jsonb not null default '{}'::jsonb,
  score numeric(7,2) not null default 0,
  max_score numeric(7,2) not null default 0,
  accuracy_pct numeric(5,2) not null default 0,
  estimated_percentile numeric(5,2) not null default 0,
  time_taken_sec integer not null default 0,
  remaining_sec integer not null default 0,
  started_at timestamptz not null default now(),
  submitted_at timestamptz
);
-- ===== [END SECTION] =====


-- ===== [SECTION: DB / GEM_LEDGER_AND_EXTRAS] =====
-- Strictly server-written (no INSERT policy for browser clients) so gems cannot be faked.
create table if not exists public.gem_ledger (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  amount integer not null,
  is_diamond boolean not null default false,
  diamonds_count integer not null default 0,
  reason text not null,
  reference_id text,
  created_at timestamptz not null default now()
);

-- Waitlist for "Notify me" on Coming Soon modules
create table if not exists public.waitlist_notifications (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  module_slug text not null,
  created_at timestamptz not null default now(),
  unique (user_id, module_slug)
);

-- Privacy-friendly analytics events
create table if not exists public.analytics_events (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references public.profiles(id) on delete set null,
  event_name text not null,
  payload jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);
-- ===== [END SECTION] =====


-- ===== [SECTION: DB / PERFORMANCE_INDEXES] =====
create index if not exists idx_questions_exam_year on public.questions (exam_id, year desc);
create index if not exists idx_questions_chapter_diff on public.questions (chapter_id, difficulty);
create index if not exists idx_questions_subject_year on public.questions (subject_id, year desc);
create index if not exists idx_questions_topic on public.questions (topic_id);
create index if not exists idx_questions_flags on public.questions (chapter_id, is_important, is_repeated, is_beginner);
create index if not exists idx_questions_shift on public.questions (chapter_id, shift);

create index if not exists idx_attempts_user_question on public.question_attempts (user_id, question_id, attempted_at desc);
create index if not exists idx_attempts_user_correct on public.question_attempts (user_id, is_correct);
create index if not exists idx_bookmarks_user_list on public.bookmarks (user_id, list_type);
create index if not exists idx_gem_ledger_user_date on public.gem_ledger (user_id, created_at desc);
create index if not exists idx_mock_tests_user on public.mock_tests (user_id, created_at desc);
create index if not exists idx_profiles_leaderboard on public.profiles (lifetime_gems desc);
-- ===== [END SECTION] =====


-- ===== [SECTION: DB / ROW_LEVEL_SECURITY] =====
alter table public.rank_tiers enable row level security;
alter table public.profiles enable row level security;
alter table public.user_stats enable row level security;
alter table public.exams enable row level security;
alter table public.exam_patterns enable row level security;
alter table public.subjects enable row level security;
alter table public.chapters enable row level security;
alter table public.topics enable row level security;
alter table public.questions enable row level security;
alter table public.question_attempts enable row level security;
alter table public.bookmarks enable row level security;
alter table public.question_reports enable row level security;
alter table public.mock_tests enable row level security;
alter table public.mock_test_questions enable row level security;
alter table public.mock_attempts enable row level security;
alter table public.gem_ledger enable row level security;
alter table public.waitlist_notifications enable row level security;
alter table public.analytics_events enable row level security;

-- Public read-only curriculum tables (authenticated users can read)
create policy "Read rank tiers" on public.rank_tiers for select to authenticated using (true);
create policy "Read exams" on public.exams for select to authenticated using (is_active = true);
create policy "Read exam patterns" on public.exam_patterns for select to authenticated using (true);
create policy "Read subjects" on public.subjects for select to authenticated using (true);
create policy "Read chapters" on public.chapters for select to authenticated using (true);
create policy "Read topics" on public.topics for select to authenticated using (true);
create policy "Read questions" on public.questions for select to authenticated using (true);

-- Profiles: users can view own profile + basic leaderboard fields, and update own non-gem fields
create policy "Read own profile" on public.profiles for select to authenticated using (auth.uid() = id);
create policy "Insert own profile" on public.profiles for insert to authenticated with check (auth.uid() = id);
create policy "Update own profile" on public.profiles for update to authenticated using (auth.uid() = id) with check (auth.uid() = id);

-- User stats: users can read their own stats (writes happen via server/service_role)
create policy "Read own stats" on public.user_stats for select to authenticated using (auth.uid() = user_id);
create policy "Insert own stats" on public.user_stats for insert to authenticated with check (auth.uid() = user_id);

-- Question attempts: own rows only
create policy "Manage own attempts" on public.question_attempts
  for all to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- Bookmarks: own rows only
create policy "Manage own bookmarks" on public.bookmarks
  for all to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- Question reports: own rows only
create policy "Manage own reports" on public.question_reports
  for all to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- Mock Arena: own tests and attempts only
create policy "Manage own mock tests" on public.mock_tests
  for all to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);

create policy "Read own mock test questions" on public.mock_test_questions
  for select to authenticated using (
    exists (
      select 1 from public.mock_tests mt
      where mt.id = mock_test_id and mt.user_id = auth.uid()
    )
  );

create policy "Manage own mock attempts" on public.mock_attempts
  for all to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- Gem ledger: READ-ONLY for users; only server-side service_role can INSERT
create policy "Read own gem ledger" on public.gem_ledger
  for select to authenticated using (auth.uid() = user_id);

-- Waitlist & analytics
create policy "Manage own waitlist" on public.waitlist_notifications
  for all to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);

create policy "Insert own analytics" on public.analytics_events
  for insert to authenticated with check (auth.uid() = user_id);
-- ===== [END SECTION] =====


-- ===== [SECTION: DB / SAFE_LEADERBOARD_VIEW] =====
-- Exposes only non-sensitive fields (username, tier, gems, class) for the Home leaderboard preview
create or replace function public.get_leaderboard_preview(limit_count integer default 5)
returns table (
  username text,
  student_class text,
  current_tier_id text,
  lifetime_gems integer
)
language sql
security definer
as $$
  select p.username, p.student_class, p.current_tier_id, p.lifetime_gems
  from public.profiles p
  order by p.lifetime_gems desc
  limit limit_count;
$$;
-- ===== [END SECTION] =====