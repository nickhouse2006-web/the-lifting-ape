-- Run this once in Supabase: Project > SQL Editor > New Query > paste > Run

create table if not exists clients (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  phone text,
  goal text,
  experience text,
  days_available int,
  interested_plan text,
  injuries text,
  notes text,
  liability_accepted boolean default false,
  nutrition_included boolean default false,
  status text default 'lead',
  workout_plan jsonb default '{}'::jsonb,
  diet_plan jsonb default '{}'::jsonb,
  created_at timestamptz default now()
);

alter table clients enable row level security;

-- Public (anon) can only ever INSERT a new lead — never read, update, or delete.
-- This is what makes the intake form safe to expose publicly: a submitter
-- can never see anyone else's data, only add their own row.
create policy "public_can_insert_lead"
  on clients for insert
  to anon
  with check (true);

-- Only a logged-in coach (authenticated Supabase user) can read, update, or delete.
create policy "coach_can_read"
  on clients for select
  to authenticated
  using (true);

create policy "coach_can_update"
  on clients for update
  to authenticated
  using (true);

create policy "coach_can_delete"
  on clients for delete
  to authenticated
  using (true);
