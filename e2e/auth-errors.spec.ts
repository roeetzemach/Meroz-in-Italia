import { test, expect } from '@playwright/test';
import he from '../src/messages/he.json' with { type: 'json' };
import en from '../src/messages/en.json' with { type: 'json' };
import { authErrorKey } from '../src/lib/auth-errors';

// Supabase failures that cannot be triggered safely against the live project
// (rate limits, an existing address, a dropped connection) each map to their own
// translated message, which exists in both languages.
test('each Supabase failure has its own translated message', () => {
  const cases: [Parameters<typeof authErrorKey>[0], string][] = [
    [{ code: 'invalid_credentials', status: 400 }, 'invalidCredentials'],
    [{ code: 'email_not_confirmed', status: 400 }, 'emailNotConfirmed'],
    [{ code: 'over_email_send_rate_limit', status: 429 }, 'emailRateLimit'],
    [{ code: 'over_request_rate_limit', status: 429 }, 'tooManyAttempts'],
    [{ status: 429 }, 'tooManyAttempts'],
    [{ code: 'user_already_exists', status: 422 }, 'emailInUse'],
    [{ code: 'email_exists', status: 422 }, 'emailInUse'],
    [{ code: 'weak_password', status: 422 }, 'passwordTooShort'],
    [{ code: 'email_address_invalid', status: 400 }, 'emailInvalid'],
    [{ name: 'AuthRetryableFetchError', status: 0 }, 'offline'],
    [{ code: 'something_new', status: 500 }, 'generic'],
    [null, 'generic'],
  ];
  for (const [err, key] of cases) {
    expect(authErrorKey(err)).toBe(key);
    expect((he.auth.errors as Record<string, string>)[key]).toBeTruthy();
    expect((en.auth.errors as Record<string, string>)[key]).toBeTruthy();
  }
  const keys = new Set(cases.map(([, k]) => k));
  expect(keys.size).toBeGreaterThanOrEqual(9);
});
