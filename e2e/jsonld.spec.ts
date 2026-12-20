import { test, expect } from '@playwright/test';
import he from '../src/messages/he.json' with { type: 'json' };
import en from '../src/messages/en.json' with { type: 'json' };

const messages = { he, en } as const;
type Node = Record<string, unknown> & { '@type': string };

// JSON-LD on the homepage: valid JSON, and every value a visitor could compare
// matches the visible text word for word (BRIEF, "Machines as an audience").
for (const locale of ['he', 'en'] as const) {
  test(`${locale}: homepage JSON-LD matches the visible text`, async ({ page }) => {
    await page.goto(`/${locale}`);
    const scripts = await page.locator('script[type="application/ld+json"]').allTextContents();
    expect(scripts).toHaveLength(1);
    const data = JSON.parse(scripts[0]) as { '@context': string; '@graph': Node[] };
    expect(data['@context']).toBe('https://schema.org');
    const of = (t: string) => data['@graph'].filter((n) => n['@type'] === t);
    const visible = (await page.locator('body').innerText()).replace(/\s+/g, ' ');
    const m = messages[locale];

    const [org] = of('Organization');
    expect(org.name).toBe('Meroz in Italia');
    expect(org.description).toBe(m.business.description);
    await expect(page.locator('[data-canonical="business-description"]')).toHaveText(m.business.description);
    expect((org.founder as Node).name).toBe(m.business.founder);
    expect(org.url).toBe('https://www.merozinitalia.com');

    const services = of('Service');
    expect(services).toHaveLength(3);
    for (const s of services) {
      expect(visible).toContain(s.name as string);
      expect(visible).toContain(s.description as string);
    }

    await page.evaluate(() => document.querySelectorAll('details').forEach((d) => (d.open = true)));
    const openText = (await page.locator('body').innerText()).replace(/\s+/g, ' ');
    const [faq] = of('FAQPage');
    const qs = faq.mainEntity as { name: string; acceptedAnswer: { text: string } }[];
    expect(qs).toHaveLength(m.home.faq.items.length);
    for (const q of qs) {
      expect(openText).toContain(q.name.replace(/\s+/g, ' '));
      expect(openText).toContain(q.acceptedAnswer.text.replace(/\s+/g, ' '));
    }

    const all = scripts[0];
    expect(all).not.toMatch(/aggregateRating|"review"|"Review"|ratingValue/);
    expect(all).not.toMatch(/[€₪$]|\b(EUR|ILS|USD)\b|"price"/);
    expect(all).not.toMatch(/\[[^\]]*\]"/); // no [placeholder] from the fact sheet
  });
}
