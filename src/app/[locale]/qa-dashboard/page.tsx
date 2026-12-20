import { notFound } from 'next/navigation';
import { setRequestLocale } from 'next-intl/server';
import DashboardView from '@/components/dashboard/DashboardView';

// Lets the e2e suite see the client area without a real account (the agent may
// not sign in to production). Exists only in local test runs (E2E_ERROR_ROUTE=1,
// never on Vercel); everywhere else it is a 404.
export const dynamic = 'force-dynamic';
export const metadata = { title: 'QA | Meroz in Italia', robots: { index: false, follow: false } };

type Props = {
  params: Promise<{ locale: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

export default async function QaDashboard({ params, searchParams }: Props) {
  if (process.env.E2E_ERROR_ROUTE !== '1' || process.env.VERCEL) notFound();
  const { locale } = await params;
  setRequestLocale(locale);
  const sp = await searchParams;
  const one = (k: string) => { const v = sp[k]; return (Array.isArray(v) ? v[0] : v) ?? null; };
  return <DashboardView locale={locale} firstName={one('name')} serviceId={one('service')} />;
}
