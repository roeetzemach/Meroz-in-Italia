-- Daily automatic deletion of incomplete accounts (decision Roee 2026-12-21).
-- NOT applied. Roee asked to see the list of accounts it would delete first
-- (public.incomplete_accounts, rows with delete_after in the past).
create extension if not exists pg_cron;
select cron.unschedule(jobid) from cron.job where jobname = 'delete-incomplete-accounts';
select cron.schedule('delete-incomplete-accounts', '17 3 * * *', $$select public.delete_incomplete_accounts()$$);
