import { getTranslations } from 'next-intl/server';
import { EMAIL, INSTAGRAM_HANDLE, INSTAGRAM_URL, PHONE_DISPLAY, PHONE_TEL, whatsappLink } from '@/lib/contact';
import SectionHead from './SectionHead';
import { WhatsAppIcon } from './icons';
import CallbackForm from './CallbackForm';

export default async function Contact({ locale }: { locale: string }) {
  const t = await getTranslations('home.contact');
  const svc = await getTranslations('home.services');
  const services = (svc.raw('items') as { id: string; title: string }[]).map(({ id, title }) => ({ id, title }));
  return (
    <section id="contact" className="band band-green" aria-labelledby="contact-title">
      <div className="container contact">
        <div className="contact-text">
          <SectionHead num="07" eyebrow={t('eyebrow')} title={t('title')} id="contact-title" align="start" tone="dark" />
          <p className="contact-sub">{t('sub')}</p>
          <a href={whatsappLink(t('waMsg'))} className="btn btn-cream btn-lg contact-wa">
            <WhatsAppIcon /> {t('whatsapp')}
          </a>
          <ul className="contact-details" role="list">
            <li><span>{t('phone')}:</span> <a href={`tel:${PHONE_TEL}`} dir="ltr">{PHONE_DISPLAY}</a></li>
            <li><span>{t('email')}:</span> <a href={`mailto:${EMAIL}`} dir="ltr">{EMAIL}</a></li>
            <li><span>{t('instagram')}:</span> <a href={INSTAGRAM_URL} dir="ltr">{INSTAGRAM_HANDLE}</a></li>
          </ul>
        </div>
        <CallbackForm locale={locale} services={services} />
      </div>
    </section>
  );
}
