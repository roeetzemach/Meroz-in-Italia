-- Security fix found 2026-12-21 while reading the live schema.
-- anon and authenticated had UPDATE on every column of public.profiles, and the
-- policy "users update own" has no column limit: any signed-in user could set
-- their own role to 'admin' and then read every client's leads, payments and
-- messages through is_admin(). No admin existed when this was found.
-- Fix: users may update only their own name, phone and language. Removes a
-- permission, changes no data.
revoke update on public.profiles from anon, authenticated;
grant update (full_name, phone, preferred_language) on public.profiles to authenticated;
