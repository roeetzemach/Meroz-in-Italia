import { notFound } from 'next/navigation';

// Lets the e2e suite see the error page. Throws only in local test runs
// (E2E_ERROR_ROUTE=1, never on Vercel); everywhere else it is a 404.
export const dynamic = 'force-dynamic';

export default function QaError() {
  if (process.env.E2E_ERROR_ROUTE === '1' && !process.env.VERCEL) {
    throw new Error('qa-error: intentional test failure');
  }
  notFound();
}
