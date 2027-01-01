create table if not exists ranking_store (
  id integer primary key,
  payload jsonb not null,
  updated_at timestamptz not null default now()
);

create table if not exists collector_state (
  id integer primary key,
  last_attempt_at timestamptz,
  last_success_at timestamptz,
  last_error text
);
