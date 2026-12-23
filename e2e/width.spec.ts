import { test, expect } from '@playwright/test';

// No page scrolls sideways on a narrow phone (bug found 2026-12-23: the call-back
// form was wider than the screen at 360-390px). 320px is WCAG 1.4.10. body hides
// its overflow, so the elements themselves are measured too.
const PAGES = ['', '/reviews', '/privacy', '/terms', '/accessibility', '/cancel', '/auth/login', '/auth/register', '/auth/forgot-password'];

for (const locale of ['he', 'en'] as const) {
  test(`${locale}: nothing is wider than the screen at 320, 360 and 390px`, async ({ browser }, info) => {
    test.skip(info.project.name.startsWith('desktop'), 'narrow screens only');
    test.setTimeout(90_000);
    const bad: string[] = [];
    for (const width of [320, 360, 390]) {
      const ctx = await browser.newContext({ viewport: { width, height: 800 } });
      const page = await ctx.newPage();
      for (const p of PAGES) {
        await page.goto(`/${locale}${p}`);
        const wide = await page.evaluate((w) => {
          const out: string[] = [];
          if (document.documentElement.scrollWidth > w) out.push(`page ${document.documentElement.scrollWidth}`);
          for (const el of document.querySelectorAll('main *, footer *, header *')) {
            if (el.closest('.legal-table-wrap, .sr-only, .skip-link, .hero, [aria-hidden="true"], nav.legal-tabs, header nav')) continue;
            const r = el.getBoundingClientRect();
            if (r.width && (r.right > w + 1 || r.left < -1)) out.push(`${el.tagName}.${el.className} ${Math.round(r.left)}..${Math.round(r.right)}`);
          }
          return out.slice(0, 3);
        }, width);
        if (wide.length) bad.push(`${width} /${locale}${p}: ${wide.join(' | ')}`);
      }
      await ctx.close();
    }
    expect(bad).toEqual([]);
  });
}
