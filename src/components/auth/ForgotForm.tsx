'use client';

import { useActionState } from 'react';
import { useTranslations } from 'next-intl';
import { requestPasswordReset, type ForgotState } from '@/app/actions/password';
import { whatsappLink } from '@/lib/contact';

export default function ForgotForm({ locale }: { locale: string }) {
  const t = useTranslations('auth.forgot');
  const [state, action, pending] = useActionState<ForgotState, FormData>(requestPasswordReset, {});

  if (state.sentTo) {
    return (
      <div role="status" className="authc-stack">
        <h2 className="authc-h2">{t('sentTitle')}</h2>
        <p>{t('sentBody', { email: state.sentTo })}</p>
        <p className="authc-small">{t.rich('help', { wa: (c) => <a href={whatsappLink()}>{c}</a> })}</p>
      </div>
    );
  }

  return (
    <form action={action} noValidate className="authc-stack">
      {state.formError ? <p role="alert" className="form-alert">{t(`errors.${state.formError}`)}</p> : null}
      <input type="hidden" name="locale" value={locale} />
      <div className="field">
        <label htmlFor="fp-email">{t('emailLabel')}</label>
        <input id="fp-email" name="email" type="email" autoComplete="email" dir="ltr" defaultValue={state.email}
          aria-invalid={state.fieldError ? true : undefined} aria-describedby={state.fieldError ? 'fp-email-err' : undefined} />
        {state.fieldError ? <p id="fp-email-err" className="field-error">{t(`errors.email.${state.fieldError}`)}</p> : null}
      </div>
      <button type="submit" className="btn btn-burgundy btn-lg btn-block" disabled={pending}>
        {pending ? t('submitting') : t('submit')}
      </button>
      <p className="authc-small">{t.rich('help', { wa: (c) => <a href={whatsappLink()}>{c}</a> })}</p>
    </form>
  );
}
