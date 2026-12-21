-- Daily automatic deletion of incomplete accounts (decision Roee 2026-12-21).
-- Applied 2026-12-21 after Roee saw the list of 2 accounts and approved, once a
-- deleted email was shown to be able to sign up again (rolled-back test).
create extension if not exists pg_cron;
select cron.unschedule(jobid) from cron.job where jobname = 'delete-incomplete-accounts';
select cron.schedule('delete-incomplete-accounts', '17 3 * * *', $$select public.delete_incomplete_accounts()$$);
