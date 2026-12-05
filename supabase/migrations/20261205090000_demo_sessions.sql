create table public.demo_sessions (
  id uuid primary key default gen_random_uuid(),
  workspace_id text not null check (
    workspace_id in (
      'kampala-hospital',
      'mengo-clinic',
      'mukono-medical-centre',
      'pearl-dental',
      'vine-pharmacy',
      'goodlife-pharmacy'
    )
  ),
  account_email text not null,
  state jsonb not null default '{}'::jsonb,
  expires_at timestamptz not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index demo_sessions_expires_at_idx
  on public.demo_sessions (expires_at);

alter table public.demo_sessions enable row level security;
revoke all on table public.demo_sessions from anon, authenticated;
grant all on table public.demo_sessions to service_role;
