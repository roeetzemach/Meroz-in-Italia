import { test, expect } from '@playwright/test';
import he from '../src/messages/he.json' with { type: 'json' };
import en from '../src/messages/en.json' with { type: 'json' };

const messages = { he, en } as const;
const remote = Boolean(process.env.BASE_URL);

for (const locale of ['he', 'en'] as const) {
  const nf = messages[locale].notFound;
  for (const path of ['no-such-page', 'a/b/c']) {
    test(`${locale}/${path}: translated 404 with status 404`, async ({ page, request }) => {
      const res = await request.get(`/${locale}/${path}`);
      expect(res.status()).toBe(404);
      // The 404 text is drawn by JavaScript (known gap, see [...rest]/page.tsx); the
      // status is what crawlers rely on.
      await page.goto(`/${locale}/${path}`);
      await expect(page.getByRole('heading', { level: 1 })).toHaveText(nf.title);
      await expect(page).toHaveTitle(new RegExp(nf.metaTitle));
      await expect(page.locator('html')).toHaveAttribute('lang', locale);
      await expect(page.locator(`main a[href="/${locale}"]`)).toHaveText(nf.home);
      await expect(page.locator('main a[href^="https://wa.me/"]')).toHaveCount(1);
    });
  }

  test(`${locale}: a page that fails shows the error page, never the error text`, async ({ page }) => {
    test.skip(remote, 'the failing test route exists only in local runs');
    const er = messages[locale].error;
    await page.goto(`/${locale}/qa-error`);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(er.title);
    await expect(page.getByRole('button', { name: er.retry })).toBeVisible();
    await expect(page.locator('body')).not.toContainText('intentional test failure');
  });
}

test('the test-only failing route is a plain 404 when not in a test run', async ({ request }) => {
  test.skip(!remote, 'only meaningful against a deployment');
  expect((await request.get('/he/qa-error')).status()).toBe(404);
});
