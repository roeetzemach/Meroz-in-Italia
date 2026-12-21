'use client';

import { useActionState } from 'react';
import { useTranslations } from 'next-intl';
import { registerAction, type RegisterState } from '@/app/actions/auth';
import GoogleIcon from './GoogleIcon';

type Props = { locale: string; service: string | null };

export default function RegisterForm({ locale, service }: Props) {
  const t = useTranslations('auth.register');
  const e = useTranslations('auth.errors');
  const [state, action, pending] = useActionState<RegisterState, FormData>(registerAction, {});
  const fe = state.fieldErrors ?? {};
  const v = state.values;
  function link(path: string) {
    return function LinkChunk(c: React.ReactNode) { return <a href={`/${locale}${path}`}>{c}</a>; };
  }

  if (state.sentTo) {
    return (
      <div role="status" className="authc-stack">
        <h2 className="authc-h2">{t('successHeading')}</h2>
        <p>{t('successBody', { email: state.sentTo })}</p>
        <a href={`/${locale}/auth/login`} className="btn btn-outline-green btn-block">{t('goToLogin')}</a>
      </div>
    );
  }

  const describe = (id: string, err: unknown, help?: string) =>
    [err ? `${id}-err` : null, help ?? null].filter(Boolean).join(' ') || undefined;

  return (
    <>
      <form action={action} className="authc-stack">
        <input type="hidden" name="locale" value={locale} />
        <input type="hidden" name="service" value={service ?? ''} />
        <button type="submit" name="intent" value="google" className="btn btn-google btn-block" disabled={pending}>
          <GoogleIcon /> {t('googleButton')}
        </button>
        <p className="authc-small">{t('googleNotice')}</p>
      </form>
      <div className="authc-divider"><span aria-hidden="true" />{t('orDivider')}<span aria-hidden="true" /></div>

      <form action={action} noValidate className="authc-stack">
        <input type="hidden" name="locale" value={locale} />
        <input type="hidden" name="service" value={service ?? ''} />
        {state.formError ? (
          <p role="alert" className="form-alert">
            {state.formError === 'emailInUse'
              ? e.rich('emailInUse', { login: link('/auth/login'), reset: link('/auth/forgot-password') })
              : e(state.formError)}
          </p>
        ) : null}

        <div className="field">
          <label htmlFor="rg-name">{t('fullName')}</label>
          <input id="rg-name" name="fullName" type="text" autoComplete="name" defaultValue={v?.fullName} maxLength={100}
            aria-invalid={fe.fullName ? true : undefined} aria-describedby={describe('rg-name', fe.fullName)} />
          {fe.fullName ? <p id="rg-name-err" className="field-error">{e(fe.fullName)}</p> : null}
        </div>
        <div className="field">
          <label htmlFor="rg-email">{t('email')}</label>
          <input id="rg-email" name="email" type="email" autoComplete="email" inputMode="email" dir="ltr" defaultValue={v?.email}
            aria-invalid={fe.email ? true : undefined} aria-describedby={describe('rg-email', fe.email, 'rg-email-help')} />
          <p id="rg-email-help" className="field-help">{t('emailHelp')}</p>
          {fe.email ? <p id="rg-email-err" className="field-error">{e(fe.email)}</p> : null}
        </div>
        <div className="field">
          <label htmlFor="rg-phone">{t('phone')}</label>
          <input id="rg-phone" name="phone" type="tel" autoComplete="tel" inputMode="tel" dir="ltr" defaultValue={v?.phone} maxLength={25}
            aria-invalid={fe.phone ? true : undefined} aria-describedby={describe('rg-phone', fe.phone, 'rg-phone-help')} />
          <p id="rg-phone-help" className="field-help">{t('phoneHelp')}</p>
          {fe.phone ? <p id="rg-phone-err" className="field-error">{e(fe.phone)}</p> : null}
        </div>
        <div className="field">
          <label htmlFor="rg-password">{t('password')}</label>
          <input id="rg-password" name="password" type="password" autoComplete="new-password" dir="ltr" minLength={8}
            aria-invalid={fe.password ? true : undefined} aria-describedby={describe('rg-password', fe.password, 'rg-password-help')} />
          <p id="rg-password-help" className="field-help">{t('passwordHint')}</p>
          {fe.password ? <p id="rg-password-err" className="field-error">{e(fe.password)}</p> : null}
        </div>

        <p className="authc-small" id="rg-privacy-notice">{t('privacyNotice')}</p>
        <div className="check-field">
          <input id="rg-privacy" name="privacy" type="checkbox" aria-invalid={fe.privacy ? true : undefined}
            aria-describedby={describe('rg-privacy', fe.privacy, 'rg-privacy-notice')} />
          <label htmlFor="rg-privacy">{t.rich('privacyCheckbox', { link: link('/privacy') })}</label>
        </div>
        {fe.privacy ? <p id="rg-privacy-err" className="field-error">{e(fe.privacy)}</p> : null}
        {/* Optional and unticked: marketing needs its own consent (Italian Privacy Code s.130). */}
        <div className="check-field">
          <input id="rg-marketing" name="marketing" type="checkbox" />
          <label htmlFor="rg-marketing">{t('marketingCheckbox')}</label>
        </div>

        <button type="submit" name="intent" value="email" className="btn btn-burgundy btn-lg btn-block" disabled={pending}>
          {pending ? t('submitting') : t('registerButton')}
        </button>
      </form>
    </>
  );
}
