create table public.waitlist_signups (
  id uuid primary key default gen_random_uuid(),
  email text not null,
  created_at timestamptz not null default now(),
  constraint waitlist_signups_email_unique unique (email),
  constraint waitlist_signups_email_valid check (
    email = lower(btrim(email))
    and char_length(email) <= 254
    and email ~* '^[^[:space:]@]+@[^[:space:]@]+\.[^[:space:]@]+$'
  )
);

alter table public.waitlist_signups enable row level security;

revoke all on table public.waitlist_signups from public, anon, authenticated;
grant usage on schema public to anon;
grant insert (email) on table public.waitlist_signups to anon;

create policy "Allow valid waitlist inserts"
  on public.waitlist_signups
  for insert
  to anon
  with check (
    email = lower(btrim(email))
    and char_length(email) <= 254
    and email ~* '^[^[:space:]@]+@[^[:space:]@]+\.[^[:space:]@]+$'
  );

-- Keep this guard in force if another permissive policy is added later.
create policy "Validate waitlist inserts"
  on public.waitlist_signups
  as restrictive
  for insert
  to anon
  with check (
    email = lower(btrim(email))
    and char_length(email) <= 254
    and email ~* '^[^[:space:]@]+@[^[:space:]@]+\.[^[:space:]@]+$'
  );
