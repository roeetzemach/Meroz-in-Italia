import { test, expect } from '@playwright/test';
import { safeNext } from '../src/lib/auth-links';
import he from '../src/messages/he.json' with { type: 'json' };
import en from '../src/messages/en.json' with { type: 'json' };

const messages = { he, en } as const;
const remote = Boolean(process.env.BASE_URL);

for (const locale of ['he', 'en'] as const) {
  const f = messages[locale].auth.forgot;
  const r = messages[locale].auth.reset;

  test.describe(`password reset ${locale}`, () => {
    test('login links to the forgot-password page, which renders without errors', async ({ page }) => {
      const errors: string[] = [];
      page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
      await page.goto(`/${locale}/auth/login`);
      await page.locator(`a[href="/${locale}/auth/forgot-password"]`).click();
      await expect(page).toHaveURL(new RegExp(`/${locale}/auth/forgot-password$`));
      await expect(page.getByRole('heading', { level: 1 })).toHaveText(f.title);
      await expect(page.getByLabel(f.emailLabel)).toHaveAttribute('autocomplete', 'email');
      await page.waitForTimeout(500);
      expect(errors).toEqual([]);
    });

    test('empty and malformed email show the field message', async ({ page }) => {
      await page.goto(`/${locale}/auth/forgot-password`);
      await page.getByRole('button', { name: f.submit }).click();
      await expect(page.getByText(f.errors.email.required)).toBeVisible();
      await page.getByLabel(f.emailLabel).fill('name@');
      await page.getByRole('button', { name: f.submit }).click();
      await expect(page.getByText(f.errors.email.invalid)).toBeVisible();
    });

    test('valid email shows the same neutral confirmation (dry run, JS off)', async ({ browser }) => {
      test.skip(remote, 'would send a real email');
      const ctx = await browser.newContext({ javaScriptEnabled: false });
      const page = await ctx.newPage();
      await page.goto(`/${locale}/auth/forgot-password`);
      await page.getByLabel(f.emailLabel).fill('nobody@example.com');
      await page.getByRole('button', { name: f.submit }).click();
      await expect(page.getByRole('heading', { name: f.sentTitle })).toBeVisible();
      await expect(page.getByText('nobody@example.com')).toBeVisible();
      await ctx.close();
    });

    test('reset page without a valid link explains and offers a new link', async ({ page }) => {
      await page.goto(`/${locale}/auth/reset-password`);
      await expect(page.getByRole('heading', { level: 1 })).toHaveText(r.title);
      await expect(page.getByText(r.errors.expired)).toBeVisible();
      await expect(page.locator(`main a[href="/${locale}/auth/forgot-password"]`)).toHaveCount(1);
      await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', /noindex/);
    });
  });
}

test('safeNext keeps every sign-in redirect on this site', () => {
  // Unit check of the sanitizer every auth redirect goes through. Each bad value
  // here once escaped, or would escape, to another host.
  const fb = '/he/dashboard';
  for (const bad of ['//evil.example', 'https://evil.example', '/\\evil.example', '/\t/evil.example',
    '/\n/evil.example', '/\r/evil.example', '\t//evil.example', 'javascript:alert(1)', '/%0a/x', '', null]) {
    const out = safeNext(bad as string | null, fb);
    expect(new URL(out, 'https://www.merozinitalia.com').host, JSON.stringify(bad)).toBe('www.merozinitalia.com');
  }
  expect(safeNext('/en/dashboard?x=1#a', fb)).toBe('/en/dashboard?x=1#a');
  expect(safeNext('/he/auth/reset-password', fb)).toBe('/he/auth/reset-password');
});
