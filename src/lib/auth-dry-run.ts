// e2e runs set AUTH_EMAIL_DRY_RUN=1 so tests never make Supabase send real emails
// (bounces from made-up addresses can get the project's email sending restricted).
// Ignored on Vercel, where VERCEL is always set.
export const authEmailDryRun = process.env.AUTH_EMAIL_DRY_RUN === '1' && !process.env.VERCEL;
