'use client';

import { useActionState } from 'react';
import { useTranslations } from 'next-intl';
import { loginAction, type LoginState } from '@/app/actions/auth';
import GoogleIcon from './GoogleIcon';

type Props = { locale: string; next: string; initialError: 'callbackFailed' | 'sessionExpired' | null };

// Three ways in, all through server actions so they work without JavaScript:
// Google, email + password, and an email link.
export default function LoginForm({ locale, next, initialError }: Props) {
  const t = useTranslations('auth.login');
  const e = useTranslations('auth.errors');
  const [state, action, pending] = useActionState<LoginState, FormData>(loginAction, {});
  const fe = state.fieldErrors ?? {};
  const shownError = state.formError ?? (Object.keys(state).length === 0 ? initialError : null);

  if (state.linkSentTo) {
    return (
      <div role="status" className="authc-stack">
        <h2 className="authc-h2">{t('magicLinkSentTitle')}</h2>
        <p>{t('magicLinkSentBody', { email: state.linkSentTo })}</p>
        <a href={`/${locale}/auth/login`} className="authc-back">{t('magicLinkTryAgain')}</a>
      </div>
    );
  }

  return (
    <>
      <form action={action}>
        <input type="hidden" name="locale" value={locale} />
        <input type="hidden" name="next" value={next} />
        <button type="submit" name="intent" value="google" className="btn btn-google btn-block" disabled={pending}>
          <GoogleIcon /> {t('googleButton')}
        </button>
      </form>
      <div className="authc-divider"><span aria-hidden="true" />{t('orDivider')}<span aria-hidden="true" /></div>

      <form action={action} noValidate className="authc-stack">
        <input type="hidden" name="locale" value={locale} />
        <input type="hidden" name="next" value={next} />
        {shownError ? (
          <div role="alert" className="form-alert">
            <p>{e(shownError)}</p>
            {state.formError === 'emailNotConfirmed' ? (
              <button type="submit" name="intent" value="resend" className="link-button">{e('resendConfirmation')}</button>
            ) : null}
          </div>
        ) : null}
        {state.confirmationResent ? <p role="status" className="form-note">{t('confirmationResent')}</p> : null}

        <div className="field">
          <label htmlFor="li-email">{t('email')}</label>
          <input id="li-email" name="email" type="email" autoComplete="email" dir="ltr" defaultValue={state.email}
            aria-invalid={fe.email ? true : undefined} aria-describedby={fe.email ? 'li-email-err' : undefined} />
          {fe.email ? <p id="li-email-err" className="field-error">{e(fe.email)}</p> : null}
        </div>
        <div className="field">
          <label htmlFor="li-password">{t('password')}</label>
          <input id="li-password" name="password" type="password" autoComplete="current-password" dir="ltr"
            aria-invalid={fe.password ? true : undefined} aria-describedby={fe.password ? 'li-password-err' : undefined} />
          {fe.password ? <p id="li-password-err" className="field-error">{e(fe.password)}</p> : null}
        </div>
        <a href={`/${locale}/auth/forgot-password`} className="authc-link">{t('forgotPassword')}</a>
        <button type="submit" name="intent" value="password" className="btn btn-burgundy btn-lg btn-block" disabled={pending}>
          {pending ? t('submitting') : t('loginButton')}
        </button>
        <button type="submit" name="intent" value="magic" className="link-button link-button-center" disabled={pending}>
          {t('magicLinkButton')}
        </button>
      </form>
    </>
  );
}
