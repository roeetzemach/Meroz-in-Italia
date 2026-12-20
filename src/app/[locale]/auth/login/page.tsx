import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import AuthCardPage from '@/components/auth/AuthCardPage';
import LoginForm from '@/components/auth/LoginForm';
import { safeNext } from '@/lib/auth-links';

type Props = {
  params: Promise<{ locale: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

const one = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v) ?? null;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'auth.login' });
  return { title: `${t('title')} | Meroz in Italia` };
}

export default async function LoginPage({ params, searchParams }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const sp = await searchParams;
  const t = await getTranslations('auth.login');
  const h = await getTranslations('home.header');
  const alt = locale === 'he' ? 'en' : 'he';
  const next = safeNext(one(sp.redirectTo), `/${locale}/dashboard`);
  const err = one(sp.error);
  const initialError = err === 'callback_failed' ? 'callbackFailed' : err === 'session_expired' ? 'sessionExpired' : null;

  return (
    <AuthCardPage locale={locale} altHref={`/${alt}/auth/login`} altLabel={h('langSwitch')} altAria={h('langSwitchLabel')} homeLabel={h('homeLabel')} skipLabel={h('skip')}>
      <h1 className="authc-title">{t('title')}</h1>
      <p className="authc-sub">{t('subtitle')}</p>
      <LoginForm locale={locale} next={next} initialError={initialError} />
      <p className="authc-foot">{t('noAccount')} <a href={`/${locale}/auth/register`}>{t('registerLink')}</a></p>
    </AuthCardPage>
  );
}
