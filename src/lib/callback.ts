// Validation for the call-back form. Pure, no imports: shared by the server action and tests.

export const CALLBACK_SERVICES = ['full_planning', 'consultation', 'existing_trip', 'not_sure'] as const;
export type CallbackService = (typeof CALLBACK_SERVICES)[number];

// The privacy notice shown with the form. Bump when the notice or the policy changes.
export const PRIVACY_POLICY_VERSION = '2026-12-17-draft';

export type CallbackInput = { name: string; phone: string; service: CallbackService };
export type CallbackFieldError = 'nameRequired' | 'phoneRequired' | 'phoneInvalid';
export type CallbackValidation =
  | { ok: true; value: CallbackInput }
  | { ok: false; errors: Partial<Record<'name' | 'phone', CallbackFieldError>> };

export function normalizePhone(raw: string): string {
  let p = raw.trim().replace(/[\s\-().\u200e\u200f]/g, '');
  if (p.startsWith('00')) p = `+${p.slice(2)}`;
  return p;
}

export function validateCallback(fields: { name?: unknown; phone?: unknown; service?: unknown }): CallbackValidation {
  const name = typeof fields.name === 'string' ? fields.name.trim().replace(/\s+/g, ' ') : '';
  const rawPhone = typeof fields.phone === 'string' ? fields.phone : '';
  const phone = normalizePhone(rawPhone);
  const service = (CALLBACK_SERVICES as readonly string[]).includes(String(fields.service))
    ? (fields.service as CallbackService)
    : 'not_sure';

  const errors: Partial<Record<'name' | 'phone', CallbackFieldError>> = {};
  if (!name) errors.name = 'nameRequired';
  if (!rawPhone.trim()) errors.phone = 'phoneRequired';
  else if (!/^\+?[0-9]{9,15}$/.test(phone)) errors.phone = 'phoneInvalid';

  if (Object.keys(errors).length) return { ok: false, errors };
  return { ok: true, value: { name: name.slice(0, 100), phone, service } };
}
