'use client';

import { useActionState, useEffect } from 'react';
import { useTranslations } from 'next-intl';
import { submitCallback, type CallbackState } from '@/app/actions/callback';
import { whatsappLink } from '@/lib/contact';
import { PHONE_COUNTRIES, PHONE_DIAL, PREFERRED_TIMES } from '@/lib/callback';

type Props = { locale: string; services: { id: string; title: string }[] };

// A plain <form> posting to a server action: works with JavaScript off, and every
// state (sending, field error, form error) has visible text.
export default function CallbackForm({ locale, services }: Props) {
  const t = useTranslations('home.callback');
  const [state, action, pending] = useActionState<CallbackState, FormData>(submitCallback, {});
  const v = state.values;
  const fe = state.fieldErrors ?? {};

  // A service card's button jumps here; its service is then already chosen. Without
  // JavaScript the jump still works and the visitor picks the service.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const id = (e.target as Element | null)?.closest?.('[data-callback-service]')?.getAttribute('data-callback-service');
      const select = document.getElementById('cb-service') as HTMLSelectElement | null;
      if (id && select) select.value = id;
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, []);

  // React resets a form after its action runs; a select only takes a new defaultValue
  // when it remounts, hence the keys below, so a picked value survives a field error.

  return (
    <form id="callback" action={action} noValidate className="callback-form" aria-labelledby="callback-title">
      <h3 id="callback-title" className="callback-title">{t('title')}</h3>

      {state.formError ? (
        <p role="alert" className="form-alert">
          {t(state.formError)}{' '}
          <a href={whatsappLink()}>{t('whatsappLink')}</a>
        </p>
      ) : null}

      <input type="hidden" name="locale" value={locale} />
      <div className="hp-field" hidden aria-hidden="true">
        {/* Spam trap, fully hidden (display: none) so neither people nor AI agents meet it
            (agent walkthrough, M1); its label still says to leave it empty. */}
        <label>{t('honeypot')}<input type="text" name="website" tabIndex={-1} autoComplete="off" /></label>
      </div>

      <div className="field">
        <label htmlFor="cb-name">{t('nameLabel')}</label>
        <input id="cb-name" name="name" type="text" autoComplete="name" defaultValue={v?.name}
          aria-invalid={fe.name ? true : undefined} aria-describedby={fe.name ? 'cb-name-err' : undefined} maxLength={100} />
        {fe.name ? <p id="cb-name-err" className="field-error">{t(fe.name)}</p> : null}
      </div>

      <div className="field">
        <label htmlFor="cb-phone">{t('phoneLabel')}</label>
        {/* Country code first, then the number: always left to right, as numbers are written. */}
        <div className="phone-row" dir="ltr">
          <label htmlFor="cb-country" className="sr-only">{t('countryLabel')}</label>
          <select key={`c-${v?.country ?? 'IL'}`} id="cb-country" name="country" defaultValue={v?.country ?? 'IL'} className="phone-country">
            {PHONE_COUNTRIES.map((c) => (
              <option key={c} value={c}>{`${t(`countries.${c}`)} \u2066+${PHONE_DIAL[c]}\u2069`}</option>
            ))}
          </select>
          <input id="cb-phone" name="phone" type="tel" inputMode="tel" autoComplete="tel" defaultValue={v?.phone}
            aria-invalid={fe.phone ? true : undefined}
            aria-describedby={fe.phone ? 'cb-phone-err cb-phone-help' : 'cb-phone-help'} maxLength={25} />
        </div>
        <p id="cb-phone-help" className="field-help">{t('phoneHelp')}</p>
        {fe.phone ? <p id="cb-phone-err" className="field-error">{t(fe.phone)}</p> : null}
      </div>

      <div className="field">
        <label htmlFor="cb-service">{t('serviceLabel')}</label>
        <select key={`s-${v?.service ?? 'not_sure'}`} id="cb-service" name="service" defaultValue={v?.service ?? 'not_sure'}>
          {services.map((s) => <option key={s.id} value={s.id}>{s.title}</option>)}
          <option value="not_sure">{t('notSure')}</option>
        </select>
      </div>

      <div className="field">
        <label htmlFor="cb-time">{t('timeLabel')}</label>
        <select key={`t-${v?.preferredTime ?? 'any'}`} id="cb-time" name="preferredTime" defaultValue={v?.preferredTime ?? 'any'}>
          {PREFERRED_TIMES.map((p) => <option key={p} value={p}>{t(`times.${p}`)}</option>)}
        </select>
      </div>

      <button type="submit" className="btn btn-burgundy btn-lg btn-block" disabled={pending} aria-disabled={pending}>
        {pending ? t('submitting') : t('submit')}
      </button>

      <p className="callback-privacy">
        {t.rich('privacyNotice', { link: (chunks) => <a href={`/${locale}/privacy`}>{chunks}</a> })}
      </p>
    </form>
  );
}
