import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

// axe on every page a visitor can reach: no serious or critical violations
// (QA.md section 2). Runs WCAG 2.0/2.1/2.2 A and AA rules.
const PAGES = [
  '', '/reviews', '/privacy', '/terms', '/accessibility', '/callback/thanks', '/cancel', '/cancel/sent',
  '/auth/login', '/auth/register', '/auth/register?service=full_planning',
  '/auth/forgot-password', '/auth/reset-password', '/auth/confirm?token_hash=x&type=email',
  '/no-such-page',
];
const LOCAL_ONLY = ['/qa-dashboard?name=Noa&service=full_planning', '/qa-dashboard', '/qa-error', '/qa-consent'];
const remote = Boolean(process.env.BASE_URL);

for (const locale of ['he', 'en'] as const) {
  for (const path of [...PAGES, ...(remote ? [] : LOCAL_ONLY)]) {
    test(`${locale}${path || '/'}: no serious accessibility violations`, async ({ page }) => {
      await page.goto(`/${locale}${path}`);
      await expect(page).toHaveTitle(/Meroz in Italia/); // 404 titles arrive with the stream
      await page.evaluate(() => document.querySelectorAll('details').forEach((d) => (d.open = true)));
      const { violations } = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
        .analyze();
      const bad = violations
        .filter((v) => v.impact === 'serious' || v.impact === 'critical')
        .map((v) => `${v.id} (${v.impact}): ${v.nodes.slice(0, 3).map((n) => n.target.join(' ')).join(', ')}`);
      expect(bad).toEqual([]);
    });
  }
}
