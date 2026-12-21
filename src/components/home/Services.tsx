import Link from 'next/link';
import { getTranslations } from 'next-intl/server';
import SectionHead from './SectionHead';
import { CheckIcon } from './icons';

type Item = { id: string; badge: string; title: string; desc: string; includes: string[]; payment: string; cta: string };

export default async function Services({ locale }: { locale: string }) {
  const t = await getTranslations('home.services');
  const items = t.raw('items') as Item[];
  return (
    <section id="services" className="band band-white" aria-labelledby="services-title">
      <div className="container stack">
        <SectionHead num="02" eyebrow={t('eyebrow')} title={t('title')} intro={t('intro')} id="services-title" />
        <div className="services-grid">
          {items.map((s, i) => (
            <article key={s.id} data-service={s.id} className={`service-card${i === 0 ? ' service-card-featured' : ''}`} aria-labelledby={`svc-${s.id}`}>
              <span className="service-badge">{s.badge}</span>
              <h3 id={`svc-${s.id}`} className="service-title">{s.title}</h3>
              <p className="service-desc">{s.desc}</p>
              <ul className="service-list" role="list">
                {s.includes.map((inc) => (
                  <li key={inc}><CheckIcon className="service-check" /><span>{inc}</span></li>
                ))}
              </ul>
              <p className="service-payment"><strong>{t('paymentLabel')}</strong> {s.payment}</p>
              <Link href={`/${locale}/auth/register?service=${s.id}`} className={`btn btn-block ${i === 0 ? 'btn-cream' : 'btn-burgundy'}`}>
                {s.cta}
              </Link>
            </article>
          ))}
        </div>
        <p className="services-addons"><strong>{t('addonsLabel')}</strong> {t('addons')}</p>
      </div>
    </section>
  );
}
