import { test, expect } from '@playwright/test';

// Supabase falls back to the Site URL when it rejects a return address, so the
// one-time code can land on the homepage. It must be forwarded to the callback.
test.describe('sign-in code that lands on the homepage', () => {
  for (const path of ['/', '/he', '/en']) {
    test(`${path}?code= is forwarded to the callback route`, async ({ request }) => {
      const res = await request.get(`${path}?code=test-code-123`, { maxRedirects: 0 });
      expect(res.status()).toBeGreaterThanOrEqual(300);
      expect(res.status()).toBeLessThan(400);
      const loc = new URL(res.headers()['location'], 'http://x');
      expect(loc.pathname).toBe(path === '/en' ? '/en/auth/callback' : '/he/auth/callback');
      expect(loc.searchParams.get('code')).toBe('test-code-123');
    });
  }

  test('an invalid code ends on the login page with a message flag, not the homepage', async ({ page }) => {
    await page.goto('/he?code=not-a-real-code');
    await expect(page).toHaveURL(/\/he\/auth\/login\?error=callback_failed/);
  });

  test('an expired link error is sent to the login page', async ({ request }) => {
    const res = await request.get('/he?error=access_denied&error_description=Email+link+is+invalid+or+has+expired', { maxRedirects: 0 });
    expect(new URL(res.headers()['location'], 'http://x').pathname + new URL(res.headers()['location'], 'http://x').search).toBe('/he/auth/login?error=callback_failed');
  });

  test('a normal homepage visit is not redirected', async ({ request }) => {
    const res = await request.get('/he', { maxRedirects: 0 });
    expect(res.status()).toBe(200);
  });
});
