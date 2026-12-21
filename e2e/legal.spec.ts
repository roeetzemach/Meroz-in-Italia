import { test, expect } from '@playwright/test';
import { readFileSync } from 'node:fs';

const docs = ['privacy', 'terms', 'accessibility'] as const;

function headingsOf(doc: string, locale: string) {
  const raw = readFileSync(`content/legal/${doc}.${locale}.md`, 'utf8');
  const out: string[] = [];
  for (const l of raw.split('\n')) {
    if (/^##\s+(שאלות פתוחות|open questions)/i.test(l)) break;
    if (/^##\s/.test(l)) out.push(l.replace(/^##\s+/, '').replace(/\*\*/g, '').trim());
  }
  return out;
}

for (const locale of ['he', 'en'] as const) {
  for (const doc of docs) {
    test(`${locale}/${doc}: every section is in the server HTML, notes are not`, async ({ request }) => {
      const res = await request.get(`/${locale}/${doc}`);
      expect(res.status()).toBe(200);
      const html = (await res.text()).replace(/&quot;/g, '"').replace(/&#x27;|&#39;/g, "'").replace(/&amp;/g, '&');
      const missing = headingsOf(doc, locale).filter((h) => !html.includes(h));
      expect(missing).toEqual([]);
      // Builder notes and open questions never reach the page.
      expect(html).not.toMatch(/open questions:|שאלות פתוחות|Notes for the builder|הערות לבונה|status: draft/i);
    });

    test(`${locale}/${doc}: draft is marked, not indexed, placeholders are highlighted`, async ({ page }) => {
      await page.goto(`/${locale}/${doc}`);
      await expect(page.locator('h1')).toHaveCount(1);
      await expect(page.locator('[data-placeholder="legal-draft"]')).toBeVisible();
      await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', /noindex/);
      await expect(page.locator(`.legal-tabs a[aria-current="page"][href="/${locale}/${doc}"]`)).toHaveCount(1);
      // Every square-bracket placeholder sits in a <mark>, none is loose text.
      const loose = await page.locator('.legal-article').evaluate((el) => {
        const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
        const bad: string[] = [];
        for (let n = walker.nextNode(); n; n = walker.nextNode()) {
          if (/\[[^\]]+\]/.test(n.textContent ?? '') && !(n.parentElement?.closest('mark.placeholder'))) bad.push(n.textContent!.slice(0, 60));
        }
        return bad;
      });
      expect(loose).toEqual([]);
    });
  }

  test(`${locale}: footer links to all three legal pages from the homepage`, async ({ page }) => {
    await page.goto(`/${locale}`);
    for (const doc of docs) await expect(page.locator(`footer a[href="/${locale}/${doc}"]`)).toHaveCount(1);
  });

  test(`${locale}: the call-back form's privacy link opens the policy`, async ({ page }) => {
    await page.goto(`/${locale}`);
    await page.locator('.callback-privacy a').click();
    await expect(page).toHaveURL(new RegExp(`/${locale}/privacy$`));
    await expect(page.locator('h1')).toBeVisible();
  });
}

test('an unknown page under a locale is a 404 (legal route)', async ({ request }) => {
  expect((await request.get('/he/no-such-page')).status()).toBe(404);
});

test('he/privacy: last-updated line sits under the title and phone numbers read left to right', async ({ page }) => {
  await page.goto('/he/privacy');
  await expect(page.locator('.legal-meta')).toContainText('עודכנה לאחרונה');
  // WhatsApp and phone: the Italian number (H18).
  await expect(page.locator('.legal-article span[dir="ltr"]', { hasText: '+39' }).first()).toBeVisible();
  await expect(page.locator('.legal-article', { hasText: '544614060' })).toHaveCount(0);
});
