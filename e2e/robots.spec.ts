import { test, expect } from '@playwright/test';

// robots.txt: public pages open to every crawler, private areas closed, and
// each named crawler group repeats the private-area rules.
test('robots.txt allows public pages and closes private areas', async ({ request }) => {
  const res = await request.get('/robots.txt');
  expect(res.status()).toBe(200);
  const body = await res.text();
  const groups = body.split(/\n\s*\n/).filter((g) => /User-Agent:/i.test(g));
  expect(groups.length).toBeGreaterThanOrEqual(2);
  for (const bot of ['*', 'OAI-SearchBot', 'GPTBot', 'ClaudeBot', 'PerplexityBot', 'Googlebot', 'Applebot']) {
    expect(body).toMatch(new RegExp(`^User-Agent: ${bot.replace('*', '\\*')}$`, 'im'));
  }
  for (const g of groups) {
    expect(g).toMatch(/^Allow: \/$/m);
    for (const p of ['/he/dashboard', '/en/auth/', '/api/', '/he/admin']) expect(g).toContain(`Disallow: ${p}`);
    expect(g).not.toMatch(/^Disallow: \/$/m);
  }
});
