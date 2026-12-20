import Image from 'next/image';
import type { ReactNode } from 'react';

// Shell of the small auth screens (artboard "איפוס סיסמה"): a slim header with the
// logo and the language link, and one white card on cream.
export default function AuthCardPage({ locale, altHref, altLabel, altAria, homeLabel, skipLabel, children }: {
  locale: string; altHref: string; altLabel: string; altAria: string; homeLabel: string; skipLabel: string; children: ReactNode;
}) {
  const alt = locale === 'he' ? 'en' : 'he';
  return (
    <div className="authc-page">
      <a href="#main" className="skip-link">{skipLabel}</a>
      <header className="authc-header">
        <a href={`/${locale}`} className="brand" aria-label={homeLabel}>
          <Image src="/logo.png" alt="" width={44} height={44} className="brand-logo" />
          <span className="brand-text" aria-hidden="true"><span className="brand-name">Meroz</span>{' '}<span className="brand-italia" lang="it">In Italia</span></span>
        </a>
        <a href={altHref} hrefLang={alt} lang={alt} className="header-link header-lang" aria-label={altAria}>{altLabel}</a>
      </header>
      <main id="main" className="authc-main">
        <div className="authc-card">{children}</div>
      </main>
    </div>
  );
}
