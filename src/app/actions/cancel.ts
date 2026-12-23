'use server';

import { redirect } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';
import { validateCancel, type CancelFieldError } from '@/lib/cancel';

export type CancelState = {
  formError?: 'error' | 'rateLimit';
  fieldErrors?: Partial<Record<'name' | 'contact', CancelFieldError>>;
  values?: { name: string; contact: string; service: string; note: string };
};

// Same switch as the call-back form: tests never write rows. Ignored on Vercel.
const dryRun = process.env.CALLBACK_DRY_RUN === '1' && !process.env.VERCEL;

export async function submitCancel(_prev: CancelState, formData: FormData): Promise<CancelState> {
  const locale = formData.get('locale') === 'en' ? 'en' : 'he';
  const values = {
    name: String(formData.get('name') ?? ''),
    contact: String(formData.get('contact') ?? ''),
    service: String(formData.get('service') ?? 'other'),
    note: String(formData.get('note') ?? ''),
  };
  const result = validateCancel(values);
  if (!result.ok) return { fieldErrors: result.errors, values };

  if (!dryRun) {
    try {
      const supabase = await createClient();
      const { error } = await supabase.from('cancellation_requests').insert({ ...result.value, locale });
      if (error) {
        // No personal data in the log, only the database error code.
        console.error('cancellation insert failed', error.code);
        return { formError: error.message?.includes('duplicate_request') ? 'rateLimit' : 'error', values };
      }
    } catch (e) {
      console.error('cancellation insert threw', e instanceof Error ? e.name : 'unknown');
      return { formError: 'error', values };
    }
  }
  redirect(`/${locale}/cancel/sent`);
}
