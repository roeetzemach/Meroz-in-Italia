import type { Metadata } from 'next';
import Link from 'next/link';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';
import WhatsAppFloat from '@/components/WhatsAppFloat';

type Props = { params: Promise<{ locale: string }> };
type Review = { author: string; quote: string };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'home.reviews' });
  return { title: `${t('title')} | Meroz in Italia` };
}

// Every review in full, on its own URL. Server-rendered, no JavaScript needed.
export default async function ReviewsPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('home.reviews');
  const items = t.raw('items') as Review[];
  const note = t('translationNote');


  return (
    <div id="top">
      <SiteHeader locale={locale} altLocaleHref={`/${locale === 'he' ? 'en' : 'he'}/reviews`} />
      <main id="main" className="band band-cream">
        <div className="container stack">
          <div className="section-head section-head-center">
            <h1 className="section-title">{t('title')}</h1>
            <p className="section-intro">{t('pageIntro')} {t('source')}</p>
            {note ? <p className="reviews-note-page">{note}</p> : null}
          </div>
          <div className="grid-reviews">
            {items.map((r) => (
              <figure key={r.author} className="card review-card">
                <blockquote className="review-quote review-quote-full">{r.quote}</blockquote>
                <figcaption className="review-author">{r.author}</figcaption>
              </figure>
            ))}
          </div>
          <Link href={`/${locale}`} className="btn btn-outline reviews-toggle">{t('backHome')}</Link>
        </div>
      </main>
      <SiteFooter locale={locale} />
      <WhatsAppFloat />
    </div>
  );
}
