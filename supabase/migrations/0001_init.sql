-- ============================================================================
-- NutriAI — initial schema
-- Tables, constraints and Row Level Security (RLS) policies.
-- Each user can only read/write their own rows. `foods` is a shared catalogue:
-- readable by all authenticated users, writable (insert) by any authenticated
-- user so the app can cache Open Food Facts / AI-derived products.
-- ============================================================================

-- ----------------------------------------------------------------------------
-- profiles
-- ----------------------------------------------------------------------------
create table if not exists profiles (
  id uuid references auth.users primary key,
  full_name text,
  sex text check (sex in ('homme','femme','autre')),
  birth_date date,
  height_cm numeric,
  activity_level text check (activity_level in ('sedentaire','leger','modere','actif','tres_actif')),
  goal text check (goal in ('perte_poids','maintien','prise_masse')),
  target_calories integer,
  target_protein_g integer,
  target_carbs_g integer,
  target_fat_g integer,
  created_at timestamptz default now()
);

-- ----------------------------------------------------------------------------
-- weight_logs
-- ----------------------------------------------------------------------------
create table if not exists weight_logs (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users not null,
  weight_kg numeric not null,
  logged_at date not null default current_date,
  note text,
  created_at timestamptz default now()
);
create index if not exists weight_logs_user_date_idx on weight_logs (user_id, logged_at);

-- ----------------------------------------------------------------------------
-- foods (shared catalogue)
-- ----------------------------------------------------------------------------
create table if not exists foods (
  id uuid default gen_random_uuid() primary key,
  name text not null,
  brand text,
  barcode text unique,
  calories_100g numeric,
  protein_100g numeric,
  carbs_100g numeric,
  fat_100g numeric,
  fiber_100g numeric,
  image_url text,
  source text check (source in ('openfoodfacts','ia_vision','manuel')),
  created_at timestamptz default now()
);
create index if not exists foods_name_idx on foods using gin (to_tsvector('simple', name));

-- ----------------------------------------------------------------------------
-- diary_entries
-- ----------------------------------------------------------------------------
create table if not exists diary_entries (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users not null,
  food_id uuid references foods,
  meal_type text check (meal_type in ('petit_dejeuner','dejeuner','diner','collation')),
  quantity_g numeric not null,
  entry_date date not null default current_date,
  source_method text check (source_method in ('photo_ia','code_barre','recherche','manuel')),
  photo_url text,
  ai_confidence numeric,
  created_at timestamptz default now()
);
create index if not exists diary_entries_user_date_idx on diary_entries (user_id, entry_date);

-- ----------------------------------------------------------------------------
-- coach_conversations / coach_messages
-- ----------------------------------------------------------------------------
create table if not exists coach_conversations (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users not null,
  created_at timestamptz default now()
);

create table if not exists coach_messages (
  id uuid default gen_random_uuid() primary key,
  conversation_id uuid references coach_conversations not null,
  role text check (role in ('user','assistant')),
  content text not null,
  created_at timestamptz default now()
);
create index if not exists coach_messages_conversation_idx on coach_messages (conversation_id);

-- ============================================================================
-- Row Level Security
-- ============================================================================
alter table profiles enable row level security;
alter table weight_logs enable row level security;
alter table foods enable row level security;
alter table diary_entries enable row level security;
alter table coach_conversations enable row level security;
alter table coach_messages enable row level security;

-- profiles: a user manages only their own row (id == auth.uid()).
create policy "profiles_select_own" on profiles
  for select using (id = auth.uid());
create policy "profiles_insert_own" on profiles
  for insert with check (id = auth.uid());
create policy "profiles_update_own" on profiles
  for update using (id = auth.uid()) with check (id = auth.uid());

-- weight_logs: scoped to the owner.
create policy "weight_logs_select_own" on weight_logs
  for select using (user_id = auth.uid());
create policy "weight_logs_insert_own" on weight_logs
  for insert with check (user_id = auth.uid());
create policy "weight_logs_update_own" on weight_logs
  for update using (user_id = auth.uid()) with check (user_id = auth.uid());
create policy "weight_logs_delete_own" on weight_logs
  for delete using (user_id = auth.uid());

-- foods: shared read for authenticated users; insert allowed (cache products).
create policy "foods_select_authenticated" on foods
  for select using (auth.role() = 'authenticated');
create policy "foods_insert_authenticated" on foods
  for insert with check (auth.role() = 'authenticated');

-- diary_entries: scoped to the owner.
create policy "diary_select_own" on diary_entries
  for select using (user_id = auth.uid());
create policy "diary_insert_own" on diary_entries
  for insert with check (user_id = auth.uid());
create policy "diary_update_own" on diary_entries
  for update using (user_id = auth.uid()) with check (user_id = auth.uid());
create policy "diary_delete_own" on diary_entries
  for delete using (user_id = auth.uid());

-- coach_conversations: scoped to the owner.
create policy "coach_conv_select_own" on coach_conversations
  for select using (user_id = auth.uid());
create policy "coach_conv_insert_own" on coach_conversations
  for insert with check (user_id = auth.uid());
create policy "coach_conv_delete_own" on coach_conversations
  for delete using (user_id = auth.uid());

-- coach_messages: access gated through the parent conversation's owner.
create policy "coach_msg_select_own" on coach_messages
  for select using (
    exists (
      select 1 from coach_conversations c
      where c.id = coach_messages.conversation_id and c.user_id = auth.uid()
    )
  );
create policy "coach_msg_insert_own" on coach_messages
  for insert with check (
    exists (
      select 1 from coach_conversations c
      where c.id = coach_messages.conversation_id and c.user_id = auth.uid()
    )
  );

-- ============================================================================
-- Auto-create a profile row when a new auth user signs up.
-- ============================================================================
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer set search_path = public
as $$
begin
  insert into public.profiles (id, full_name)
  values (new.id, new.raw_user_meta_data ->> 'full_name')
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();
