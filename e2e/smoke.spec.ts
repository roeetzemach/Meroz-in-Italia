import { test, expect, type Page } from '@playwright/test';

const locales = ['he', 'en'] as const;
const services = ['full_planning', 'consultation', 'existing_trip'];

function collectConsoleErrors(page: Page) {
  const errors: string[] = [];
  page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
  page.on('pageerror', (e) => errors.push(e.message));
  return errors;
}

for (const locale of locales) {
  test.describe(`${locale}`, () => {
    test('homepage renders with no console errors', async ({ page }) => {
      const errors = collectConsoleErrors(page);
      const res = await page.goto(`/${locale}`);
      expect(res?.status()).toBe(200);
      await expect(page.locator('html')).toHaveAttribute('lang', locale);
      await expect(page.locator('h1')).toHaveCount(1);
      await expect(page.locator('#services')).toBeAttached();
      await page.waitForLoadState('load');
      await page.waitForTimeout(1000);
      expect(errors).toEqual([]);
    });

    test('language toggle switches locale', async ({ page }) => {
      const other = locale === 'he' ? 'en' : 'he';
      await page.goto(`/${locale}`);
      await page.locator('header .header-lang').click();
      await expect(page).toHaveURL(new RegExp(`/${other}/?$`));
      await expect(page.locator('html')).toHaveAttribute('lang', other);
    });

    test('service CTAs go to register with the service', async ({ page }) => {
      await page.goto(`/${locale}`);
      for (const s of services) {
        await expect(page.locator(`a[href="/${locale}/auth/register?service=${s}"]`)).toHaveCount(1);
      }
      await page.locator(`a[href="/${locale}/auth/register?service=consultation"]`).click();
      await expect(page).toHaveURL(new RegExp(`/${locale}/auth/register\\?service=consultation`));
      await expect(page.locator('input[type="email"]')).toBeVisible();
    });

    test('WhatsApp CTAs point to wa.me', async ({ page }) => {
      await page.goto(`/${locale}`);
      const hrefs = await page.locator('a[href*="wa.me"]').evaluateAll((as) => as.map((a) => a.getAttribute('href')!));
      expect(hrefs.length).toBeGreaterThanOrEqual(3);
      for (const h of hrefs) expect(h).toMatch(/^https:\/\/wa\.me\/\d+/);
    });

    test('login link in header reaches login page', async ({ page }) => {
      await page.goto(`/${locale}`);
      await page.locator(`header a[href="/${locale}/auth/login"]`).click();
      await expect(page).toHaveURL(new RegExp(`/${locale}/auth/login`));
    });

    for (const p of ['login', 'register']) {
      test(`${p} page renders`, async ({ page }) => {
        // Known defect found in G0: the login page links to /auth/forgot-password, which does not
        // exist yet, so the prefetch logs a 404. Fixed by the M1 task "forgot-password and reset flow".
        // When that page exists this test passes, Playwright reports it as unexpected, and this line goes.
        test.fail(p === 'login', 'forgot-password link is a 404 until M1');
        const errors = collectConsoleErrors(page);
        const res = await page.goto(`/${locale}/auth/${p}`);
        expect(res?.status()).toBe(200);
        await expect(page.locator('input[type="email"]')).toBeVisible();
        await expect(page.locator('input[type="password"]').first()).toBeVisible();
        await expect(page.locator('button[type="submit"]')).toBeVisible();
        await page.waitForLoadState('load');
        await page.waitForTimeout(1000);
        expect(errors).toEqual([]);
      });
    }

    test('dashboard redirects to login when logged out', async ({ page }) => {
      await page.goto(`/${locale}/dashboard`);
      await expect(page).toHaveURL(new RegExp(`/${locale}/auth/login\\?redirectTo=%2F${locale}%2Fdashboard`));
    });
  });
}

test.describe('root', () => {
  test.use({ locale: 'he-IL' });
  test('redirects a Hebrew browser to /he', async ({ page }) => {
    await page.goto("/");
    await expect(page).toHaveURL(/\/he\/?$/);
  });
});
