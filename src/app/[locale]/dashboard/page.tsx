import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { createClient } from '@/lib/supabase/server';
import DashboardView from '@/components/dashboard/DashboardView';

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'dashboard' });
  return { title: `${t('metaTitle')} | Meroz in Italia`, robots: { index: false, follow: false } };
}

const SERVICES = ['full_planning', 'consultation', 'existing_trip'];

export default async function DashboardPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);

  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  // Middleware already protects this route; this is a second guard.
  if (!user) redirect(`/${locale}/auth/login?redirectTo=/${locale}/dashboard`);

  // Email sign-up stores first_name; Google stores full_name / name.
  const meta = (user.user_metadata ?? {}) as Record<string, unknown>;
  const text = (v: unknown) => (typeof v === 'string' && v.trim() ? v.trim() : null);
  const firstName = text(meta.first_name) ?? text(meta.full_name)?.split(/\s+/)[0] ?? text(meta.name)?.split(/\s+/)[0] ?? null;
  const service = text(meta.service_type);

  return <DashboardView locale={locale} firstName={firstName} serviceId={service && SERVICES.includes(service) ? service : null} />;
}
