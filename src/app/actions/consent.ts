'use server';

import { redirect } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';
import { safeNext } from '@/lib/auth-links';
import { PRIVACY_POLICY_VERSION } from '@/lib/callback';

export type ConsentState = { error?: 'required' | 'generic' };

// One-time privacy consent for accounts that did not come through the register
// form (first Google sign-in). Stores the time and the policy version shown.
export async function giveConsent(_prev: ConsentState, fd: FormData): Promise<ConsentState> {
  const locale = fd.get('locale') === 'en' ? 'en' : 'he';
  const next = safeNext(String(fd.get('next') ?? ''), `/${locale}/dashboard`);
  if (fd.get('privacy') !== 'on') return { error: 'required' };

  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect(`/${locale}/auth/login`);

  const { error } = await supabase.auth.updateUser({
    data: {
      privacy_consent_at: new Date().toISOString(),
      privacy_policy_version: PRIVACY_POLICY_VERSION,
      locale,
      marketing_consent_at: fd.get('marketing') === 'on' ? new Date().toISOString() : null,
    },
  });
  if (error) {
    console.error('consent update failed', error.code ?? error.name);
    return { error: 'generic' };
  }
  redirect(next);
}

// "Not now": sign out. The account Google created has no privacy consent, so the
// incomplete-accounts job deletes it after 7 days (decision 2026-12-21).
export async function declineConsent(fd: FormData) {
  const locale = fd.get('locale') === 'en' ? 'en' : 'he';
  try {
    const supabase = await createClient();
    await supabase.auth.signOut();
  } catch (e) {
    console.error('sign-out threw', e instanceof Error ? e.name : 'unknown');
  }
  redirect(`/${locale}`);
}
