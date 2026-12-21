'use client';

import { useActionState } from 'react';
import { useTranslations } from 'next-intl';
import { giveConsent, declineConsent, type ConsentState } from '@/app/actions/consent';

// The register form's privacy notice and checkbox, shown once to accounts that
// skipped the register form (first Google sign-in). Works without JavaScript.
export default function ConsentForm({ locale, next }: { locale: string; next: string }) {
  const t = useTranslations('auth.consent');
  const r = useTranslations('auth.register');
  const e = useTranslations('auth.errors');
  const [state, action, pending] = useActionState<ConsentState, FormData>(giveConsent, {});
  const err = state.error === 'required' ? t('required') : state.error ? e('generic') : null;

  return (
    <>
      <form action={action} method="post" noValidate className="authc-stack">
        <input type="hidden" name="locale" value={locale} />
        <input type="hidden" name="next" value={next} />
        {err ? <div className="form-alert" role="alert"><p>{err}</p></div> : null}
        <p className="authc-small" id="cs-privacy-notice">{r('privacyNotice')}</p>
        <div className="check-field">
          <input id="cs-privacy" name="privacy" type="checkbox" aria-invalid={state.error === 'required' ? true : undefined}
            aria-describedby="cs-privacy-notice" />
          <label htmlFor="cs-privacy">{r.rich('privacyCheckbox', { link: (c) => <a href={`/${locale}/privacy`}>{c}</a> })}</label>
        </div>
        <div className="check-field">
          <input id="cs-marketing" name="marketing" type="checkbox" />
          <label htmlFor="cs-marketing">{r('marketingCheckbox')}</label>
        </div>
        <button type="submit" className="btn btn-burgundy btn-lg btn-block" disabled={pending}>
          {pending ? t('submitting') : t('continue')}
        </button>
      </form>
      <form action={declineConsent} method="post" className="authc-foot">
        <input type="hidden" name="locale" value={locale} />
        <button type="submit" className="link-button">{t('decline')}</button>
      </form>
    </>
  );
}
