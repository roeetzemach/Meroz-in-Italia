import type { Metadata } from 'next';
import Link from 'next/link';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { whatsappLink } from '@/lib/contact';
import { WhatsAppIcon } from '@/components/home/icons';

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'home.callback' });
  return { title: `${t('successTitle')} | Meroz in Italia`, robots: { index: false, follow: true } };
}

// Result page of the call-back form, with its own URL (BRIEF: forms an agent can complete).
export default async function CallbackThanks({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('home.callback');
  return (
    <main id="main" className="result-page">
      <div className="result-card">
        <h1 className="result-title">{t('successTitle')}</h1>
        <p>{t('successBody')}</p>
        <a href={whatsappLink(t('waMsg'))} className="btn btn-burgundy btn-lg"><WhatsAppIcon /> {t('whatsappLink')}</a>
        <Link href={`/${locale}`} className="result-back">{t('backHome')}</Link>
      </div>
    </main>
  );
}
