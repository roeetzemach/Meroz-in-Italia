-- Call-back requests from the homepage form ("חזרו אליי").
-- Additive only. Written 2026-12-20, applied at gate G1 (needs H1).
-- Anyone may insert through the API; nobody can read, change or delete through it.
-- Roy reads the rows in the Supabase table view until the admin area exists (M4).

create table if not exists public.callback_requests (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  name text not null check (char_length(btrim(name)) between 1 and 100),
  phone text not null check (phone ~ '^\+?[0-9]{9,15}$'),
  service text not null check (service in ('full_planning', 'consultation', 'existing_trip', 'not_sure')),
  locale text not null check (locale in ('he', 'en')),
  privacy_consent_at timestamptz not null default now(),
  privacy_policy_version text not null check (char_length(privacy_policy_version) between 1 and 40),
  status text not null default 'new' check (status in ('new', 'contacted', 'closed'))
);

comment on table public.callback_requests is 'Homepage call-back form. Insert-only for the public API.';

alter table public.callback_requests enable row level security;

revoke all on public.callback_requests from anon, authenticated;
grant insert on public.callback_requests to anon, authenticated;

drop policy if exists callback_requests_public_insert on public.callback_requests;
create policy callback_requests_public_insert on public.callback_requests
  for insert to anon, authenticated
  with check (status = 'new');

-- Rate limit: one request per phone number per 10 minutes, 30 requests per minute in total.
create or replace function public.callback_requests_rate_limit()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  if exists (
    select 1 from public.callback_requests
    where phone = new.phone and created_at > now() - interval '10 minutes'
  ) then
    raise exception 'rate_limited' using errcode = 'P0001';
  end if;
  if (select count(*) from public.callback_requests where created_at > now() - interval '1 minute') >= 30 then
    raise exception 'rate_limited' using errcode = 'P0001';
  end if;
  return new;
end;
$$;

revoke all on function public.callback_requests_rate_limit() from public, anon, authenticated;

drop trigger if exists callback_requests_rate_limit on public.callback_requests;
create trigger callback_requests_rate_limit
  before insert on public.callback_requests
  for each row execute function public.callback_requests_rate_limit();
