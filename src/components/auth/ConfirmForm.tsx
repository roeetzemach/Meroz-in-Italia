'use client';

import { useActionState } from 'react';
import { useTranslations } from 'next-intl';
import { confirmEmailLink, type ConfirmState } from '@/app/actions/confirm';

type Props = { locale: string; tokenHash: string; type: string; next: string };

export default function ConfirmForm({ locale, tokenHash, type, next }: Props) {
  const t = useTranslations('auth.confirm');
  const [state, action, pending] = useActionState<ConfirmState, FormData>(confirmEmailLink, {});
  const recovery = type === 'recovery';

  if (state.failed) {
    return (
      <div className="authc-stack">
        <p role="alert" className="form-alert">{t('expired')}</p>
        <a href={recovery ? `/${locale}/auth/forgot-password` : `/${locale}/auth/login`} className="btn btn-burgundy btn-lg btn-block">{t('newLink')}</a>
      </div>
    );
  }

  return (
    <form action={action} className="authc-stack">
      <input type="hidden" name="locale" value={locale} />
      <input type="hidden" name="token_hash" value={tokenHash} />
      <input type="hidden" name="type" value={type} />
      <input type="hidden" name="next" value={next} />
      <button type="submit" className="btn btn-burgundy btn-lg btn-block" disabled={pending}>
        {pending ? t('submitting') : recovery ? t('submitRecovery') : t('submit')}
      </button>
    </form>
  );
}
