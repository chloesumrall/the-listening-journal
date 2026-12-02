-- The Listening Journal — song ranker sessions
-- Run once in Supabase: SQL Editor -> New query -> paste -> Run. Safe to re-run.
--
-- Stores one in-progress or finished ranking per user per pool
-- (pool_key is e.g. "taylor:all" for the whole-catalog sort, or "taylor:lover"
-- for a single album). The whole merge-sort state lives in `state` as JSON, so
-- a ranking resumes exactly where it left off after any refresh or device switch.

create table if not exists public.rank_sessions (
  user_id    uuid not null references public.profiles(id) on delete cascade,
  pool_key   text not null,
  state      jsonb not null,
  updated_at timestamptz not null default now(),
  primary key (user_id, pool_key)
);
alter table public.rank_sessions enable row level security;

drop policy if exists "own rank sessions" on public.rank_sessions;
create policy "own rank sessions"
  on public.rank_sessions for all to authenticated
  using (auth.uid() = user_id) with check (auth.uid() = user_id);
