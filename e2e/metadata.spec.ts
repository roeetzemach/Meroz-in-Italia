import { test, expect } from '@playwright/test';
import seo from '../src/lib/seo-data.json' with { type: 'json' };

// Per-locale metadata from content/seo: title, description, canonical on the
// www host, hreflang, Open Graph, icons; sitemap and robots point at each other.
const SITE = 'https://www.merozinitalia.com';
const PAGES = [
  { key: 'home', path: '', index: true },
  { key: 'reviews', path: '/reviews', index: true },
  { key: 'privacy', path: '/privacy', index: false }, // draft: noindex until approved
  { key: 'login', path: '/auth/login', index: false },
  { key: 'register', path: '/auth/register', index: false },
] as const;

for (const locale of ['he', 'en'] as const) {
  for (const p of PAGES) {
    test(`${locale}${p.path || '/'}: metadata`, async ({ page }) => {
      const m = (seo[locale].pages as Record<string, { title: string; description: string; ogTitle: string }>)[p.key];
      await page.goto(`/${locale}${p.path}`);
      await expect(page).toHaveTitle(m.title);
      await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', `${SITE}/${locale}${p.path}`);
      await expect(page.locator('meta[property="og:title"]')).toHaveAttribute('content', m.ogTitle);
      await expect(page.locator('meta[property="og:image"]').first()).toHaveAttribute('content', `${SITE}/og.jpg`);
      await expect(page.locator('meta[property="og:locale"]')).toHaveAttribute('content', locale === 'he' ? 'he_IL' : 'en_US');
      // Favicon set B: .ico, SVG and the Apple icon, plus the manifest; no PNG cut from the logo.
      await expect(page.locator('link[rel="icon"][href*="favicon.ico"]')).toHaveCount(1);
      await expect(page.locator('link[rel="icon"][type="image/svg+xml"]')).toHaveCount(1);
      await expect(page.locator('link[rel="apple-touch-icon"]')).toHaveCount(1);
      await expect(page.locator('link[rel="manifest"]')).toHaveAttribute('href', '/manifest.webmanifest');
      await expect(page.locator('link[rel="icon"][href*="logo"]')).toHaveCount(0);
      const robots = await page.locator('meta[name="robots"]').getAttribute('content');
      if (p.index) {
        expect(robots).toMatch(/^index/);
        await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', m.description);
        for (const [hl, href] of [['he', `/he${p.path}`], ['en', `/en${p.path}`], ['x-default', `/he${p.path}`]]) {
          await expect(page.locator(`link[rel="alternate"][hreflang="${hl}"]`)).toHaveAttribute('href', `${SITE}${href}`);
        }
      } else {
        expect(robots).toMatch(/noindex/);
      }
      if (p.key === 'register') await expect(page.locator('meta[name="description"]')).toHaveCount(0);
    });
  }
}

test('sitemap lists the indexable pages in both languages, nothing private', async ({ request }) => {
  const res = await request.get('/sitemap.xml');
  expect(res.status()).toBe(200);
  const xml = await res.text();
  for (const u of ['/he', '/en', '/he/reviews', '/en/reviews']) expect(xml).toContain(`<loc>${SITE}${u}</loc>`);
  expect(xml).toMatch(/hreflang="x-default"/);
  expect(xml).not.toMatch(/auth|dashboard|qa-|callback/);
  const robots = await (await request.get('/robots.txt')).text();
  expect(robots).toContain(`Sitemap: ${SITE}/sitemap.xml`);
});

test('every page carries a title', async ({ page }) => {
  for (const u of ['/he/callback/thanks', '/en/auth/forgot-password', '/he/auth/reset-password', '/en/auth/confirm?token_hash=x&type=email', '/he/no-such-page']) {
    await page.goto(u);
    await expect(page, u).toHaveTitle(/\S+ \| Meroz in Italia$/);
  }
});

test('web manifest lists the favicon set B icons and theme colour', async ({ request }) => {
  const res = await request.get('/manifest.webmanifest');
  expect(res.status()).toBe(200);
  const m = await res.json();
  expect(m.theme_color).toBe('#7A2D35');
  expect(m.icons.map((i: { src: string }) => i.src)).toEqual(['/icons/icon-192.png', '/icons/icon-512.png', '/icons/icon-maskable-512.png']);
  for (const i of m.icons) expect((await request.get(i.src)).status()).toBe(200);
});
