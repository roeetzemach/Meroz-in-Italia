import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { WhatsAppIcon } from '@/components/home/icons';
import { whatsappLink } from '@/lib/contact';

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'cancel' });
  return { title: `${t('successTitle')} | Meroz in Italia`, robots: { index: false, follow: true } };
}

export default async function CancelSent({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('cancel');
  return (
    <main id="main" className="result-page">
      <div className="result-card">
        <h1 className="result-title">{t('successTitle')}</h1>
        <p>{t('successBody')}</p>
        <a href={whatsappLink(t('waMsg'))} className="btn btn-burgundy btn-lg"><WhatsAppIcon /> {t('whatsapp')}</a>
        <a href={`/${locale}`} className="result-back">{t('backHome')}</a>
      </div>
    </main>
  );
}
