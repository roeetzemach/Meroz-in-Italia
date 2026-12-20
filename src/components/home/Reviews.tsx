import Link from 'next/link';
import { getTranslations } from 'next-intl/server';
import SectionHead from './SectionHead';

type Review = { author: string; quote: string; excerpt?: string };

// Three short excerpts and a link to the reviews page, as in the mockup.
// No star rating: the source posts carry none.
export default async function Reviews({ locale }: { locale: string }) {
  const t = await getTranslations('home.reviews');
  const featured = (t.raw('items') as Review[]).filter((r) => r.excerpt);
  const note = t('translationNote');
  return (
    <section id="reviews" className="band band-cream" aria-labelledby="reviews-title">
      <div className="container stack">
        <SectionHead num="05" eyebrow={t('eyebrow')} title={t('title')} intro={t('source')} id="reviews-title" />
        {note ? <p className="reviews-note">{note}</p> : null}
        <div className="grid-reviews">
          {featured.map((r) => (
            <figure key={r.author} className="card review-card">
              <blockquote className="review-quote">{r.excerpt}</blockquote>
              <figcaption className="review-author">{r.author}</figcaption>
            </figure>
          ))}
        </div>
        <Link href={`/${locale}/reviews`} className="btn btn-outline reviews-toggle">{t('showAll')}</Link>
      </div>
    </section>
  );
}
