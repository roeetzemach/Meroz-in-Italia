// Where Supabase email links land. Every email flow returns to /{locale}/auth/confirm
// (password reset to /{locale}/auth/reset-password), with no query string, so the
// email templates can append ?token_hash=...&type=... to {{ .RedirectTo }}.
// See docs/agent/supabase-email-templates.md.

export const EMAIL_OTP_TYPES = ['email', 'signup', 'magiclink', 'recovery', 'invite', 'email_change'] as const;
export type EmailOtpType = (typeof EMAIL_OTP_TYPES)[number];

export function isEmailOtpType(s: string | null): s is EmailOtpType {
  return !!s && (EMAIL_OTP_TYPES as readonly string[]).includes(s);
}

export function confirmUrl(origin: string, locale: string) {
  return `${origin}/${locale}/auth/confirm`;
}

export function resetUrl(origin: string, locale: string) {
  return `${origin}/${locale}/auth/reset-password`;
}

/**
 * A path on this site only. Rejects "//host", "https://host", backslashes and
 * control characters (a URL parser drops tabs and newlines, so "/\t/host" would
 * become "//host"), then confirms the parsed URL stays on the same origin.
 */
export function safeNext(next: string | null | undefined, fallback: string) {
  if (!next || !/^\/(?!\/)/.test(next) || next.includes('\\') || /[\u0000-\u001F\u007F]/.test(next)) return fallback;
  try {
    const base = 'https://same.invalid';
    const u = new URL(next, base);
    if (u.origin !== base) return fallback;
    return `${u.pathname}${u.search}${u.hash}`;
  } catch {
    return fallback;
  }
}
