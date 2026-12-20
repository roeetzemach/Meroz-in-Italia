import { getTranslations } from 'next-intl/server';
import { EMAIL, INSTAGRAM_URL, PHONE_TEL } from '@/lib/contact';

// Structured data for the homepage, built from the same strings as the visible
// text (BRIEF: structured data must match what visitors see). Mapping from
// content/ai-search/fact-sheet.*.md. No rating or review markup: Google does
// not show stars for reviews a business publishes about itself. No prices.
export const SITE_URL = 'https://www.merozinitalia.com';

type Service = { id: string; title: string; desc: string };
type FaqItem = { q: string; a: string };

export async function homeJsonLd(locale: string) {
  const biz = await getTranslations({ locale, namespace: 'business' });
  const svc = await getTranslations({ locale, namespace: 'home.services' });
  const faq = await getTranslations({ locale, namespace: 'home.faq' });
  const home = `${SITE_URL}/${locale}`;
  const org = `${SITE_URL}/#organization`;

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': org,
        name: biz('name'),
        alternateName: ['מרוז באיטליה', 'Meroz In Toscana'],
        url: SITE_URL,
        logo: `${SITE_URL}/logo.png`,
        description: biz('description'),
        email: EMAIL,
        sameAs: [INSTAGRAM_URL],
        contactPoint: { '@type': 'ContactPoint', contactType: 'customer service', email: EMAIL, telephone: PHONE_TEL, availableLanguage: ['he', 'en'] },
        founder: { '@type': 'Person', '@id': `${SITE_URL}/#founder`, name: biz('founder') },
      },
      {
        '@type': 'WebSite',
        '@id': `${SITE_URL}/#website`,
        url: SITE_URL,
        name: biz('name'),
        inLanguage: ['he', 'en'],
        publisher: { '@id': org },
      },
      ...(svc.raw('items') as Service[]).map((s) => ({
        '@type': 'Service',
        '@id': `${home}#service-${s.id}`,
        name: s.title,
        description: s.desc,
        serviceType: 'Trip planning',
        provider: { '@id': org },
        url: `${home}#services`,
      })),
      {
        '@type': 'FAQPage',
        '@id': `${home}#faq`,
        inLanguage: locale,
        mainEntity: (faq.raw('items') as FaqItem[]).map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a },
        })),
      },
    ],
  };
}

// Safe to place inside <script>: no "</script>" or HTML comment can break out.
export function jsonLdString(data: unknown) {
  return JSON.stringify(data).replace(/</g, '\\u003c');
}
