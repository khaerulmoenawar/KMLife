-- =============================================================================
-- ItsLife — Supabase Production Schema (PostgreSQL 15+)
-- Includes:
--   1. choice_telemetry & ending_telemetry (atomic RPC counters, tamper-proof)
--   2. player_profiles (Supabase Anonymous Auth cross-device sync)
--   3. ghost_echoes (rate-limited 1-line reflections at pivotal story nodes)
--
-- Security design:
--   - RLS enabled on every public table
--   - Uses TO anon / TO authenticated clauses (no deprecated auth.role())
--   - Wraps auth.uid() in (select auth.uid()) for optimal RLS query plans
--   - UPDATE policies enforce both USING and WITH CHECK
--   - Telemetry counters mutate exclusively via tightly scoped RPCs
-- =============================================================================

-- -----------------------------------------------------------------------------
-- 1. Choice Telemetry
-- -----------------------------------------------------------------------------
create table if not exists public.choice_telemetry (
  scenario_id text not null check (char_length(scenario_id) between 1 and 64),
  node_id text not null check (char_length(node_id) between 1 and 64),
  choice_id text not null check (char_length(choice_id) between 1 and 64),
  vote_count bigint not null default 0 check (vote_count >= 0),
  updated_at timestamptz not null default now(),
  primary key (scenario_id, node_id, choice_id)
);

-- Note: primary key (scenario_id, node_id, choice_id) already indexes (scenario_id, node_id) lookups.

alter table public.choice_telemetry enable row level security;

revoke all on table public.choice_telemetry from public, anon, authenticated;
grant select on table public.choice_telemetry to anon, authenticated;

drop policy if exists "choice_telemetry_public_read" on public.choice_telemetry;
create policy "choice_telemetry_public_read"
  on public.choice_telemetry
  for select
  to anon, authenticated
  using (true);

-- Atomic increment + return updated counts for the node
create or replace function public.record_choice_vote(
  p_scenario_id text,
  p_node_id text,
  p_choice_id text
)
returns table (choice_id text, vote_count bigint)
language plpgsql
security definer
set search_path = ''
as $$
#variable_conflict use_column
begin
  if char_length(p_scenario_id) not between 1 and 64
     or char_length(p_node_id) not between 1 and 64
     or char_length(p_choice_id) not between 1 and 64 then
    raise exception 'Invalid telemetry identifier length';
  end if;

  insert into public.choice_telemetry (scenario_id, node_id, choice_id, vote_count, updated_at)
  values (p_scenario_id, p_node_id, p_choice_id, 1, now())
  on conflict on constraint choice_telemetry_pkey
  do update set
    vote_count = public.choice_telemetry.vote_count + 1,
    updated_at = now();

  return query
  select ct.choice_id, ct.vote_count
  from public.choice_telemetry ct
  where ct.scenario_id = p_scenario_id
    and ct.node_id = p_node_id;
end;
$$;

revoke execute on function public.record_choice_vote(text, text, text) from public;
grant execute on function public.record_choice_vote(text, text, text) to anon, authenticated;

-- -----------------------------------------------------------------------------
-- 2. Ending Telemetry
-- -----------------------------------------------------------------------------
create table if not exists public.ending_telemetry (
  scenario_id text not null check (char_length(scenario_id) between 1 and 64),
  ending_id text not null check (char_length(ending_id) between 1 and 64),
  unlock_count bigint not null default 0 check (unlock_count >= 0),
  updated_at timestamptz not null default now(),
  primary key (scenario_id, ending_id)
);

-- Note: primary key (scenario_id, ending_id) already indexes scenario_id lookups.

alter table public.ending_telemetry enable row level security;

revoke all on table public.ending_telemetry from public, anon, authenticated;
grant select on table public.ending_telemetry to anon, authenticated;

drop policy if exists "ending_telemetry_public_read" on public.ending_telemetry;
create policy "ending_telemetry_public_read"
  on public.ending_telemetry
  for select
  to anon, authenticated
  using (true);

create or replace function public.record_ending_unlock(
  p_scenario_id text,
  p_ending_id text
)
returns table (ending_id text, unlock_count bigint)
language plpgsql
security definer
set search_path = ''
as $$
#variable_conflict use_column
begin
  if char_length(p_scenario_id) not between 1 and 64
     or char_length(p_ending_id) not between 1 and 64 then
    raise exception 'Invalid ending telemetry identifier';
  end if;

  insert into public.ending_telemetry (scenario_id, ending_id, unlock_count, updated_at)
  values (p_scenario_id, p_ending_id, 1, now())
  on conflict on constraint ending_telemetry_pkey
  do update set
    unlock_count = public.ending_telemetry.unlock_count + 1,
    updated_at = now();

  return query
  select et.ending_id, et.unlock_count
  from public.ending_telemetry et
  where et.scenario_id = p_scenario_id;
end;
$$;

revoke execute on function public.record_ending_unlock(text, text) from public;
grant execute on function public.record_ending_unlock(text, text) to anon, authenticated;

-- -----------------------------------------------------------------------------
-- 3. Player Profiles (Frictionless Anonymous Auth Cloud Sync)
-- -----------------------------------------------------------------------------
create table if not exists public.player_profiles (
  user_id uuid primary key references auth.users(id) on delete cascade,
  display_name text not null default 'Pengelana' check (char_length(display_name) between 1 and 32),
  unlocked_endings jsonb not null default '{}'::jsonb,
  discovered_nodes jsonb not null default '{}'::jsonb,
  discovered_keepsakes text[] not null default '{}'::text[],
  daily_completed_dates text[] not null default '{}'::text[],
  total_runs integer not null default 0 check (total_runs >= 0),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.player_profiles enable row level security;

revoke all on table public.player_profiles from public, anon, authenticated;
grant select, insert, update on table public.player_profiles to authenticated;

drop policy if exists "player_profiles_select_own" on public.player_profiles;
create policy "player_profiles_select_own"
  on public.player_profiles
  for select
  to authenticated
  using ((select auth.uid()) = user_id);

drop policy if exists "player_profiles_insert_own" on public.player_profiles;
create policy "player_profiles_insert_own"
  on public.player_profiles
  for insert
  to authenticated
  with check ((select auth.uid()) = user_id);

drop policy if exists "player_profiles_update_own" on public.player_profiles;
create policy "player_profiles_update_own"
  on public.player_profiles
  for update
  to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

-- -----------------------------------------------------------------------------
-- 4. Ghost Echoes (Rate-limited 1-line reflections at pivotal story nodes)
-- -----------------------------------------------------------------------------
create table if not exists public.ghost_echoes (
  id bigint generated always as identity primary key,
  user_id uuid not null references auth.users(id) on delete cascade,
  scenario_id text not null check (char_length(scenario_id) between 1 and 64),
  node_id text not null check (char_length(node_id) between 1 and 64),
  message text not null check (char_length(message) between 4 and 140),
  author_tag text not null default 'Pejalan' check (char_length(author_tag) between 1 and 24),
  lang text not null default 'id' check (lang in ('id', 'en')),
  created_at timestamptz not null default now()
);

create index if not exists ghost_echoes_node_recent_idx
  on public.ghost_echoes (scenario_id, node_id, created_at desc);

create index if not exists ghost_echoes_rate_limit_idx
  on public.ghost_echoes (user_id, scenario_id, node_id, created_at desc);

alter table public.ghost_echoes enable row level security;

revoke all on table public.ghost_echoes from public, anon, authenticated;
grant select on table public.ghost_echoes to anon, authenticated;
grant delete on table public.ghost_echoes to authenticated;

drop policy if exists "ghost_echoes_public_read" on public.ghost_echoes;
create policy "ghost_echoes_public_read"
  on public.ghost_echoes
  for select
  to anon, authenticated
  using (true);

drop policy if exists "ghost_echoes_delete_own" on public.ghost_echoes;
create policy "ghost_echoes_delete_own"
  on public.ghost_echoes
  for delete
  to authenticated
  using ((select auth.uid()) = user_id);

-- Rate-limited submission RPC (1 echo per user per node per 60 seconds)
create or replace function public.submit_ghost_echo(
  p_scenario_id text,
  p_node_id text,
  p_message text,
  p_author_tag text default 'Pejalan',
  p_lang text default 'id'
)
returns bigint
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_uid uuid := (select auth.uid());
  v_clean_msg text := btrim(regexp_replace(p_message, '\s+', ' ', 'g'));
  v_clean_author text := left(coalesce(nullif(btrim(p_author_tag), ''), 'Pejalan'), 24);
  v_recent_count integer;
  v_inserted_id bigint;
begin
  if v_uid is null then
    raise exception 'Authentication required (enable Anonymous Sign-Ins in Supabase Auth)';
  end if;

  if char_length(p_scenario_id) not between 1 and 64
     or char_length(p_node_id) not between 1 and 64 then
    raise exception 'Invalid scenario or node identifier';
  end if;

  if char_length(v_clean_msg) not between 4 and 140 then
    raise exception 'Echo message must be between 4 and 140 characters';
  end if;

  if p_lang not in ('id', 'en') then
    raise exception 'Unsupported language';
  end if;

  select count(*)
  into v_recent_count
  from public.ghost_echoes ge
  where ge.user_id = v_uid
    and ge.scenario_id = p_scenario_id
    and ge.node_id = p_node_id
    and ge.created_at > now() - interval '60 seconds';

  if v_recent_count > 0 then
    raise exception 'Rate limit exceeded: wait 60 seconds before posting another echo here';
  end if;

  insert into public.ghost_echoes (user_id, scenario_id, node_id, message, author_tag, lang)
  values (v_uid, p_scenario_id, p_node_id, v_clean_msg, v_clean_author, p_lang)
  returning id into v_inserted_id;

  return v_inserted_id;
end;
$$;

revoke execute on function public.submit_ghost_echo(text, text, text, text, text) from public, anon;
grant execute on function public.submit_ghost_echo(text, text, text, text, text) to authenticated;

-- -----------------------------------------------------------------------------
-- 5. Daily Seeded Life Challenge Leaderboard
-- -----------------------------------------------------------------------------
create table if not exists public.daily_life_leaderboard (
  id bigint generated always as identity primary key,
  challenge_date text not null check (challenge_date ~ '^\d{4}-\d{2}-\d{2}$'),
  player_name text not null check (char_length(player_name) between 1 and 32),
  archetype_title text not null check (char_length(archetype_title) between 1 and 64),
  death_age integer not null check (death_age between 18 and 110),
  final_net_worth bigint not null check (final_net_worth between -10000000000 and 1000000000000),
  happiness integer not null check (happiness between 0 and 100),
  stamps_count integer not null check (stamps_count between 0 and 60),
  score integer not null check (score between 0 and 100000),
  city_id text not null check (char_length(city_id) between 1 and 32),
  created_at timestamptz not null default now()
);

create index if not exists daily_life_leaderboard_date_score_idx
  on public.daily_life_leaderboard (challenge_date, score desc, created_at asc);

alter table public.daily_life_leaderboard enable row level security;

revoke all on table public.daily_life_leaderboard from public, anon, authenticated;
grant select on table public.daily_life_leaderboard to anon, authenticated;

drop policy if exists "daily_life_leaderboard_public_read" on public.daily_life_leaderboard;
create policy "daily_life_leaderboard_public_read"
  on public.daily_life_leaderboard
  for select
  to anon, authenticated
  using (true);

create or replace function public.submit_daily_life_score(
  p_challenge_date text,
  p_player_name text,
  p_archetype_title text,
  p_death_age integer,
  p_final_net_worth bigint,
  p_happiness integer,
  p_stamps_count integer,
  p_score integer,
  p_city_id text
)
returns bigint
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_clean_name text := left(coalesce(nullif(btrim(p_player_name), ''), 'Pejalan'), 32);
  v_clean_arch text := left(coalesce(nullif(btrim(p_archetype_title), ''), 'Arsitek Hidup'), 64);
  v_id bigint;
begin
  if p_challenge_date !~ '^\d{4}-\d{2}-\d{2}$' then
    raise exception 'Invalid challenge date format';
  end if;

  insert into public.daily_life_leaderboard (
    challenge_date, player_name, archetype_title, death_age,
    final_net_worth, happiness, stamps_count, score, city_id
  )
  values (
    p_challenge_date,
    v_clean_name,
    v_clean_arch,
    greatest(18, least(110, p_death_age)),
    greatest(-10000000000, least(1000000000000, p_final_net_worth)),
    greatest(0, least(100, p_happiness)),
    greatest(0, least(60, p_stamps_count)),
    greatest(0, least(100000, p_score)),
    left(coalesce(nullif(btrim(p_city_id), ''), 'jakarta'), 32)
  )
  returning id into v_id;

  return v_id;
end;
$$;

revoke execute on function public.submit_daily_life_score(text, text, text, integer, bigint, integer, integer, integer, text) from public;
grant execute on function public.submit_daily_life_score(text, text, text, integer, bigint, integer, integer, integer, text) to anon, authenticated;

