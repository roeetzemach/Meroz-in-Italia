import { test, expect } from '@playwright/test';
import he from '../src/messages/he.json' with { type: 'json' };
import en from '../src/messages/en.json' with { type: 'json' };

const messages = { he, en } as const;
const AMOUNT = /(€\s?\d|\d\s?€|₪\s?\d|\d\s?₪|\d+\s?(EUR|ILS|NIS)\b|\d+\s?(יורו|ש"ח|שקל))/;

for (const locale of ['he', 'en'] as const) {
  const home = messages[locale].home;

  test.describe(`home ${locale}`, () => {
    test('server HTML holds all visible text, without JavaScript', async ({ request }) => {
      const res = await request.get(`/${locale}`);
      expect(res.status()).toBe(200);
      const html = (await res.text()).replace(/&#x27;|&#39;/g, "'").replace(/&quot;/g, '"').replace(/&amp;/g, '&');
      const must: string[] = [
        home.hero.line1, home.hero.sub, home.why.title, home.services.title, home.how.title,
        home.about.p1, home.reviews.title, home.faq.title, home.contact.title,
        ...home.services.items.flatMap((s) => [s.title, s.payment, ...s.includes]),
        ...home.how.steps.map((s) => s.text),
        ...home.reviews.items.filter((r) => 'excerpt' in r).map((r) => (r as { excerpt: string }).excerpt),
        ...home.faq.items.flatMap((f) => [f.q, f.a]),
      ];
      const missing = must.filter((s) => !html.includes(s));
      expect(missing).toEqual([]);
    });

    test('no text is hidden at opacity 0, with JavaScript off', async ({ browser }) => {
      const ctx = await browser.newContext({ javaScriptEnabled: false });
      const page = await ctx.newPage();
      await page.goto(`/${locale}`);
      const hidden = await page.evaluate(() =>
        [...document.querySelectorAll('body *')].filter((e) => e.textContent?.trim() && getComputedStyle(e).opacity === '0').length);
      expect(hidden).toBe(0);
      await expect(page.locator('h1')).toBeVisible();
      await ctx.close();
    });

    test('no price amount on the page', async ({ page }) => {
      await page.goto(`/${locale}`);
      const text = await page.locator('body').innerText();
      expect(text).not.toMatch(AMOUNT);
    });

    test('one h1, sections reachable from the header nav', async ({ page }) => {
      await page.goto(`/${locale}`);
      await expect(page.locator('h1')).toHaveCount(1);
      for (const id of ['services', 'how', 'about', 'reviews', 'faq']) {
        await expect(page.locator(`header nav a[href="/${locale}#${id}"]`)).toHaveCount(1);
        await expect(page.locator(`#${id}`)).toHaveCount(1);
      }
    });

    test('reviews link opens a page with every review in full, in the server HTML', async ({ page, request }) => {
      await page.goto(`/${locale}`);
      await page.locator(`#reviews a[href="/${locale}/reviews"]`).click();
      await expect(page).toHaveURL(new RegExp(`/${locale}/reviews$`));
      await expect(page.locator('h1')).toHaveText(home.reviews.title);
      await expect(page.locator('.review-card')).toHaveCount(home.reviews.items.length);
      const html = (await (await request.get(`/${locale}/reviews`)).text()).replace(/&#x27;|&#39;/g, "'").replace(/&quot;/g, '"').replace(/&amp;/g, '&');
      expect(home.reviews.items.filter((r) => !html.includes(r.quote)).map((r) => r.author)).toEqual([]);
    });
  });
}
