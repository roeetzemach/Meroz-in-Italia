// Validation for the "cancel a transaction" form (Consumer Protection Law s.14ט).
// Pure: shared by the server action and tests.
import { normalizePhone } from '@/lib/callback';

export const CANCEL_SERVICES = ['full_planning', 'consultation', 'existing_trip', 'other'] as const;
export type CancelService = (typeof CANCEL_SERVICES)[number];
export type CancelFieldError = 'nameRequired' | 'contactRequired' | 'contactInvalid';
export type CancelInput = { name: string; contact: string; service: CancelService; note: string | null };
export type CancelValidation =
  | { ok: true; value: CancelInput }
  | { ok: false; errors: Partial<Record<'name' | 'contact', CancelFieldError>> };

/** An e-mail address or a phone number, tidied; null if it is neither. */
export function cleanContact(raw: string): string | null {
  const v = raw.trim();
  if (v.includes('@')) return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) && v.length <= 254 ? v.toLowerCase() : null;
  const p = normalizePhone(v);
  return /^\+?[0-9]{8,15}$/.test(p) ? p : null;
}

export function validateCancel(f: { name: string; contact: string; service: string; note: string }): CancelValidation {
  const name = f.name.trim().replace(/\s+/g, ' ');
  const contact = cleanContact(f.contact);
  const errors: Partial<Record<'name' | 'contact', CancelFieldError>> = {};
  if (!name) errors.name = 'nameRequired';
  if (!f.contact.trim()) errors.contact = 'contactRequired';
  else if (!contact) errors.contact = 'contactInvalid';
  if (Object.keys(errors).length) return { ok: false, errors };
  const service = (CANCEL_SERVICES as readonly string[]).includes(f.service) ? (f.service as CancelService) : 'other';
  return { ok: true, value: { name: name.slice(0, 100), contact: contact as string, service, note: f.note.trim().slice(0, 1000) || null } };
}
