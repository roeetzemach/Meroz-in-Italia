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

    test('service CTAs open the call-back form with the service chosen', async ({ page }) => {
      for (const s of services) {
        await page.goto(`/${locale}`);
        const cta = page.locator(`.service-card[data-service="${s}"] a[href="#callback"]`);
        await expect(cta).toHaveCount(1);
        await cta.click();
        await expect(page).toHaveURL(new RegExp(`/${locale}#callback$`));
        await expect(page.locator('#cb-service')).toHaveValue(s);
        await expect(page.locator('#callback-title')).toBeInViewport();
        // The sticky header must not cover the form's title.
        await expect.poll(() => page.evaluate(() =>
          document.querySelector('#callback-title')!.getBoundingClientRect().top - document.querySelector('header')!.getBoundingClientRect().bottom)).toBeGreaterThanOrEqual(0);
      }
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
        const errors = collectConsoleErrors(page);
        const res = await page.goto(`/${locale}/auth/${p}`);
        expect(res?.status()).toBe(200);
        await expect(page.locator('input[type="email"]')).toBeVisible();
        await expect(page.locator('input[type="password"]').first()).toBeVisible();
        await expect(page.locator('button[type="submit"]').first()).toBeVisible();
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
