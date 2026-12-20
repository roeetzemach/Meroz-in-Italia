import { getTranslations } from 'next-intl/server';
import SectionHead from './SectionHead';
import { ChatIcon, GlassIcon, PenIcon, PinIcon } from './icons';

const ICONS = [PinIcon, PenIcon, ChatIcon, GlassIcon];

export default async function WhyUs() {
  const t = await getTranslations('home.why');
  const cards = t.raw('cards') as { title: string; text: string }[];
  return (
    <section className="band band-cream" aria-labelledby="why-title">
      <div className="container stack">
        <SectionHead num="01" eyebrow={t('eyebrow')} title={t('title')} id="why-title" />
        <ul className="grid-cards" role="list">
          {cards.map((c, i) => {
            const Icon = ICONS[i % ICONS.length];
            return (
              <li key={c.title} className="card why-card">
                <span className="icon-tile"><Icon /></span>
                <h3 className="card-title">{c.title}</h3>
                <p className="card-text">{c.text}</p>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
