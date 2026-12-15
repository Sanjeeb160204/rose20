-- Private unlock event tracking table
-- Only server-side functions using the service_role key can insert.
-- Anonymous and authenticated frontend users cannot read or write.

create table if not exists public.unlock_events (
  id uuid primary key default gen_random_uuid(),
  unlocked_at timestamptz not null default now(),
  idempotency_key text not null unique
);

alter table public.unlock_events enable row level security;

-- Explicitly revoke all public access
revoke all on table public.unlock_events from anon, authenticated;
