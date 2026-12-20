// G0 live-site audit. Usage: node scripts/audit-live.cjs [baseUrl] [outDir]
const { chromium } = require('@playwright/test');
const base = process.argv[2] || 'https://merozinitalia.com';
const out = process.argv[3] || 'docs/agent/evidence/g0';
(async () => {
  const b = await chromium.launch();
  const report = {};
  for (const locale of ['he', 'en']) for (const w of [390, 1280]) {
    const ctx = await b.newContext({ viewport: { width: w, height: w === 390 ? 844 : 800 }, isMobile: w === 390 });
    const p = await ctx.newPage();
    await p.goto(`${base}/${locale}`, { waitUntil: 'load' });
    await p.waitForTimeout(4000);
    await p.screenshot({ path: `${out}/live-${locale}-${w}-top.png` });
    await p.screenshot({ path: `${out}/live-${locale}-${w}-full.png`, fullPage: true });
    const r = await p.evaluate(() => {
      const h1 = document.querySelector('h1');
      const cs = h1 && getComputedStyle(h1);
      const hidden = [...document.querySelectorAll('body *')].filter(e => e.textContent.trim() && getComputedStyle(e).opacity === '0' && e.children.length < 6).length;
      const quotes = [...document.querySelectorAll('.testimonial-text, [class*="testimonial"] p, blockquote')].map(e => e.textContent.trim().slice(0, 50));
      const text = document.body.innerText;
      return {
        h1Opacity: cs && cs.opacity, h1Font: cs && `${cs.fontFamily} ${cs.fontWeight}`, h1Text: h1 && h1.innerText,
        hiddenTextElements: hidden, quoteCount: quotes.length, uniqueQuotes: new Set(quotes).size,
        royNames: [...new Set(text.match(/\b(Roy|Roi|Roee)\b|רועי|רוי\b/g) || [])],
        footer: (document.querySelector('footer') || {}).innerText,
        hasEmail: /@merozinitalia\.com/.test(text),
        prices: (text.match(/(€\s?\d+|\d+\s?€|\d+\s?EUR|\d+\s?יורו)/g) || []),
        langToggle: (document.querySelector('nav .lang-btn') || {}).innerText,
      };
    });
    report[`${locale}-${w}`] = r;
    await ctx.close();
  }
  // JavaScript off
  for (const locale of ['he', 'en']) {
    const ctx = await b.newContext({ javaScriptEnabled: false });
    const p = await ctx.newPage();
    await p.goto(`${base}/${locale}`);
    await p.screenshot({ path: `${out}/live-${locale}-nojs.png`, fullPage: true });
    report[`${locale}-nojs`] = await p.evaluate(() => ({
      h1Opacity: getComputedStyle(document.querySelector('h1')).opacity,
      zeroOpacityTextElements: [...document.querySelectorAll('body *')].filter(e => e.textContent.trim() && getComputedStyle(e).opacity === '0' && e.children.length < 6).length,
    }));
    await ctx.close();
  }
  await b.close();
  console.log(JSON.stringify(report, null, 2));
})();
