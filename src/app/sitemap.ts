import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/jsonld';
import { LEGAL_DOCS, loadLegal } from '@/lib/legal';

// Indexable public pages only, each with its he/en alternates. Legal pages join
// once their text is approved (until then they are noindex). Auth pages, the
// client area and result pages stay out (content/seo, URL structure).
export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ['', '/reviews', ...LEGAL_DOCS.filter((d) => loadLegal(d, 'he').status === 'approved').map((d) => `/${d}`)];
  return paths.flatMap((p) =>
    (['he', 'en'] as const).map((locale) => ({
      url: `${SITE_URL}/${locale}${p}`,
      alternates: { languages: { he: `${SITE_URL}/he${p}`, en: `${SITE_URL}/en${p}`, 'x-default': `${SITE_URL}/he${p}` } },
    })),
  );
}
