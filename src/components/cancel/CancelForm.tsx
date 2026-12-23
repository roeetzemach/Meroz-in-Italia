'use client';

import { useActionState } from 'react';
import { useTranslations } from 'next-intl';
import { submitCancel, type CancelState } from '@/app/actions/cancel';
import { CANCEL_SERVICES } from '@/lib/cancel';
import { whatsappLink } from '@/lib/contact';

// Plain form posting to a server action: works with JavaScript off. No spam trap
// here: a cancellation notice must never be dropped silently.
export default function CancelForm({ locale }: { locale: string }) {
  const t = useTranslations('cancel');
  const [state, action, pending] = useActionState<CancelState, FormData>(submitCancel, {});
  const v = state.values;
  const fe = state.fieldErrors ?? {};
  return (
    <form action={action} noValidate className="callback-form cancel-form" aria-label={t('title')}>
      {state.formError ? (
        <p role="alert" className="form-alert">{t(state.formError)} <a href={whatsappLink(t('waMsg'))}>{t('whatsapp')}</a></p>
      ) : null}
      <input type="hidden" name="locale" value={locale} />
      <div className="field">
        <label htmlFor="cx-name">{t('nameLabel')}</label>
        <input id="cx-name" name="name" type="text" autoComplete="name" defaultValue={v?.name} maxLength={100}
          aria-invalid={fe.name ? true : undefined} aria-describedby={fe.name ? 'cx-name-err' : undefined} />
        {fe.name ? <p id="cx-name-err" className="field-error">{t(fe.name)}</p> : null}
      </div>
      <div className="field">
        <label htmlFor="cx-contact">{t('contactLabel')}</label>
        <input id="cx-contact" name="contact" type="text" dir="ltr" autoComplete="email" defaultValue={v?.contact} maxLength={254}
          aria-invalid={fe.contact ? true : undefined} aria-describedby={fe.contact ? 'cx-contact-err cx-contact-help' : 'cx-contact-help'} />
        <p id="cx-contact-help" className="field-help">{t('contactHelp')}</p>
        {fe.contact ? <p id="cx-contact-err" className="field-error">{t(fe.contact)}</p> : null}
      </div>
      <div className="field">
        <label htmlFor="cx-service">{t('serviceLabel')}</label>
        <select key={v?.service ?? 'other'} id="cx-service" name="service" defaultValue={v?.service ?? 'other'}>
          {CANCEL_SERVICES.map((s) => <option key={s} value={s}>{t(`services.${s}`)}</option>)}
        </select>
      </div>
      <div className="field">
        <label htmlFor="cx-note">{t('noteLabel')}</label>
        <textarea id="cx-note" name="note" defaultValue={v?.note} maxLength={1000} />
      </div>
      <button type="submit" className="btn btn-burgundy btn-lg btn-block" disabled={pending} aria-disabled={pending}>
        {pending ? t('submitting') : t('submit')}
      </button>
      <p className="callback-privacy">{t.rich('privacy', { link: (c) => <a href={`/${locale}/privacy`}>{c}</a> })}</p>
    </form>
  );
}
