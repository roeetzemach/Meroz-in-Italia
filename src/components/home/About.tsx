import Image from 'next/image';
import { getTranslations } from 'next-intl/server';
import SectionHead from './SectionHead';

export default async function About() {
  const t = await getTranslations('home.about');
  return (
    <section id="about" className="band band-white" aria-labelledby="about-title">
      <div className="container about">
        <div className="about-photo">
          <Image src="/images/roy-meroz.jpg" alt={t('photoAlt')} width={1200} height={1600}
            sizes="(max-width: 760px) 90vw, 420px" className="about-photo-img" />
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
