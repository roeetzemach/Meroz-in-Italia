-- Fix, 2026-12-24. NOT applied yet: waits for Roee's OK.
-- The site on production today (main) does not record privacy consent; only the
-- new site (ms/1-trust) does. The daily deletion therefore treated every signup on
-- the live site as incomplete, verified or not, and would delete it after 7 days.
-- Now a missing consent counts only for accounts created after the new site went
-- live. 'infinity' = not live yet. The G1 merge sets the real time in a new
-- migration. Older accounts get the consent screen at their next sign-in instead.
-- Unverified email signups are still deleted after 7 days, as decided.
create or replace view public.incomplete_accounts
with (security_invoker = true) as
select id, email, created_at, provider, missing_privacy_consent, email_not_verified,
       created_at + interval '7 days' as delete_after
  from (
    select u.id,
           u.email,
           u.created_at,
           u.raw_app_meta_data->>'provider' as provider,
           ((u.raw_user_meta_data->>'privacy_consent_at') is null
             and u.created_at >= 'infinity'::timestamptz) as missing_privacy_consent,
           (coalesce(u.raw_app_meta_data->>'provider', 'email') = 'email'
             and u.email_confirmed_at is null) as email_not_verified
      from auth.users u
  ) a
 where missing_privacy_consent or email_not_verified;
revoke all on public.incomplete_accounts from public, anon, authenticated;
