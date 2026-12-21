// Validation for the call-back form. Pure, no imports: shared by the server action and tests.

export const CALLBACK_SERVICES = ['full_planning', 'consultation', 'existing_trip', 'not_sure'] as const;
export type CallbackService = (typeof CALLBACK_SERVICES)[number];

// The privacy notice shown with the form. Bump when the notice or the policy changes.
export const PRIVACY_POLICY_VERSION = '2026-12-17-draft';

// Country picker next to the phone field (Roee, G1 feedback 2026-12-21): Israel first and default.
export const PHONE_COUNTRIES = ['IL', 'IT', 'US'] as const;
export type PhoneCountry = (typeof PHONE_COUNTRIES)[number];
export const PHONE_DIAL: Record<PhoneCountry, string> = { IL: '972', IT: '39', US: '1' };

export const PREFERRED_TIMES = ['any', 'morning', 'afternoon', 'evening'] as const;
export type PreferredTime = (typeof PREFERRED_TIMES)[number];

export type CallbackInput = { name: string; phone: string; service: CallbackService; preferredTime: PreferredTime };
export type CallbackFieldError = 'nameRequired' | 'phoneRequired' | 'phoneInvalid';
export type CallbackValidation =
  | { ok: true; value: CallbackInput }
  | { ok: false; errors: Partial<Record<'name' | 'phone', CallbackFieldError>> };

export function normalizePhone(raw: string): string {
  let p = raw.trim().replace(/[\s\-().\u200e\u200f]/g, '');
  if (p.startsWith('00')) p = `+${p.slice(2)}`;
  return p;
}

/**
 * The number in international form (+972501234567), or null if it cannot be one.
 * A number typed with + or 00 is taken as is, whatever country is picked, so a
 * visitor from another country can still leave a number.
 */
export function internationalPhone(raw: string, country: PhoneCountry): string | null {
  const p = normalizePhone(raw);
  if (p.startsWith('+')) return /^\+[0-9]{8,15}$/.test(p) ? p : null;
  if (!/^[0-9]+$/.test(p)) return null;
  if (country === 'IL') {
    const n = p.startsWith('972') && p.length >= 11 ? p.slice(3) : p;
    const local = n.replace(/^0/, '');
    return /^[0-9]{8,9}$/.test(local) ? `+972${local}` : null;
  }
  if (country === 'US') {
    const local = p.length === 11 && p.startsWith('1') ? p.slice(1) : p;
    return /^[2-9][0-9]{9}$/.test(local) ? `+1${local}` : null;
  }
  // Italy keeps its leading 0 on landlines; mobiles start with 3.
  return /^[0-9]{6,11}$/.test(p) ? `+39${p}` : null;
}

export function validateCallback(fields: { name?: unknown; phone?: unknown; service?: unknown; country?: unknown; preferredTime?: unknown }): CallbackValidation {
  const name = typeof fields.name === 'string' ? fields.name.trim().replace(/\s+/g, ' ') : '';
  const rawPhone = typeof fields.phone === 'string' ? fields.phone : '';
  const country = (PHONE_COUNTRIES as readonly string[]).includes(String(fields.country))
    ? (fields.country as PhoneCountry)
    : 'IL';
  const phone = internationalPhone(rawPhone, country);
  const preferredTime = (PREFERRED_TIMES as readonly string[]).includes(String(fields.preferredTime))
    ? (fields.preferredTime as PreferredTime)
    : 'any';
  const service = (CALLBACK_SERVICES as readonly string[]).includes(String(fields.service))
    ? (fields.service as CallbackService)
    : 'not_sure';

  const errors: Partial<Record<'name' | 'phone', CallbackFieldError>> = {};
  if (!name) errors.name = 'nameRequired';
  if (!rawPhone.trim()) errors.phone = 'phoneRequired';
  else if (!phone) errors.phone = 'phoneInvalid';

  if (Object.keys(errors).length) return { ok: false, errors };
  return { ok: true, value: { name: name.slice(0, 100), phone: phone as string, service, preferredTime } };
}
