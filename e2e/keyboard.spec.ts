import { test, expect } from '@playwright/test';

// Keyboard path: Tab reaches every interactive element of the page in order,
// starting with the skip link, and every focused element shows a visible focus
// ring. Reduced motion turns transitions and smooth scrolling off.
const PAGES = ['', '/reviews', '/privacy', '/terms', '/accessibility', '/cancel', '/auth/login', '/auth/register', '/auth/forgot-password', '/no-such-page'];

for (const locale of ['he', 'en'] as const) {
  for (const path of PAGES) {
    test(`${locale}${path || '/'}: Tab reaches everything with a visible focus ring`, async ({ page }, info) => {
      test.skip(info.project.name.startsWith('mobile'), 'keyboard pass runs on desktop');
      await page.goto(`/${locale}${path}`);
      const expected = await page.evaluate(() =>
        [...document.querySelectorAll('a[href], button, input:not([type="hidden"]), select, textarea')]
          .filter((e) => {
            const el = e as HTMLElement;
            if (el.tabIndex < 0 || el.closest('[aria-hidden="true"], [hidden]') || (el as HTMLButtonElement).disabled) return false;
            const r = el.getBoundingClientRect();
            const cs = getComputedStyle(el);
            return (r.width > 0 && r.height > 0 && cs.visibility !== 'hidden') || el.classList.contains('skip-link');
          }).length);

      const seen: string[] = [];
      const noRing: string[] = [];
      for (let i = 0; i < expected + 5; i++) {
        await page.keyboard.press('Tab');
        const info = await page.evaluate(() => {
          const el = document.activeElement as HTMLElement | null;
          if (!el || el === document.body) return null;
          const cs = getComputedStyle(el);
          const ring = (cs.outlineStyle !== 'none' && parseFloat(cs.outlineWidth) >= 2) || (cs.boxShadow && cs.boxShadow !== 'none');
          const id = `${el.tagName.toLowerCase()}:${(el.getAttribute('href') ?? el.getAttribute('name') ?? el.textContent ?? '').trim().slice(0, 40)}#${[...document.querySelectorAll('*')].indexOf(el)}`;
          return { id, ring };
        });
        if (!info) break;
        if (seen.includes(info.id)) break; // wrapped around
        seen.push(info.id);
        if (!info.ring) noRing.push(info.id);
      }
      expect(seen[0]).toMatch(/^a:#main/); // the skip link comes first
      expect(noRing).toEqual([]);
      expect(seen.length).toBeGreaterThanOrEqual(expected);
    });
  }
}

test('reduced motion: no transitions, no smooth scrolling', async ({ browser }) => {
  const ctx = await browser.newContext({ reducedMotion: 'reduce' });
  const page = await ctx.newPage();
  await page.goto('/he');
  const r = await page.evaluate(() => ({
    scroll: getComputedStyle(document.documentElement).scrollBehavior,
    btn: getComputedStyle(document.querySelector('.btn')!).transitionDuration,
    anim: [...document.querySelectorAll('*')].filter((e) => getComputedStyle(e).animationName !== 'none').length,
  }));
  expect(r).toEqual({ scroll: 'auto', btn: '0s', anim: 0 });
  await ctx.close();
});
