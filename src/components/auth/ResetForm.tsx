'use client';

import { useActionState } from 'react';
import { useTranslations } from 'next-intl';
import { saveNewPassword, type ResetState } from '@/app/actions/password';

export default function ResetForm({ locale }: { locale: string }) {
  const t = useTranslations('auth.reset');
  const [state, action, pending] = useActionState<ResetState, FormData>(saveNewPassword, {});
  const fe = state.fieldErrors ?? {};

  if (state.done) {
    return (
      <div role="status" className="authc-stack">
        <h2 className="authc-h2">{t('successTitle')}</h2>
        <p>{t('successBody')}</p>
        <a href={`/${locale}/dashboard`} className="btn btn-burgundy btn-lg btn-block">{t('successAction')}</a>
      </div>
    );
  }

  return (
    <form action={action} noValidate className="authc-stack">
      {state.formError ? (
        <p role="alert" className="form-alert">
          {t(`errors.${state.formError}`)}
          {state.formError === 'expired' ? <> <a href={`/${locale}/auth/forgot-password`}>{t('newLink')}</a></> : null}
        </p>
      ) : null}
      <div className="field">
        <label htmlFor="rp-password">{t('newPassword')}</label>
        <input id="rp-password" name="password" type="password" autoComplete="new-password" dir="ltr" minLength={8}
          aria-invalid={fe.password ? true : undefined} aria-describedby={fe.password ? 'rp-password-err rp-hint' : 'rp-hint'} />
        <p id="rp-hint" className="field-help">{t('hint')}</p>
        {fe.password ? <p id="rp-password-err" className="field-error">{t(`errors.${fe.password}`)}</p> : null}
      </div>
      <div className="field">
        <label htmlFor="rp-confirm">{t('confirmPassword')}</label>
        <input id="rp-confirm" name="confirm" type="password" autoComplete="new-password" dir="ltr"
          aria-invalid={fe.confirm ? true : undefined} aria-describedby={fe.confirm ? 'rp-confirm-err' : undefined} />
        {fe.confirm ? <p id="rp-confirm-err" className="field-error">{t(`errors.${fe.confirm}`)}</p> : null}
      </div>
      <button type="submit" className="btn btn-burgundy btn-lg btn-block" disabled={pending}>
        {pending ? t('submitting') : t('submit')}
      </button>
    </form>
  );
}
