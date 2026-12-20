import Image from 'next/image';
import { getTranslations } from 'next-intl/server';
import { whatsappLink } from '@/lib/contact';

export default async function Hero() {
  const t = await getTranslations('home.hero');
  return (
    <section className="hero" aria-labelledby="hero-title">
      <Image src="/hero.jpg" alt={t('imageAlt')} fill priority sizes="100vw" className="hero-img" />
      <div className="hero-shade" aria-hidden="true" />
      <div className="hero-content">
        <p className="hero-eyebrow">{t('eyebrow')}</p>
        <h1 id="hero-title" className="hero-title">
          {t('line1')}<br />
          {t('line2')}<br />
          <span className="hero-accent">{t('accent')}</span>
        </h1>
        <p className="hero-sub">{t('sub')}</p>
        <div className="hero-actions">
          <a href="#services" className="btn btn-burgundy btn-lg">{t('ctaPrimary')}</a>
          <a href={whatsappLink(t('waMsg'))} className="btn btn-glass btn-lg">{t('ctaWhatsApp')}</a>
        </div>
        <p className="hero-reassure">{t('reassurance')}</p>
      </div>
    </section>
  );
}
