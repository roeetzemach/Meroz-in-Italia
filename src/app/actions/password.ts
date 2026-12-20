'use server';

import { headers } from 'next/headers';
import { createClient } from '@/lib/supabase/server';
import { authEmailDryRun } from '@/lib/auth-dry-run';

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export type ForgotState = {
  sentTo?: string;
  fieldError?: 'required' | 'invalid';
  formError?: 'rateLimit' | 'generic';
  email?: string;
};

async function siteOrigin() {
  const h = await headers();
  const origin = h.get('origin');
  if (origin) return origin;
  const host = h.get('x-forwarded-host') ?? h.get('host');
  const proto = h.get('x-forwarded-proto') ?? 'https';
  return `${proto}://${host}`;
}

export async function requestPasswordReset(_prev: ForgotState, formData: FormData): Promise<ForgotState> {
  const locale = formData.get('locale') === 'en' ? 'en' : 'he';
  const email = String(formData.get('email') ?? '').trim();
  if (!email) return { fieldError: 'required', email };
  if (!EMAIL.test(email)) return { fieldError: 'invalid', email };

  if (!authEmailDryRun) {
    try {
      const supabase = await createClient();
      const redirectTo = `${await siteOrigin()}/${locale}/auth/callback?redirectTo=/${locale}/auth/reset-password`;
      const { error } = await supabase.auth.resetPasswordForEmail(email, { redirectTo });
      if (error) {
        console.error('password reset request failed', error.code ?? error.status);
        // Same answer for unknown addresses: the page never reveals who has an account.
        if (error.status === 429 || error.code === 'over_email_send_rate_limit') return { formError: 'rateLimit', email };
        if (error.code !== 'user_not_found') return { formError: 'generic', email };
      }
    } catch (e) {
      console.error('password reset request threw', e instanceof Error ? e.name : 'unknown');
      return { formError: 'generic', email };
    }
  }
  return { sentTo: email };
}

export type ResetState = {
  done?: boolean;
  fieldErrors?: { password?: 'required' | 'tooShort'; confirm?: 'mismatch' };
  formError?: 'expired' | 'samePassword' | 'generic';
};

export async function saveNewPassword(_prev: ResetState, formData: FormData): Promise<ResetState> {
  const password = String(formData.get('password') ?? '');
  const confirm = String(formData.get('confirm') ?? '');
  const fieldErrors: ResetState['fieldErrors'] = {};
  if (!password) fieldErrors.password = 'required';
  else if (password.length < 8) fieldErrors.password = 'tooShort';
  if (password && confirm !== password) fieldErrors.confirm = 'mismatch';
  if (fieldErrors.password || fieldErrors.confirm) return { fieldErrors };

  try {
    const supabase = await createClient();
    const { data } = await supabase.auth.getUser();
    if (!data.user) return { formError: 'expired' };
    const { error } = await supabase.auth.updateUser({ password });
    if (error) {
      console.error('password update failed', error.code ?? error.status);
      if (error.code === 'same_password') return { formError: 'samePassword' };
      if (error.code === 'weak_password') return { fieldErrors: { password: 'tooShort' } };
      return { formError: 'generic' };
    }
  } catch (e) {
    console.error('password update threw', e instanceof Error ? e.name : 'unknown');
    return { formError: 'generic' };
  }
  return { done: true };
}
