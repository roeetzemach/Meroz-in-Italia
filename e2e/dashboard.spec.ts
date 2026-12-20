import { test, expect } from '@playwright/test';
import he from '../src/messages/he.json' with { type: 'json' };
import en from '../src/messages/en.json' with { type: 'json' };

const messages = { he, en } as const;
const remote = Boolean(process.env.BASE_URL);

for (const locale of ['he', 'en'] as const) {
  const d = messages[locale].dashboard;
  const items = messages[locale].home.services.items as { id: string; title: string; includes: string[] }[];

  test(`${locale}: the client area needs a sign-in`, async ({ page }) => {
    await page.goto(`/${locale}/dashboard`);
    await expect(page).toHaveURL(new RegExp(`/${locale}/auth/login`));
  });

  test.describe(`${locale} client area view`, () => {
    test.skip(remote, 'the test view exists only in local runs');

    test('greets by first name and shows the chosen service', async ({ page }) => {
      const svc = items[0];
      await page.goto(`/${locale}/qa-dashboard?name=Noa&service=${svc.id}`);
      await expect(page.getByRole('heading', { level: 1 })).toHaveText(d.greeting.replace('{name}', 'Noa'));
      await expect(page.getByRole('heading', { name: d.serviceTitle })).toBeVisible();
      await expect(page.locator('.dash-service-name')).toHaveText(svc.title);
      await expect(page.locator('.dash-checks li')).toHaveCount(svc.includes.length);
      await expect(page.getByText(d.subtitleFullPlanning)).toBeVisible();
      await expect(page.locator('main a[href^="https://wa.me/"]')).toHaveCount(1);
      await expect(page.locator('body')).not.toContainText('@');
    });

    test('without a name or service it shows the start state', async ({ page }) => {
      await page.goto(`/${locale}/qa-dashboard`);
      await expect(page.getByRole('heading', { level: 1 })).toHaveText(d.greetingNoName);
      await expect(page.getByRole('heading', { name: d.noServiceTitle })).toBeVisible();
      await expect(page.getByRole('link', { name: d.noServiceAction })).toHaveAttribute('href', `/${locale}#services`);
    });

    test('sign out is a real form button, works without JavaScript', async ({ browser }) => {
      const ctx = await browser.newContext({ javaScriptEnabled: false });
      const page = await ctx.newPage();
      await page.goto(`/${locale}/qa-dashboard?name=Noa`);
      const btn = page.getByRole('button', { name: d.signOut });
      await expect(btn).toBeVisible();
      await btn.click();
      await expect(page).toHaveURL(new RegExp(`/${locale}/?$`));
      await ctx.close();
    });
  });
}
