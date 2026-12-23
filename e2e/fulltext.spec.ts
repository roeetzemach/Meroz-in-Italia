import { test, expect } from '@playwright/test';
import he from '../src/messages/he.json' with { type: 'json' };
import en from '../src/messages/en.json' with { type: 'json' };

// Every public page must carry its complete text in the first HTML response,
// for crawlers and agents that do not run JavaScript (BRIEF, "Machines as an
// audience"). Compares the plain HTTP response with the rendered page.
const PAGES = ['', '/reviews', '/privacy', '/terms', '/accessibility', '/callback/thanks', '/cancel', '/cancel/sent'];
const messages = { he, en } as const;

const decode = (s: string) =>
  s.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#x27;|&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&nbsp;/g, ' ');
const norm = (s: string) => s.replace(/\s+/g, ' ').trim();

for (const locale of ['he', 'en'] as const) {
  for (const path of PAGES) {
    test(`${locale}${path || '/'}: all visible text is in the server HTML`, async ({ page, request }) => {
      const raw = await (await request.get(`/${locale}${path}`)).text();
      const body = raw.slice(raw.indexOf('<body'));
      const plain = norm(decode(body.replace(/<script[\s\S]*?<\/script>/g, ' ').replace(/<style[\s\S]*?<\/style>/g, ' ').replace(/<[^>]+>/g, ' ')));

      await page.goto(`/${locale}${path}`);
      // Open every <details> so collapsed FAQ answers count as page text too.
      await page.evaluate(() => document.querySelectorAll('details').forEach((d) => (d.open = true)));
      const chunks: string[] = await page.evaluate(() => {
        const out: string[] = [];
        const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
        for (let n = walker.nextNode(); n; n = walker.nextNode()) {
          const el = n.parentElement;
          if (!el || el.closest('script,style,noscript,[aria-hidden="true"]')) continue;
          const t = (n.textContent ?? '').replace(/\s+/g, ' ').trim();
          if (t.length >= 3) out.push(t);
        }
        return out;
      });
      expect(chunks.length).toBeGreaterThan(2);
      const missing = chunks.filter((c) => !plain.includes(c));
      expect(missing, `text only after JavaScript: ${missing.slice(0, 5).join(' | ')}`).toEqual([]);

      // Nothing waits invisible for a scroll or observer to reveal it.
      const hidden = await page.evaluate(() =>
        [...document.querySelectorAll('main *')].filter((e) => e.textContent?.trim() && getComputedStyle(e).opacity === '0').length);
      expect(hidden).toBe(0);
    });
  }

  test(`${locale}: every FAQ answer and every review is in the server HTML`, async ({ request }) => {
    const m = messages[locale].home as unknown as {
      faq: { items: { q: string; a: string }[] };
      reviews: { items: { quote: string }[] };
    };
    const home = decode(await (await request.get(`/${locale}`)).text());
    for (const f of m.faq.items) expect(home).toContain(f.a.slice(0, 40));
    const reviews = decode(await (await request.get(`/${locale}/reviews`)).text());
    for (const r of m.reviews.items) expect(reviews).toContain(r.quote.slice(0, 40));
  });
}
