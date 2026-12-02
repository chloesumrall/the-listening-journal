-- The Listening Journal — collection tracker (vinyl / CD variants)
-- Run once in Supabase: SQL Editor -> New query -> paste -> Run. Safe to re-run.
--
-- One row per user per artist. `data` (JSON) holds which variants are owned or
-- wishlisted, whether each owned copy is signed, and any custom variants the
-- user added, e.g.:
--   { "items": { "midnights-v-jade": { "status": "owned", "signed": true } },
--     "custom": [ { "id": "custom-abc", "album": "lover", "format": "vinyl",
--                   "name": "My rare pressing", "colors": ["#f4a6c0"] } ] }

create table if not exists public.collections (
  user_id    uuid not null references public.profiles(id) on delete cascade,
  artist_id  text not null,
  data       jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now(),
  primary key (user_id, artist_id)
);
alter table public.collections enable row level security;

drop policy if exists "own collections" on public.collections;
create policy "own collections"
  on public.collections for all to authenticated
  using (auth.uid() = user_id) with check (auth.uid() = user_id);
