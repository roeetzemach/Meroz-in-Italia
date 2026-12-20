import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import AuthCardPage from '@/components/auth/AuthCardPage';
import ConfirmForm from '@/components/auth/ConfirmForm';
import { isEmailOtpType, safeNext } from '@/lib/auth-links';

type Props = {
  params: Promise<{ locale: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'auth.confirm' });
  return { title: `${t('title')} | Meroz in Italia`, robots: { index: false, follow: false }, referrer: 'no-referrer' };
}

const one = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v) ?? null;

// Landing page of every Supabase email link (sign-in, sign-up confirmation,
// password reset). Works in any browser and for up to the token lifetime,
// unlike the code flow, which needs the same browser within minutes.
export default async function ConfirmPage({ params, searchParams }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const sp = await searchParams;
  const code = one(sp.code);
  const tokenHash = one(sp.token_hash);
  const type = one(sp.type);
  const next = safeNext(one(sp.next), type === 'recovery' ? `/${locale}/auth/reset-password` : `/${locale}/dashboard`);

  // Links made by the default Supabase templates still carry ?code=: finish them in the callback.
  if (code && !tokenHash) {
    redirect(`/${locale}/auth/callback?code=${encodeURIComponent(code)}&redirectTo=${encodeURIComponent(next)}`);
  }

  const t = await getTranslations('auth.confirm');
  const h = await getTranslations('home.header');
  const alt = locale === 'he' ? 'en' : 'he';
  const valid = Boolean(tokenHash) && isEmailOtpType(type);

  return (
    <AuthCardPage locale={locale} altHref={`/${alt}/auth/login`} altLabel={h('langSwitch')} altAria={h('langSwitchLabel')} homeLabel={h('homeLabel')} skipLabel={h('skip')}>
      <h1 className="authc-title">{type === 'recovery' ? t('titleRecovery') : t('title')}</h1>
      {valid ? (
        <>
          <p className="authc-sub">{type === 'recovery' ? t('bodyRecovery') : t('body')}</p>
          <ConfirmForm locale={locale} tokenHash={tokenHash!} type={type!} next={next} />
        </>
      ) : (
        <div className="authc-stack">
          <p role="alert" className="form-alert">{t('expired')}</p>
          <a href={`/${locale}/auth/login`} className="btn btn-burgundy btn-lg btn-block">{t('newLink')}</a>
        </div>
      )}
    </AuthCardPage>
  );
}
