-- 1. Ensure mock_sessions permissions work cleanly
grant all on table public.mock_sessions to authenticated, service_role;

-- 2. Shared Tough Questions Network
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

-- 3. Real Friend Requests (Send -> Accept / Decline)
create table if not exists public.vajra_friend_requests (
  id uuid primary key default gen_random_uuid(),
  sender_vajra_id text not null,
  sender_name text not null,
  receiver_vajra_id text not null,
  receiver_name text not null default '',
  status text not null default 'pending' check (status in ('pending', 'accepted', 'declined')),
  created_at timestamptz not null default now()
);
create index if not exists idx_vajra_fr_receiver on public.vajra_friend_requests (receiver_vajra_id);
create index if not exists idx_vajra_fr_sender on public.vajra_friend_requests (sender_vajra_id);

-- 4. Real-Time Study Groups
create table if not exists public.vajra_groups (
  id text primary key,
  name text not null,
  created_by_vajra_id text not null,
  members jsonb not null default '[]'::jsonb,
  created_at timestamptz not null default now()
);

-- 5. Real-Time Direct & Group Messages
create table if not exists public.vajra_chat_messages (
  id text primary key,
  channel_id text not null,
  sender_vajra_id text not null,
  sender_name text not null,
  text text not null default '',
  image_data_url text,
  created_at timestamptz not null default now()
);
create index if not exists idx_vajra_chat_channel on public.vajra_chat_messages (channel_id, created_at asc);