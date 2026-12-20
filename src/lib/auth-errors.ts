// Maps a Supabase auth error to one of our translated messages (auth.errors.*).
// Never shows Supabase's own text to a visitor.
export type AuthErrorKey =
  | 'invalidCredentials' | 'emailNotConfirmed' | 'tooManyAttempts' | 'emailRateLimit'
  | 'emailInUse' | 'passwordTooShort' | 'emailInvalid' | 'offline' | 'generic';

type Err = { code?: string; status?: number; name?: string } | null | undefined;

export function authErrorKey(error: Err): AuthErrorKey {
  if (!error) return 'generic';
  switch (error.code) {
    case 'invalid_credentials': return 'invalidCredentials';
    case 'email_not_confirmed': return 'emailNotConfirmed';
    case 'over_email_send_rate_limit': return 'emailRateLimit';
    case 'over_request_rate_limit': return 'tooManyAttempts';
    case 'user_already_exists':
    case 'email_exists': return 'emailInUse';
    case 'weak_password': return 'passwordTooShort';
    case 'email_address_invalid': return 'emailInvalid';
  }
  if (error.status === 429) return 'tooManyAttempts';
  if (error.name === 'AuthRetryableFetchError' || error.status === 0) return 'offline';
  return 'generic';
}
