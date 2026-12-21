import { test, expect } from '@playwright/test';
import he from '../src/messages/he.json' with { type: 'json' };
import en from '../src/messages/en.json' with { type: 'json' };

const messages = { he, en } as const;
const remote = Boolean(process.env.BASE_URL);

// One-time privacy consent for first-time Google sign-ins (legal review P1).
for (const locale of ['he', 'en'] as const) {
  const c = messages[locale].auth.consent;

  test(`${locale}: the consent page needs a signed-in user`, async ({ page }) => {
    await page.goto(`/${locale}/auth/consent`);
    await expect(page).toHaveURL(new RegExp(`/${locale}/auth/login`));
  });

  test(`${locale}: consent screen shows the notice and requires the checkbox, without JavaScript`, async ({ browser }) => {
    test.skip(remote, 'the test view exists only in local runs');
    const ctx = await browser.newContext({ javaScriptEnabled: false });
    const page = await ctx.newPage();
    await page.goto(`/${locale}/qa-consent`);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(c.title);
    await expect(page.getByText(messages[locale].auth.register.privacyNotice)).toBeVisible();
    const box = page.locator('#cs-privacy');
    await expect(box).not.toBeChecked();
    await expect(page.locator(`label[for="cs-privacy"] a[href="/${locale}/privacy"]`)).toHaveCount(1);
    await page.getByRole('button', { name: c.continue }).click();
    await expect(page.locator('main [role="alert"]')).toContainText(c.required);
    await expect(page.getByRole('button', { name: c.decline })).toBeVisible();
    await ctx.close();
  });

  test(`${locale}: "not now" signs out and returns home`, async ({ page }) => {
    test.skip(remote, 'the test view exists only in local runs');
    await page.goto(`/${locale}/qa-consent`);
    await page.getByRole('button', { name: c.decline }).click();
    await expect(page).toHaveURL(new RegExp(`/${locale}/?$`));
  });
}
