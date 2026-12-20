import { getLocale, getTranslations } from 'next-intl/server';
import AuthCardPage from '@/components/auth/AuthCardPage';
import StatusCard from '@/components/StatusCard';

export default async function NotFound() {
  const locale = await getLocale();
  const t = await getTranslations('notFound');
  const h = await getTranslations('home.header');
  const alt = locale === 'he' ? 'en' : 'he';
  return (
    <AuthCardPage locale={locale} altHref={`/${alt}`} altLabel={h('langSwitch')} altAria={h('langSwitchLabel')} homeLabel={h('homeLabel')} skipLabel={h('skip')}>
      <title>{`${t('metaTitle')} | Meroz in Italia`}</title>
      <meta name="robots" content="noindex" />
      <StatusCard code="404" title={t('title')} body={t('body')} homeHref={`/${locale}`} homeLabel={t('home')} waLabel={t('whatsapp')} />
    </AuthCardPage>
  );
}
