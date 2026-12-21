import { test, expect } from '@playwright/test';
import he from '../src/messages/he.json' with { type: 'json' };
import en from '../src/messages/en.json' with { type: 'json' };

const messages = { he, en } as const;
const remote = Boolean(process.env.BASE_URL);

for (const locale of ['he', 'en'] as const) {
  const { login: l, register: r, errors: e } = messages[locale].auth;

  test.describe(`login ${locale}`, () => {
    test('fields are labelled with the right autocomplete; all text in server HTML', async ({ page, request }) => {
      const html = await (await request.get(`/${locale}/auth/login`)).text();
      for (const s of [l.title, l.subtitle, l.googleButton, l.magicLinkButton]) expect(html).toContain(s);
      await page.goto(`/${locale}/auth/login`);
      await expect(page.getByLabel(l.email, { exact: true })).toHaveAttribute('autocomplete', 'email');
      await expect(page.getByLabel(l.password)).toHaveAttribute('autocomplete', 'current-password');
      await expect(page.locator(`a[href="/${locale}/auth/forgot-password"]`)).toHaveText(l.forgotPassword);
    });

    test('empty submit shows field messages, not a raw error', async ({ page }) => {
      await page.goto(`/${locale}/auth/login`);
      await page.getByRole('button', { name: l.loginButton, exact: true }).click();
      await expect(page.getByText(e.emailRequired)).toBeVisible();
      await expect(page.getByText(e.passwordRequiredLogin)).toBeVisible();
    });

    test('wrong password gets the translated message (real Supabase, no email sent)', async ({ page }) => {
      // Calls the production auth service, so it runs only when asked (LIVE_AUTH=1),
      // never on every test run.
      test.skip(!process.env.LIVE_AUTH, 'set LIVE_AUTH=1 to run against the real auth service');
      await page.goto(`/${locale}/auth/login`);
      await page.getByLabel(l.email, { exact: true }).fill('no-such-user@example.com');
      await page.getByLabel(l.password).fill('wrong-password-123');
      await page.getByRole('button', { name: l.loginButton, exact: true }).click();
      await expect(page.locator('main [role="alert"]')).toHaveText(e.invalidCredentials);
      await expect(page.getByLabel(l.email, { exact: true })).toHaveValue('no-such-user@example.com');
    });

    test('email link request shows the sent state (dry run)', async ({ page }) => {
      test.skip(remote, 'would send a real email');
      await page.goto(`/${locale}/auth/login`);
      await page.getByLabel(l.email, { exact: true }).fill('someone@example.com');
      await page.getByRole('button', { name: l.magicLinkButton }).click();
      await expect(page.getByRole('heading', { name: l.magicLinkSentTitle })).toBeVisible();
    });

    test('a failed sign-in callback shows its message', async ({ page }) => {
      await page.goto(`/${locale}/auth/login?error=callback_failed`);
      await expect(page.locator('main [role="alert"]')).toHaveText(e.callbackFailed);
    });

    test('works with JavaScript off', async ({ browser }) => {
      const ctx = await browser.newContext({ javaScriptEnabled: false });
      const page = await ctx.newPage();
      await page.goto(`/${locale}/auth/login`);
      await page.getByRole('button', { name: l.loginButton, exact: true }).click();
      await expect(page.getByText(e.emailRequired)).toBeVisible();
      await ctx.close();
    });
  });

  test.describe(`register ${locale}`, () => {
    test('chosen service is shown and the fields autofill correctly', async ({ page }) => {
      await page.goto(`/${locale}/auth/register?service=consultation`);
      const title = messages[locale].home.services.items.find((s) => s.id === 'consultation')!.title;
      await expect(page.locator('.authc-chosen')).toContainText(title);
      await expect(page.getByLabel(r.fullName)).toHaveAttribute('autocomplete', 'name');
      await expect(page.getByLabel(r.email, { exact: true })).toHaveAttribute('autocomplete', 'email');
      // The G0 autofill bug: the phone field must never be an email target.
      await expect(page.getByLabel(r.phone)).toHaveAttribute('autocomplete', 'tel');
      await expect(page.getByLabel(r.phone)).toHaveAttribute('type', 'tel');
      await expect(page.getByLabel(r.password)).toHaveAttribute('autocomplete', 'new-password');
      await expect(page.locator('#rg-privacy')).not.toBeChecked();
      await expect(page.locator(`label[for="rg-privacy"] a[href="/${locale}/privacy"]`)).toHaveCount(1);
      // Marketing consent is separate, optional and unticked.
      await expect(page.locator('#rg-marketing')).not.toBeChecked();
      await expect(page.getByLabel(messages[locale].auth.register.marketingCheckbox)).toBeVisible();
    });

    test('an unknown service in the URL is ignored', async ({ page }) => {
      await page.goto(`/${locale}/auth/register?service=<script>`);
      await expect(page.locator('.authc-chosen')).toHaveCount(0);
      await expect(page.locator('input[name="service"]').first()).toHaveValue('');
    });

    test('empty submit shows every field message, including the privacy box', async ({ page }) => {
      await page.goto(`/${locale}/auth/register`);
      await page.getByRole('button', { name: r.registerButton }).click();
      for (const m of [e.fullNameRequired, e.emailRequired, e.phoneRequired, e.passwordRequired, e.privacyRequired]) {
        await expect(page.getByText(m)).toBeVisible();
      }
    });

    test('short password, bad phone; typed values are kept', async ({ page }) => {
      await page.goto(`/${locale}/auth/register`);
      await page.getByLabel(r.fullName).fill('Test Person');
      await page.getByLabel(r.email, { exact: true }).fill('test@example.com');
      await page.getByLabel(r.phone).fill('123');
      await page.getByLabel(r.password).fill('short');
      await page.getByRole('button', { name: r.registerButton }).click();
      await expect(page.getByText(e.phoneInvalid)).toBeVisible();
      await expect(page.getByText(e.passwordTooShort)).toBeVisible();
      await expect(page.getByLabel(r.fullName)).toHaveValue('Test Person');
      await expect(page.getByLabel(r.email, { exact: true })).toHaveValue('test@example.com');
    });

    test('valid sign-up shows the check-your-email state (dry run, JS off)', async ({ browser }) => {
      test.skip(remote, 'would create an account');
      const ctx = await browser.newContext({ javaScriptEnabled: false });
      const page = await ctx.newPage();
      await page.goto(`/${locale}/auth/register?service=full_planning`);
      await page.getByLabel(r.fullName).fill('Test Person');
      await page.getByLabel(r.email, { exact: true }).fill('test@example.com');
      await page.getByLabel(r.phone).fill('+39 351 000 0000');
      await page.getByLabel(r.password).fill('long-enough-1');
      await page.locator('#rg-privacy').check();
      await page.getByRole('button', { name: r.registerButton }).click();
      await expect(page.getByRole('heading', { name: r.successHeading })).toBeVisible();
      await ctx.close();
    });
  });
}
