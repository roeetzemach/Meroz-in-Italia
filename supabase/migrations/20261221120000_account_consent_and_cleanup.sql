-- Account consent columns and the 7-day clean-up of incomplete accounts.
-- Decisions: Roee 2026-12-21 (handoff). Additive. Written 2026-12-21, NOT applied.
-- Apply at the G1 merge, and only after checking it against the G0 database
-- baseline (H1): the profiles table and its foreign keys were made by hand.
--
-- The app writes consent into the user's metadata (privacy_consent_at,
-- marketing_consent_at). A trigger copies both into profiles, so the database
-- holds them in real columns without the app writing to profiles directly.

alter table public.profiles add column if not exists privacy_accepted_at timestamptz;
alter table public.profiles add column if not exists marketing_consent_at timestamptz;
comment on column public.profiles.privacy_accepted_at is 'When the privacy policy was accepted. Null until accepted.';
comment on column public.profiles.marketing_consent_at is 'Separate, optional marketing consent. Null if not given.';

create or replace function public.sync_consent_to_profile()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  update public.profiles
     set privacy_accepted_at  = nullif(new.raw_user_meta_data->>'privacy_consent_at', '')::timestamptz,
         marketing_consent_at = nullif(new.raw_user_meta_data->>'marketing_consent_at', '')::timestamptz
   where id = new.id;
  return new;
end;
$$;
revoke all on function public.sync_consent_to_profile() from public, anon, authenticated;

-- Named "zz_" so it runs after the existing new-user trigger that creates the profile row.
drop trigger if exists zz_sync_consent_to_profile on auth.users;
create trigger zz_sync_consent_to_profile
  after insert or update of raw_user_meta_data on auth.users
  for each row execute function public.sync_consent_to_profile();

-- Back-fill accounts that already exist.
update public.profiles p
   set privacy_accepted_at  = nullif(u.raw_user_meta_data->>'privacy_consent_at', '')::timestamptz,
       marketing_consent_at = nullif(u.raw_user_meta_data->>'marketing_consent_at', '')::timestamptz
  from auth.users u
 where u.id = p.id and p.privacy_accepted_at is null;

-- Incomplete = no privacy consent, or an email signup whose address is not verified.
-- Visible to Roy in the Supabase table view only; the public API cannot read it.
create or replace view public.incomplete_accounts
with (security_invoker = true) as
select u.id,
       u.email,
       u.created_at,
       u.raw_app_meta_data->>'provider' as provider,
       (u.raw_user_meta_data->>'privacy_consent_at') is null as missing_privacy_consent,
       (coalesce(u.raw_app_meta_data->>'provider', 'email') = 'email' and u.email_confirmed_at is null) as email_not_verified,
       u.created_at + interval '7 days' as delete_after
  from auth.users u
 where (u.raw_user_meta_data->>'privacy_consent_at') is null
    or (coalesce(u.raw_app_meta_data->>'provider', 'email') = 'email' and u.email_confirmed_at is null);
revoke all on public.incomplete_accounts from public, anon, authenticated;

create or replace function public.delete_incomplete_accounts()
returns integer
language plpgsql
security definer
set search_path = public
as $$
declare n integer;
begin
  -- Rows in profiles and leads go with the user through their foreign keys
  -- (on delete cascade: verify against the baseline before applying).
  delete from auth.users u
   using public.incomplete_accounts i
   where u.id = i.id and i.delete_after < now();
  get diagnostics n = row_count;
  return n;
end;
$$;
revoke all on function public.delete_incomplete_accounts() from public, anon, authenticated;

-- Daily at 03:17 UTC.
create extension if not exists pg_cron;
select cron.unschedule(jobid) from cron.job where jobname = 'delete-incomplete-accounts';
select cron.schedule('delete-incomplete-accounts', '17 3 * * *', $$select public.delete_incomplete_accounts()$$);
