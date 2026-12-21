import { test, expect } from '@playwright/test';
import { internationalPhone, validateCallback } from '../src/lib/callback';

// Pure checks of the call-back phone rules; run once, no browser.
test.describe('call-back phone number with a country', () => {
  test.beforeEach(({}, info) => test.skip(info.project.name !== 'desktop-1280', 'pure unit test, run once'));

  const cases: [string, 'IL' | 'IT' | 'US', string | null][] = [
    ['050-123 4567', 'IL', '+972501234567'],
    ['0501234567', 'IL', '+972501234567'],
    ['501234567', 'IL', '+972501234567'],
    ['972501234567', 'IL', '+972501234567'],
    ['02-6251234', 'IL', '+97226251234'],
    ['12345', 'IL', null],
    ['351 723 1156', 'IT', '+393517231156'],
    ['06 1234 5678', 'IT', '+390612345678'],
    ['(212) 555-0123', 'US', '+12125550123'],
    ['1 212 555 0123', 'US', '+12125550123'],
    ['555-0123', 'US', null],
    ['+44 20 7946 0958', 'IL', '+442079460958'],
    ['0044 20 7946 0958', 'IT', '+442079460958'],
    ['+12', 'IL', null],
    ['abc', 'IL', null],
  ];
  for (const [raw, country, want] of cases) {
    test(`${raw} (${country}) -> ${want}`, () => {
      expect(internationalPhone(raw, country)).toBe(want);
    });
  }

  test('unknown or missing country falls back to Israel', () => {
    const r = validateCallback({ name: 'A', phone: '050-1234567', service: 'x', country: 'FR' });
    expect(r).toEqual({ ok: true, value: { name: 'A', phone: '+972501234567', service: 'not_sure', preferredTime: 'any' } });
  });
});
