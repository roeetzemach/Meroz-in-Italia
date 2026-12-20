import { notFound } from 'next/navigation';
import { setRequestLocale } from 'next-intl/server';
import ConsentView from '@/components/auth/ConsentView';

// Local test view of the consent screen (the real one needs a signed-in Google
// account). Only when E2E_ERROR_ROUTE=1 and not on Vercel; otherwise a 404.
export const dynamic = 'force-dynamic';
export const metadata = { title: 'QA | Meroz in Italia', robots: { index: false, follow: false } };

export default async function QaConsent({ params }: { params: Promise<{ locale: string }> }) {
  if (process.env.E2E_ERROR_ROUTE !== '1' || process.env.VERCEL) notFound();
  const { locale } = await params;
  setRequestLocale(locale);
  return <ConsentView locale={locale} next={`/${locale}/dashboard`} />;
}
