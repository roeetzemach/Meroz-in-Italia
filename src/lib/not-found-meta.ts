import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';

// Title for the translated 404. Set by the routes that end in notFound(),
// because not-found.tsx gets no params and must not read request headers.
export async function notFoundMetadata(locale: string): Promise<Metadata> {
  const t = await getTranslations({ locale: locale === 'en' ? 'en' : 'he', namespace: 'notFound' });
  return { title: `${t('metaTitle')} | Meroz in Italia`, robots: { index: false, follow: true } };
}
