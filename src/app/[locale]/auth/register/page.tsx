import type { Metadata } from 'next';
import { seoMetadata } from '@/lib/seo';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import AuthCardPage from '@/components/auth/AuthCardPage';
import RegisterForm from '@/components/auth/RegisterForm';
import { whatsappLink } from '@/lib/contact';

type Props = {
  params: Promise<{ locale: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  return seoMetadata(locale, 'register', { path: '/auth/register', withDescription: false });
}

export default async function RegisterPage({ params, searchParams }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const sp = await searchParams;
  const t = await getTranslations('auth.register');
  const svc = await getTranslations('home.services');
  const h = await getTranslations('home.header');
  const alt = locale === 'he' ? 'en' : 'he';

  // Only a known service key is accepted from the URL.
  const items = svc.raw('items') as { id: string; title: string }[];
  const asked = Array.isArray(sp.service) ? sp.service[0] : sp.service;
  const chosen = items.find((s) => s.id === asked) ?? null;
  const altHref = `/${alt}/auth/register${chosen ? `?service=${chosen.id}` : ''}`;

  return (
    <AuthCardPage locale={locale} altHref={altHref} altLabel={h('langSwitch')} altAria={h('langSwitchLabel')} homeLabel={h('homeLabel')} skipLabel={h('skip')}>
      {chosen ? (
        <p className="authc-chosen">
          <span>{t.rich('selectedService', { service: chosen.title, b: (c) => <strong>{c}</strong> })}</span>
          <a href={`/${locale}#services`}>{t('changeService')}</a>
        </p>
      ) : null}
      <h1 className="authc-title">{t('title')}</h1>
      <p className="authc-sub">{t('subtitle')}</p>
      <RegisterForm locale={locale} service={chosen?.id ?? null} />
      <p className="authc-foot">{t('hasAccount')} <a href={`/${locale}/auth/login`}>{t('loginLink')}</a></p>
      <p className="authc-foot authc-help"><a href={whatsappLink()}>{t('help')}</a></p>
    </AuthCardPage>
  );
}
