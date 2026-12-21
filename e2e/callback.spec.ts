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
      const country = form.getByLabel(t.countryLabel);
      await expect(country).toHaveValue('IL');
      await expect(country.locator('option')).toHaveText([`${t.countries.IL} \u2066+972\u2069`, `${t.countries.IT} \u2066+39\u2069`, `${t.countries.US} \u2066+1\u2069`]);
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

    test('the picked country is kept after an error', async ({ page }) => {
      await page.goto(`/${locale}`);
      const form = page.locator('form.callback-form');
      await form.getByLabel(t.countryLabel).selectOption('US');
      await form.getByLabel(t.serviceLabel).selectOption('consultation');
      await form.getByLabel(t.phoneLabel).fill('555');
      await form.getByRole('button', { name: t.submit }).click();
      await expect(form.getByText(t.phoneInvalid)).toBeVisible();
      await expect(form.getByLabel(t.countryLabel)).toHaveValue('US');
      await expect(form.getByLabel(t.serviceLabel)).toHaveValue('consultation');
    });

    test('valid submit lands on the thank-you page (dry run)', async ({ page }) => {
      test.skip(remote, 'writes a row on a real deployment');
      await page.goto(`/${locale}`);
      const form = page.locator('form.callback-form');
      await form.getByLabel(t.nameLabel).fill('Test Person');
      await form.getByLabel(t.phoneLabel).fill('050-123 4567');
      await form.getByLabel(t.serviceLabel).selectOption('consultation');
      await expect(form.getByLabel(t.timeLabel)).toHaveValue('any');
      await form.getByLabel(t.timeLabel).selectOption('evening');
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
      await page.locator('form.callback-form').getByLabel(t.countryLabel).selectOption('IT');
      await page.locator('form.callback-form').getByLabel(t.phoneLabel).fill('351 000 0000');
      await page.locator('form.callback-form').getByRole('button', { name: t.submit }).click();
      await expect(page).toHaveURL(new RegExp(`/${locale}/callback/thanks$`));
      await ctx.close();
    });
  });

  test(`services ${locale}: full planning in the middle on wide screens, first on phones`, async ({ page }, info) => {
    await page.goto(`/${locale}`);
    const x = async (id: string) => (await page.locator(`.service-card[data-service="${id}"]`).boundingBox())!;
    const full = await x('full_planning'), consult = await x('consultation'), existing = await x('existing_trip');
    if (info.project.name === 'desktop-1280') {
      // Hebrew: consultation on the left, existing trip on the right; English mirrors it.
      const [left, right] = locale === 'he' ? [consult, existing] : [existing, consult];
      expect(left.x).toBeLessThan(full.x);
      expect(full.x).toBeLessThan(right.x);
    } else {
      expect(full.y).toBeLessThan(consult.y);
      expect(consult.y).toBeLessThan(existing.y);
    }
  });
}
