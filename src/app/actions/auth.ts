'use server';

import { headers } from 'next/headers';
import { redirect } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';
import { authEmailDryRun } from '@/lib/auth-dry-run';
import { authErrorKey, type AuthErrorKey } from '@/lib/auth-errors';
import { confirmUrl, safeNext } from '@/lib/auth-links';
import { normalizePhone, PRIVACY_POLICY_VERSION } from '@/lib/callback';

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const SERVICES = ['full_planning', 'consultation', 'existing_trip'] as const;

async function origin() {
  const h = await headers();
  const o = h.get('origin');
  if (o) return o;
  return `${h.get('x-forwarded-proto') ?? 'https'}://${h.get('x-forwarded-host') ?? h.get('host')}`;
}

const str = (fd: FormData, k: string) => String(fd.get(k) ?? '').trim();
const localeOf = (fd: FormData) => (fd.get('locale') === 'en' ? 'en' : 'he');

async function google(locale: string, next: string): Promise<never> {
  const supabase = await createClient();
  const redirectTo = `${await origin()}/${locale}/auth/callback?redirectTo=${encodeURIComponent(next)}`;
  const { data, error } = await supabase.auth.signInWithOAuth({ provider: 'google', options: { redirectTo } });
  if (error || !data.url) {
    console.error('google sign-in start failed', error?.code ?? 'no url');
    redirect(`/${locale}/auth/login?error=callback_failed`);
  }
  redirect(data.url);
}

// ── Sign in ────────────────────────────────────────────────────────────────
export type LoginState = {
  email?: string;
  fieldErrors?: { email?: 'emailRequired' | 'emailInvalid'; password?: 'passwordRequiredLogin' };
  formError?: AuthErrorKey;
  linkSentTo?: string;
  confirmationResent?: boolean;
};

export async function loginAction(_prev: LoginState, fd: FormData): Promise<LoginState> {
  const locale = localeOf(fd);
  const intent = str(fd, 'intent');
  const next = safeNext(str(fd, 'next'), `/${locale}/dashboard`);
  if (intent === 'google') return google(locale, next);

  const email = str(fd, 'email');
  const password = String(fd.get('password') ?? '');
  const fieldErrors: LoginState['fieldErrors'] = {};
  if (!email) fieldErrors.email = 'emailRequired';
  else if (!EMAIL.test(email)) fieldErrors.email = 'emailInvalid';
  if (intent === 'password' && !password) fieldErrors.password = 'passwordRequiredLogin';
  if (fieldErrors.email || fieldErrors.password) return { email, fieldErrors };

  try {
    const supabase = await createClient();
    if (intent === 'magic') {
      if (!authEmailDryRun) {
        // Accounts are opened only through registration, where the privacy notice is shown.
        const { error } = await supabase.auth.signInWithOtp({
          email,
          options: { emailRedirectTo: confirmUrl(await origin(), locale), shouldCreateUser: false },
        });
        // An unknown address gets the same answer, so the page never reveals who has an account.
        if (error && error.code !== 'otp_disabled' && error.code !== 'signup_disabled' && error.code !== 'user_not_found') {
          console.error('magic link failed', error.code ?? error.status);
          return { email, formError: authErrorKey(error) };
        }
      }
      return { linkSentTo: email };
    }
    if (intent === 'resend') {
      if (!authEmailDryRun) {
        const { error } = await supabase.auth.resend({ type: 'signup', email, options: { emailRedirectTo: confirmUrl(await origin(), locale) } });
        if (error) return { email, formError: authErrorKey(error) };
      }
      return { email, confirmationResent: true };
    }
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) {
      console.error('password sign-in failed', error.code ?? error.status);
      return { email, formError: authErrorKey(error) };
    }
  } catch (e) {
    console.error('sign-in threw', e instanceof Error ? e.name : 'unknown');
    return { email, formError: 'generic' };
  }
  redirect(next);
}

// ── Register ───────────────────────────────────────────────────────────────
export type RegisterState = {
  values?: { fullName: string; email: string; phone: string };
  fieldErrors?: {
    fullName?: 'fullNameRequired';
    email?: 'emailRequired' | 'emailInvalid';
    phone?: 'phoneRequired' | 'phoneInvalid';
    password?: 'passwordRequired' | 'passwordTooShort';
    privacy?: 'privacyRequired';
  };
  formError?: AuthErrorKey;
  sentTo?: string;
};

export async function registerAction(_prev: RegisterState, fd: FormData): Promise<RegisterState> {
  const locale = localeOf(fd);
  const serviceRaw = str(fd, 'service');
  const service = (SERVICES as readonly string[]).includes(serviceRaw) ? serviceRaw : null;
  if (str(fd, 'intent') === 'google') return google(locale, `/${locale}/dashboard`);

  const values = { fullName: str(fd, 'fullName'), email: str(fd, 'email'), phone: str(fd, 'phone') };
  const password = String(fd.get('password') ?? '');
  const phone = normalizePhone(values.phone);
  const fe: NonNullable<RegisterState['fieldErrors']> = {};
  if (!values.fullName) fe.fullName = 'fullNameRequired';
  if (!values.email) fe.email = 'emailRequired';
  else if (!EMAIL.test(values.email)) fe.email = 'emailInvalid';
  if (!values.phone) fe.phone = 'phoneRequired';
  else if (!/^\+?[0-9]{9,15}$/.test(phone)) fe.phone = 'phoneInvalid';
  if (!password) fe.password = 'passwordRequired';
  else if (password.length < 8) fe.password = 'passwordTooShort';
  if (fd.get('privacy') !== 'on') fe.privacy = 'privacyRequired';
  if (Object.keys(fe).length) return { values, fieldErrors: fe };

  if (!authEmailDryRun) {
    try {
      const supabase = await createClient();
      const [first, ...rest] = values.fullName.split(/\s+/);
      const { data, error } = await supabase.auth.signUp({
        email: values.email,
        password,
        options: {
          emailRedirectTo: confirmUrl(await origin(), locale),
          data: {
            full_name: values.fullName,
            first_name: first,
            last_name: rest.join(' ') || null,
            phone,
            service_type: service,
            locale,
            // Proof of consent (content/legal/privacy-notes.md, implementation requirements).
            privacy_consent_at: new Date().toISOString(),
            privacy_policy_version: PRIVACY_POLICY_VERSION,
            // Separate, optional marketing consent: its time, or null when not ticked.
            marketing_consent_at: fd.get('marketing') === 'on' ? new Date().toISOString() : null,
          },
        },
      });
      if (error) {
        console.error('sign-up failed', error.code ?? error.status);
        return { values, formError: authErrorKey(error) };
      }
      // With email confirmation on, an existing address returns a user with no identities.
      if (data.user && data.user.identities?.length === 0) return { values, formError: 'emailInUse' };
    } catch (e) {
      console.error('sign-up threw', e instanceof Error ? e.name : 'unknown');
      return { values, formError: 'generic' };
    }
  }
  return { sentTo: values.email };
}
