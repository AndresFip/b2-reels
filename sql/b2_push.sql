-- B2 Reels: push-reminder subscriptions, one row per device. Only the server (service_role) touches it.
create table if not exists public.b2_push (
  id uuid primary key,
  subscription jsonb not null,
  goal_day date,
  streak int not null default 0,
  updated_at timestamptz not null default now()
);
alter table public.b2_push enable row level security;
grant select, insert, update, delete on table public.b2_push to service_role;
