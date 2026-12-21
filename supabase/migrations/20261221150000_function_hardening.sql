-- Security advisor warnings, 2026-12-21.
-- Trigger functions cannot be useful as API calls; nobody outside needs EXECUTE.
-- Triggers keep firing: PostgreSQL checks EXECUTE only when a trigger is created.
revoke execute on function public.handle_new_user() from public, anon, authenticated;
revoke execute on function public.rls_auto_enable() from public, anon, authenticated;
-- is_admin() stays callable (the RLS policies call it as the visitor's role);
-- only its search_path is pinned.
alter function public.is_admin() set search_path = public;
