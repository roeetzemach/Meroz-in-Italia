import { getTranslations } from 'next-intl/server';
import { EMAIL, INSTAGRAM_URL, whatsappLink } from '@/lib/contact';

export default async function SiteFooter({ locale }: { locale: string }) {
  const t = await getTranslations('home.footer');
  const nav = await getTranslations('home.header.nav');
  const contact = await getTranslations('home.contact');
  const legal = await getTranslations('legal.docs');
  const cancel = await getTranslations('cancel');
  const biz = await getTranslations('business');
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div className="footer-cols">
          <div className="footer-brand">
            <span className="footer-brand-name">Meroz <span className="brand-italia" lang="it">In Italia</span></span>
            <span>{t('tagline')}</span>
            {/* The canonical business description (content/ai-search, task 13), word for word. */}
            <p className="footer-about" data-canonical="business-description">{biz('description')}</p>
          </div>
          <nav aria-label={t('siteNav')} className="footer-col">
            <a href={`/${locale}#services`}>{nav('services')}</a>
            <a href={`/${locale}#how`}>{nav('how')}</a>
            <a href={`/${locale}#about`}>{t('about')}</a>
            <a href={`/${locale}/reviews`}>{nav('reviews')}</a>
            <a href={`/${locale}#faq`}>{nav('faq')}</a>
          </nav>
          <nav aria-label={t('contactNav')} className="footer-col">
            <a href={whatsappLink()}>{t('whatsapp')}</a>
            <a href={INSTAGRAM_URL}>{contact('instagram')}</a>
            <a href={`mailto:${EMAIL}`} dir="ltr">{EMAIL}</a>
          </nav>
          <nav aria-label={t('legalNav')} className="footer-col">
            <a href={`/${locale}/privacy`}>{legal('privacy')}</a>
            <a href={`/${locale}/terms`}>{legal('terms')}</a>
            <a href={`/${locale}/accessibility`}>{legal('accessibility')}</a>
            {/* Required on the site: Consumer Protection Law s.14ט. */}
            <a href={`/${locale}/cancel`}>{cancel('link')}</a>
          </nav>
        </div>
        <p className="footer-copy">{t('copyright', { year })}</p>
      </div>
    </footer>
  );
}
