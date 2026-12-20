import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import AuthCardPage from '@/components/auth/AuthCardPage';
import ForgotForm from '@/components/auth/ForgotForm';

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'auth.forgot' });
  return { title: `${t('title')} | Meroz in Italia`, robots: { index: false, follow: true } };
}

export default async function ForgotPasswordPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('auth.forgot');
  const h = await getTranslations('home.header');
  const alt = locale === 'he' ? 'en' : 'he';
  return (
    <AuthCardPage locale={locale} altHref={`/${alt}/auth/forgot-password`} altLabel={h('langSwitch')} altAria={h('langSwitchLabel')} homeLabel={h('homeLabel')} skipLabel={h('skip')}>
      <h1 className="authc-title">{t('title')}</h1>
      <p className="authc-sub">{t('subtitle')}</p>
      <ForgotForm locale={locale} />
      <a href={`/${locale}/auth/login`} className="authc-back">{t('backToLogin')}</a>
    </AuthCardPage>
  );
}
