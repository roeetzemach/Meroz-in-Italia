import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';
import CancelForm from '@/components/cancel/CancelForm';
import { EMAIL, PHONE_DISPLAY, PHONE_TEL, whatsappLink } from '@/lib/contact';

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'cancel' });
  return { title: `${t('metaTitle')} | Meroz in Italia`, robots: { index: false, follow: true } };
}

// Cancel a transaction: public, no account needed, linked from every footer.
export default async function CancelPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('cancel');
  const alt = locale === 'he' ? 'en' : 'he';
  return (
    <div id="top">
      <SiteHeader locale={locale} altLocaleHref={`/${alt}/cancel`} />
      <main id="main" className="cancel-page">
        <h1>{t('title')}</h1>
        <p>{t('intro')}</p>
        <CancelForm locale={locale} />
        <section aria-labelledby="cx-rules">
          <h2 id="cx-rules">{t('rulesTitle')}</h2>
          <ul>{(t.raw('rules') as string[]).map((r) => <li key={r}>{r}</li>)}</ul>
          <p className="cancel-other"><a href={`/${locale}/terms#s6`}>{t('termsLink')}</a></p>
        </section>
        <section aria-labelledby="cx-other" className="cancel-other">
          <h2 id="cx-other">{t('otherTitle')}</h2>
          <p>{t.rich('other', {
            email: () => <a href={`mailto:${EMAIL}`} dir="ltr">{EMAIL}</a>,
            phone: () => <a href={`tel:${PHONE_TEL}`} dir="ltr" className="nowrap">{PHONE_DISPLAY}</a>,
          })}</p>
          <p><a href={whatsappLink(t('waMsg'))}>{t('whatsapp')}</a></p>
        </section>
      </main>
      <SiteFooter locale={locale} />
    </div>
  );
}
