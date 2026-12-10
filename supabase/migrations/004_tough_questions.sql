-- Shared Tough Questions Network table
create table if not exists public.tough_questions (
  id uuid primary key default gen_random_uuid(),
  author_name text not null,
  author_vajra_id text not null,
  subject text not null check (subject in ('Physics', 'Chemistry', 'Mathematics')),
  chapter text not null,
  title text not null,
  question_body text not null,
  initial_thought text not null default '',
  thoughts jsonb not null default '[]'::jsonb,
  upvotes integer not null default 0,
  created_at timestamptz not null default now()
);

create index if not exists idx_tough_questions_created_at on public.tough_questions (created_at desc);
