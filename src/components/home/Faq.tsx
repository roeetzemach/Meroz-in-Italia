import { getTranslations } from 'next-intl/server';
import SectionHead from './SectionHead';
import { ChevronIcon } from './icons';

export default async function Faq() {
  const t = await getTranslations('home.faq');
  const items = t.raw('items') as { id: string; q: string; a: string }[];
  return (
    <section id="faq" className="band band-white" aria-labelledby="faq-title">
      <div className="container container-narrow stack">
        <SectionHead num="06" eyebrow={t('eyebrow')} title={t('title')} id="faq-title" />
        <div className="faq-list">
          {items.map((it, i) => (
            <details key={it.id} id={`faq-${it.id}`} className="faq-item" open={i === 0}>
              <summary className="faq-q">
                <h3>{it.q}</h3>
                <ChevronIcon className="details-chevron" />
              </summary>
              <p className="faq-a">{it.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
