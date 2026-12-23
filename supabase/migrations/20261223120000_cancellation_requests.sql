-- Cancellation notices from /[locale]/cancel (Consumer Protection Law s.14ט).
-- Additive only. Written 2026-12-23, NOT YET APPLIED. Apply it before the page
-- reaches production: until then the form shows its error with the e-mail route.
-- Same access rules as callback_requests: insert-only through the public API.

create table if not exists public.cancellation_requests (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  name text not null check (char_length(btrim(name)) between 1 and 100),
  contact text not null check (char_length(contact) between 5 and 254),
  service text not null check (service in ('full_planning', 'consultation', 'existing_trip', 'other')),
  note text check (char_length(note) <= 1000),
  locale text not null check (locale in ('he', 'en')),
  status text not null default 'new' check (status in ('new', 'confirmed', 'refunded', 'closed'))
);

comment on table public.cancellation_requests is 'Cancellation notices. created_at is the legal date of the notice. Insert-only for the public API.';

alter table public.cancellation_requests enable row level security;

revoke all on public.cancellation_requests from anon, authenticated;
grant insert (name, contact, service, note, locale) on public.cancellation_requests to anon, authenticated;

drop policy if exists cancellation_requests_public_insert on public.cancellation_requests;
create policy cancellation_requests_public_insert on public.cancellation_requests
  for insert to anon, authenticated
  with check (status = 'new');

-- The database sets the date. A second notice with the same contact within two
-- minutes is a double click. The overall cap stops a flood; the form then shows
-- the e-mail and WhatsApp routes, so a real notice is never lost.
create or replace function public.cancellation_requests_guard()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  new.created_at := now();
  new.status := 'new';
  if exists (
    select 1 from public.cancellation_requests
    where contact = new.contact and created_at > now() - interval '2 minutes'
  ) then
    raise exception 'duplicate_request' using errcode = 'P0001';
  end if;
  if (select count(*) from public.cancellation_requests where created_at > now() - interval '10 minutes') >= 60 then
    raise exception 'rate_limited' using errcode = 'P0001';
  end if;
  return new;
end;
$$;

revoke all on function public.cancellation_requests_guard() from public, anon, authenticated;

drop trigger if exists cancellation_requests_guard on public.cancellation_requests;
create trigger cancellation_requests_guard
  before insert on public.cancellation_requests
  for each row execute function public.cancellation_requests_guard();
