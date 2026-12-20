import { test, expect } from '@playwright/test';
import he from '../src/messages/he.json' with { type: 'json' };
import en from '../src/messages/en.json' with { type: 'json' };

const messages = { he, en } as const;
// Against a real deployment a valid submission would write a row: only run it locally (dry run).
const remote = Boolean(process.env.BASE_URL);

for (const locale of ['he', 'en'] as const) {
  const t = messages[locale].home.callback;

  test.describe(`call-back form ${locale}`, () => {
    test('fields are labelled and the privacy notice links to the policy', async ({ page }) => {
      await page.goto(`/${locale}`);
      const form = page.locator('form.callback-form');
      await expect(form.getByLabel(t.nameLabel)).toHaveAttribute('autocomplete', 'name');
      await expect(form.getByLabel(t.phoneLabel)).toHaveAttribute('autocomplete', 'tel');
      await expect(form.getByLabel(t.serviceLabel)).toBeVisible();
      await expect(form.locator(`.callback-privacy a[href="/${locale}/privacy"]`)).toHaveCount(1);
      await expect(form.getByRole('button', { name: t.submit })).toBeVisible();
    });

    test('empty submit shows both field errors', async ({ page }) => {
      await page.goto(`/${locale}`);
      const form = page.locator('form.callback-form');
      await form.getByRole('button', { name: t.submit }).click();
      await expect(form.getByText(t.nameRequired)).toBeVisible();
      await expect(form.getByText(t.phoneRequired)).toBeVisible();
      await expect(form.getByLabel(t.nameLabel)).toHaveAttribute('aria-invalid', 'true');
    });

    test('short phone number is rejected and the typed name is kept', async ({ page }) => {
      await page.goto(`/${locale}`);
      const form = page.locator('form.callback-form');
      await form.getByLabel(t.nameLabel).fill('Test Person');
      await form.getByLabel(t.phoneLabel).fill('12345');
      await form.getByRole('button', { name: t.submit }).click();
      await expect(form.getByText(t.phoneInvalid)).toBeVisible();
      await expect(form.getByLabel(t.nameLabel)).toHaveValue('Test Person');
    });

    test('valid submit lands on the thank-you page (dry run)', async ({ page }) => {
      test.skip(remote, 'writes a row on a real deployment');
      await page.goto(`/${locale}`);
      const form = page.locator('form.callback-form');
      await form.getByLabel(t.nameLabel).fill('Test Person');
      await form.getByLabel(t.phoneLabel).fill('050-123 4567');
      await form.getByLabel(t.serviceLabel).selectOption('consultation');
      await form.getByRole('button', { name: t.submit }).click();
      await expect(page).toHaveURL(new RegExp(`/${locale}/callback/thanks$`));
      await expect(page.getByRole('heading', { level: 1 })).toHaveText(t.successTitle);
    });

    test('works with JavaScript off', async ({ browser }) => {
      test.skip(remote, 'writes a row on a real deployment');
      const ctx = await browser.newContext({ javaScriptEnabled: false });
      const page = await ctx.newPage();
      await page.goto(`/${locale}`);
      const form = page.locator('form.callback-form');
      await form.getByRole('button', { name: t.submit }).click();
      await expect(page.getByText(t.phoneRequired)).toBeVisible();
      await page.locator('form.callback-form').getByLabel(t.nameLabel).fill('Test Person');
      await page.locator('form.callback-form').getByLabel(t.phoneLabel).fill('+39 351 000 0000');
      await page.locator('form.callback-form').getByRole('button', { name: t.submit }).click();
      await expect(page).toHaveURL(new RegExp(`/${locale}/callback/thanks$`));
      await ctx.close();
    });
  });
}
