import { getTranslations } from 'next-intl/server';
import AuthCardPage from '@/components/auth/AuthCardPage';
import ConsentForm from '@/components/auth/ConsentForm';

export default async function ConsentView({ locale, next }: { locale: string; next: string }) {
  const t = await getTranslations('auth.consent');
  const h = await getTranslations('home.header');
  const alt = locale === 'he' ? 'en' : 'he';
  return (
    <AuthCardPage locale={locale} altHref={`/${alt}/auth/consent?next=${encodeURIComponent(next.replace(/^\/(he|en)/, `/${alt}`))}`}
      altLabel={h('langSwitch')} altAria={h('langSwitchLabel')} homeLabel={h('homeLabel')} skipLabel={h('skip')}>
      <h1 className="authc-title">{t('title')}</h1>
      <p className="authc-sub">{t('intro')}</p>
      <ConsentForm locale={locale} next={next} />
    </AuthCardPage>
  );
}
