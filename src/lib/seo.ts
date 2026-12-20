import type { Metadata } from 'next';
import data from '@/lib/seo-data.json';
import { SITE_URL } from '@/lib/jsonld';

// Per-page metadata from content/seo (task 10), through src/lib/seo-data.json.
// Canonical on the www host, hreflang he/en with x-default to Hebrew, Open
// Graph and Twitter share text with one share image.
type PageMeta = { path?: string; robots?: string; title?: string; description?: string; ogTitle?: string; ogDescription?: string };
export type SeoKey = keyof typeof data.he.pages;

export const OG_IMAGE = { url: '/og.jpg', width: 1200, height: 630 };

export function seoMetadata(locale: string, key: SeoKey, opts: { path: string; noindex?: boolean; withDescription?: boolean } ): Metadata {
  const loc = locale === 'en' ? 'en' : 'he';
  const m = (data[loc].pages as Record<string, PageMeta>)[key] ?? {};
  const noindex = opts.noindex ?? /noindex/.test(m.robots ?? '');
  const description = opts.withDescription === false ? undefined : m.description;
  const url = `/${loc}${opts.path}`;
  return {
    title: { absolute: m.title ?? 'Meroz in Italia' },
    description,
    robots: noindex ? { index: false, follow: true } : { index: true, follow: true },
    alternates: {
      canonical: url,
      ...(noindex ? {} : { languages: { he: `/he${opts.path}`, en: `/en${opts.path}`, 'x-default': `/he${opts.path}` } }),
    },
    openGraph: {
      type: 'website',
      siteName: 'Meroz in Italia',
      locale: loc === 'he' ? 'he_IL' : 'en_US',
      alternateLocale: loc === 'he' ? ['en_US'] : ['he_IL'],
      url,
      title: m.ogTitle ?? m.title,
      description: opts.withDescription === false ? undefined : m.ogDescription,
      images: [OG_IMAGE],
    },
    twitter: {
      card: 'summary_large_image',
      title: m.ogTitle ?? m.title,
      description: opts.withDescription === false ? undefined : m.ogDescription,
      images: [OG_IMAGE.url],
    },
  };
}

export { SITE_URL };
