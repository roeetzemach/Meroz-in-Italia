import Image from 'next/image';
import Link from 'next/link';
import { getTranslations } from 'next-intl/server';

type Props = { locale: string; isLoggedIn: boolean; altLocaleHref: string };

export default async function SiteHeader({ locale, isLoggedIn, altLocaleHref }: Props) {
  const t = await getTranslations('home.header');
  const altLocale = locale === 'he' ? 'en' : 'he';
  const sections = ['services', 'how', 'about', 'reviews', 'faq'] as const;

  return (
    <header className="site-header">
      <a href="#main" className="skip-link">{t('skip')}</a>
      <div className="site-header-inner">
        <a href="#top" className="brand" aria-label={t('homeLabel')}>
          <Image src="/logo.png" alt="" width={50} height={50} className="brand-logo" priority />
          <span className="brand-text" aria-hidden="true">
            <span className="brand-name">Meroz</span>
            <span className="brand-italia" lang="it">In Italia</span>
          </span>
        </a>
        <div className="header-actions">
          <a href={altLocaleHref} hrefLang={altLocale} lang={altLocale} className="header-link header-lang" aria-label={t('langSwitchLabel')}>
            {t('langSwitch')}
          </a>
          {isLoggedIn ? (
            <Link href={`/${locale}/dashboard`} className="header-link">{t('myAccount')}</Link>
          ) : (
            <Link href={`/${locale}/auth/login`} className="header-link">{t('login')}</Link>
          )}
          <a href="#contact" className="btn btn-burgundy btn-sm">{t('cta')}</a>
        </div>
        <nav aria-label={t('navLabel')} className="header-nav">
          {sections.map((s) => (
            <a key={s} href={`#${s}`}>{t(`nav.${s}`)}</a>
          ))}
        </nav>
      </div>
    </header>
  );
}
