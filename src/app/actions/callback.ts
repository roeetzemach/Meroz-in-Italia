'use server';

import { redirect } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';
import { PRIVACY_POLICY_VERSION, validateCallback, type CallbackFieldError } from '@/lib/callback';

export type CallbackState = {
  formError?: 'error' | 'rateLimit';
  fieldErrors?: Partial<Record<'name' | 'phone', CallbackFieldError>>;
  values?: { name: string; phone: string; country: string; service: string; preferredTime: string };
};

// Test runs set CALLBACK_DRY_RUN=1 so a valid submission does not write to the
// production database. Ignored on Vercel, where VERCEL is always set.
const dryRun = process.env.CALLBACK_DRY_RUN === '1' && !process.env.VERCEL;

export async function submitCallback(_prev: CallbackState, formData: FormData): Promise<CallbackState> {
  const locale = formData.get('locale') === 'en' ? 'en' : 'he';
  const values = {
    name: String(formData.get('name') ?? ''),
    phone: String(formData.get('phone') ?? ''),
    country: String(formData.get('country') ?? 'IL'),
    service: String(formData.get('service') ?? 'not_sure'),
    preferredTime: String(formData.get('preferredTime') ?? 'any'),
  };

  // Honeypot: a field people never see. A bot that fills it gets the normal thank-you page.
  if (String(formData.get('website') ?? '').trim()) redirect(`/${locale}/callback/thanks`);

  const result = validateCallback(values);
  if (!result.ok) return { fieldErrors: result.errors, values };

  if (!dryRun) {
    try {
      const supabase = await createClient();
      const { error } = await supabase.from('callback_requests').insert({
        name: result.value.name,
        phone: result.value.phone,
        service: result.value.service,
        preferred_time: result.value.preferredTime,
        locale,
        privacy_policy_version: PRIVACY_POLICY_VERSION,
      });
      if (error) {
        // No personal data in the log, only the database error code.
        console.error('callback insert failed', error.code);
        return { formError: error.message?.includes('rate_limited') ? 'rateLimit' : 'error', values };
      }
    } catch (e) {
      console.error('callback insert threw', e instanceof Error ? e.name : 'unknown');
      return { formError: 'error', values };
    }
  }

  redirect(`/${locale}/callback/thanks`);
}
