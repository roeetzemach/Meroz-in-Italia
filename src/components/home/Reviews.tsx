import { getTranslations } from 'next-intl/server';
import SectionHead from './SectionHead';
import { ChevronIcon } from './icons';

type Review = { author: string; quote: string; excerpt?: string };

// Three short excerpts, then every review in full inside a <details> that works
// without JavaScript. No star rating: the source posts carry none.
export default async function Reviews() {
  const t = await getTranslations('home.reviews');
  const items = t.raw('items') as Review[];
  const featured = items.filter((r) => r.excerpt);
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
        <details className="reviews-all">
          <summary className="btn btn-outline reviews-toggle">
            {t('showAll')} <span className="reviews-count">({t('showAllCount', { count: items.length })})</span>
            <ChevronIcon className="details-chevron" />
          </summary>
          <div className="reviews-full">
            {items.map((r) => (
              <figure key={r.author} className="card review-card">
                <blockquote className="review-quote review-quote-full">{r.quote}</blockquote>
                <figcaption className="review-author">{r.author}</figcaption>
              </figure>
            ))}
          </div>
        </details>
      </div>
    </section>
  );
}
