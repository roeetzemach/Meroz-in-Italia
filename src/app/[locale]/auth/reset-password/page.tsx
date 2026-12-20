import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import AuthCardPage from '@/components/auth/AuthCardPage';
import ResetForm from '@/components/auth/ResetForm';
import { createClient } from '@/lib/supabase/server';

type Props = {
  params: Promise<{ locale: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'auth.reset' });
  return { title: `${t('title')} | Meroz in Italia`, robots: { index: false, follow: false } };
}

// Reached through the reset email: /auth/callback signs the visitor in, then sends
// them here. Without a session the link was expired, used, or opened elsewhere.
export default async function ResetPasswordPage({ params, searchParams }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const sp = await searchParams;
  const pick = (k: string) => { const v = sp[k]; return (Array.isArray(v) ? v[0] : v) ?? null; };
  // The reset email lands here with ?code= (default template) or ?token_hash= (ours).
  if (pick('code') || pick('token_hash')) {
    const q = new URLSearchParams();
    for (const k of ['code', 'token_hash', 'type']) { const v = pick(k); if (v) q.set(k, v); }
    if (!q.get('type') && q.get('token_hash')) q.set('type', 'recovery');
    q.set('next', `/${locale}/auth/reset-password`);
    redirect(`/${locale}/auth/confirm?${q}`);
  }
  const t = await getTranslations('auth.reset');
  const h = await getTranslations('home.header');
  const alt = locale === 'he' ? 'en' : 'he';

  let signedIn = false;
  try {
    const supabase = await createClient();
    signedIn = Boolean((await supabase.auth.getUser()).data.user);
  } catch { /* treated as no session */ }

  return (
    <AuthCardPage locale={locale} altHref={`/${alt}/auth/reset-password`} altLabel={h('langSwitch')} altAria={h('langSwitchLabel')} homeLabel={h('homeLabel')} skipLabel={h('skip')}>
      <h1 className="authc-title">{t('title')}</h1>
      {signedIn ? (
        <ResetForm locale={locale} />
      ) : (
        <div className="authc-stack">
          <p role="alert" className="form-alert">{t('errors.expired')}</p>
          <a href={`/${locale}/auth/forgot-password`} className="btn btn-burgundy btn-lg btn-block">{t('newLink')}</a>
        </div>
      )}
      <a href={`/${locale}/auth/login`} className="authc-back">{t('backToLogin')}</a>
    </AuthCardPage>
  );
}
