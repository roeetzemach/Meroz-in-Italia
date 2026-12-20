'use server';

import { redirect } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';
import { isEmailOtpType, safeNext } from '@/lib/auth-links';

export type ConfirmState = { failed?: boolean };

// Runs only when the visitor presses the button. Mail scanners that open links
// do not submit forms, so they cannot use up the one-time token.
export async function confirmEmailLink(_prev: ConfirmState, formData: FormData): Promise<ConfirmState> {
  const locale = formData.get('locale') === 'en' ? 'en' : 'he';
  const tokenHash = String(formData.get('token_hash') ?? '');
  const rawType = String(formData.get('type') ?? '');
  if (!tokenHash || !isEmailOtpType(rawType)) return { failed: true };
  // 'magiclink' and 'signup' links are verified as 'email' by current Supabase.
  const type = rawType === 'magiclink' || rawType === 'signup' ? 'email' : rawType;

  try {
    const supabase = await createClient();
    const { error } = await supabase.auth.verifyOtp({ token_hash: tokenHash, type });
    if (error) {
      console.error('email link verify failed', error.code ?? error.status);
      return { failed: true };
    }
  } catch (e) {
    console.error('email link verify threw', e instanceof Error ? e.name : 'unknown');
    return { failed: true };
  }

  const fallback = rawType === 'recovery' ? `/${locale}/auth/reset-password` : `/${locale}/dashboard`;
  redirect(safeNext(String(formData.get('next') ?? ''), fallback));
}
