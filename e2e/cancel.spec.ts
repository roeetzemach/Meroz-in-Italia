import { test, expect } from '@playwright/test';
import he from '../src/messages/he.json' with { type: 'json' };
import en from '../src/messages/en.json' with { type: 'json' };
import { cleanContact, validateCancel } from '../src/lib/cancel';

const messages = { he, en } as const;
const remote = Boolean(process.env.BASE_URL);

for (const locale of ['he', 'en'] as const) {
  const t = messages[locale].cancel;

  test.describe(`cancel a transaction ${locale}`, () => {
    test('every public page links to it', async ({ page }) => {
      for (const p of ['', '/reviews', '/terms', '/privacy', '/accessibility', '/cancel']) {
        await page.goto(`/${locale}${p}`);
        await expect(page.locator(`footer a[href="/${locale}/cancel"]`)).toHaveText(t.link);
      }
    });

    test('empty and wrong details show their own message and keep what was typed', async ({ page }) => {
      await page.goto(`/${locale}/cancel`);
      const submit = page.getByRole('button', { name: t.submit });
      await submit.click();
      await expect(page.getByText(t.nameRequired)).toBeVisible();
      await expect(page.getByText(t.contactRequired)).toBeVisible();
      await page.getByLabel(t.nameLabel).fill('Test Person');
      await page.getByLabel(t.contactLabel).fill('abc');
      await page.getByLabel(t.serviceLabel).selectOption('consultation');
      await submit.click();
      await expect(page.getByText(t.contactInvalid)).toBeVisible();
      await expect(page.getByLabel(t.nameLabel)).toHaveValue('Test Person');
      await expect(page.getByLabel(t.serviceLabel)).toHaveValue('consultation');
    });

    test('a valid notice reaches the confirmation page, with JavaScript off too (dry run)', async ({ browser }) => {
      test.skip(remote, 'writes a row on a real deployment');
      for (const javaScriptEnabled of [true, false]) {
        const ctx = await browser.newContext({ javaScriptEnabled });
        const page = await ctx.newPage();
        await page.goto(`/${locale}/cancel`);
        await page.getByLabel(t.nameLabel).fill('Test Person');
        await page.getByLabel(t.contactLabel).fill('name@example.com');
        await page.getByRole('button', { name: t.submit }).click();
        await expect(page).toHaveURL(new RegExp(`/${locale}/cancel/sent$`));
        await expect(page.getByRole('heading', { level: 1 })).toHaveText(t.successTitle);
        await ctx.close();
      }
    });

    test('the link to the cancellation terms lands on the right section', async ({ page }) => {
      await page.goto(`/${locale}/cancel`);
      await page.getByRole('link', { name: t.termsLink }).click();
      await expect(page.locator('#s6')).toContainText(locale === 'he' ? 'ביטול והחזר' : 'Cancellation and refunds');
    });
  });
}

test('contact accepts an e-mail or a phone number only', () => {
  expect(cleanContact(' Name@Example.com ')).toBe('name@example.com');
  expect(cleanContact('050-123 4567')).toBe('0501234567');
  expect(cleanContact('+39 351 000 0000')).toBe('+393510000000');
  for (const bad of ['', 'abc', '123', 'a@b', '@x.com']) expect(cleanContact(bad)).toBeNull();
});

test('an unknown service is kept as "other", never rejected', () => {
  const r = validateCancel({ name: 'A', contact: 'a@b.co', service: 'zzz', note: '' });
  expect(r).toEqual({ ok: true, value: { name: 'A', contact: 'a@b.co', service: 'other', note: null } });
});
