import { test, expect } from '@playwright/test';

// Forms an AI agent acting for a person can complete (BRIEF, "Machines as an
// audience"; QA.md): every field labelled and typed with an autocomplete hint,
// every button named, no CAPTCHA, a real form post that works without
// JavaScript, and any spam trap hidden and labelled "leave empty".
const FORMS = [
  { path: '', form: 'form:has(input[name="phone"])' },
  { path: '/auth/login', form: 'form:has(input[type="password"])' },
  { path: '/auth/register', form: 'form:has(input[name="phone"])' },
  { path: '/auth/forgot-password', form: 'form:has(input[type="email"])' },
];

for (const locale of ['he', 'en'] as const) {
  for (const { path, form } of FORMS) {
    test(`${locale}${path || '/'}: the form is operable by an agent`, async ({ browser }) => {
      const ctx = await browser.newContext({ javaScriptEnabled: false });
      const page = await ctx.newPage();
      await page.goto(`/${locale}${path}`);
      const f = page.locator(form).first();
      await expect(f).toHaveCount(1);
      expect(await f.getAttribute('method')).toMatch(/post/i);

      const report = await f.evaluate((el) => {
        const problems: string[] = [];
        const fields = [...el.querySelectorAll('input, select, textarea')] as HTMLInputElement[];
        for (const i of fields) {
          if (i.type === 'hidden' || i.type === 'submit') continue;
          const trap = i.closest('[aria-hidden="true"], [hidden]');
          const label = (i.labels?.[0]?.textContent ?? i.getAttribute('aria-label') ?? '').trim();
          if (trap) {
            if (i.tabIndex !== -1) problems.push(`${i.name}: trap is focusable`);
            if (!/ריק|empty/i.test(label)) problems.push(`${i.name}: trap label does not say leave empty`);
            continue;
          }
          if (!label) problems.push(`${i.name}: no label`);
          if (i.tagName === 'INPUT' && !['checkbox', 'radio'].includes(i.type) && !i.getAttribute('autocomplete')) problems.push(`${i.name}: no autocomplete`);
        }
        for (const b of el.querySelectorAll('button')) if (!b.textContent?.trim() && !b.getAttribute('aria-label')) problems.push('unnamed button');
        return problems;
      });
      expect(report).toEqual([]);
      // A spam trap must be invisible to agents reading the page or its accessibility tree.
      const trapShown = await f.evaluate((el) => [...el.querySelectorAll('input[name="website"]')].some((i) => (i as HTMLElement).offsetParent !== null));
      expect(trapShown).toBe(false);

      const html = await page.content();
      expect(html).not.toMatch(/recaptcha|hcaptcha|turnstile|captcha/i);
      await ctx.close();
    });
  }
}

test('the call-back result has its own address', async ({ page }) => {
  const res = await page.goto('/he/callback/thanks');
  expect(res?.status()).toBe(200);
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
});
