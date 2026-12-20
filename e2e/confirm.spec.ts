import { test, expect } from '@playwright/test';
import he from '../src/messages/he.json' with { type: 'json' };
import en from '../src/messages/en.json' with { type: 'json' };

const messages = { he, en } as const;
const loc = (res: { headers(): Record<string, string> }) => {
  const u = new URL(res.headers()['location'] ?? '', 'http://x');
  return { path: u.pathname, q: u.searchParams };
};

for (const locale of ['he', 'en'] as const) {
  const c = messages[locale].auth.confirm;

  test(`${locale}: opening an email link uses nothing up; only the button does`, async ({ page }) => {
    await page.goto(`/${locale}/auth/confirm?token_hash=not-a-real-hash&type=email`);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(c.title);
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', /noindex/);
    await page.getByRole('button', { name: c.submit }).click();
    // A made-up token is rejected by Supabase: translated message, never a raw error.
    await expect(page.getByText(c.expired)).toBeVisible();
    await expect(page.locator(`main a[href="/${locale}/auth/login"]`)).toHaveCount(1);
  });

  test(`${locale}: a link without a token explains and offers a new one`, async ({ page }) => {
    await page.goto(`/${locale}/auth/confirm`);
    await expect(page.getByText(c.expired)).toBeVisible();
  });
}

test('recovery links say so and go to the new-password page', async ({ page }) => {
  await page.goto('/he/auth/confirm?token_hash=x&type=recovery');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(he.auth.confirm.titleRecovery);
  await expect(page.locator('input[name="next"]')).toHaveValue('/he/auth/reset-password');
});

test('next can only be a path on this site', async ({ page }) => {
  for (const bad of ['//evil.example', 'https://evil.example', '/\\evil.example']) {
    await page.goto(`/en/auth/confirm?token_hash=x&type=email&next=${encodeURIComponent(bad)}`);
    await expect(page.locator('input[name="next"]')).toHaveValue('/en/dashboard');
  }
});

test.describe('every way an email link can arrive ends on the confirm page', () => {
  test('default-template code on the confirm page goes to the callback', async ({ request }) => {
    const r = loc(await request.get('/he/auth/confirm?code=abc', { maxRedirects: 0 }));
    expect(r.path).toBe('/he/auth/callback');
    expect(r.q.get('code')).toBe('abc');
    expect(r.q.get('redirectTo')).toBe('/he/dashboard');
  });
  test('token on the callback goes to the confirm page', async ({ request }) => {
    const r = loc(await request.get('/en/auth/callback?token_hash=abc&type=email', { maxRedirects: 0 }));
    expect(r.path).toBe('/en/auth/confirm');
    expect(r.q.get('token_hash')).toBe('abc');
  });
  test('token on the homepage goes to the confirm page', async ({ request }) => {
    const r = loc(await request.get('/he?token_hash=abc&type=email', { maxRedirects: 0 }));
    expect(r.path).toBe('/he/auth/confirm');
    expect(r.q.get('type')).toBe('email');
  });
  test('reset email link on the new-password page goes to the confirm page as recovery', async ({ request }) => {
    const r = loc(await request.get('/he/auth/reset-password?token_hash=abc', { maxRedirects: 0 }));
    expect(r.path).toBe('/he/auth/confirm');
    expect(r.q.get('type')).toBe('recovery');
    expect(r.q.get('next')).toBe('/he/auth/reset-password');
  });
});
