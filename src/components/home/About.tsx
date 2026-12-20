import { getTranslations } from 'next-intl/server';
import SectionHead from './SectionHead';

export default async function About() {
  const t = await getTranslations('home.about');
  return (
    <section id="about" className="band band-white" aria-labelledby="about-title">
      <div className="container about">
        {/* PLACEHOLDER: Roy's photo (Human queue H9). Blocks publishing to production. */}
        <div className="about-photo" data-placeholder="roy-photo" role="img" aria-label={t('photoPlaceholder')}>
          <span aria-hidden="true">{t('photoPlaceholder')}</span>
        </div>
        <div className="about-text">
          <SectionHead num="04" eyebrow={t('eyebrow')} title={t('title')} id="about-title" align="start" />
          <blockquote className="about-quote">{t('quote')}</blockquote>
          <p>{t('p1')}</p>
          <p>{t('p2')}</p>
          <p className="about-close">{t('p3')}</p>
        </div>
      </div>
    </section>
  );
}
