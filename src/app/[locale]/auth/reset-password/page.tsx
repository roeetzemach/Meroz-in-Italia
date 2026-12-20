import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import AuthCardPage from '@/components/auth/AuthCardPage';
import ResetForm from '@/components/auth/ResetForm';
import { createClient } from '@/lib/supabase/server';

type Props = { params: Promise<{ locale: string }> };

export const metadata: Metadata = { robots: { index: false, follow: false } };

// Reached through the reset email: /auth/callback signs the visitor in, then sends
// them here. Without a session the link was expired, used, or opened elsewhere.
export default async function ResetPasswordPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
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
