'use client';

import { useEffect } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import StatusCard from '@/components/StatusCard';

// Shown when a page throws. Never shows the error itself to the visitor.
export default function ErrorPage({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  const t = useTranslations('error');
  const locale = useLocale();
  useEffect(() => {
    // The digest links to the server log entry without exposing details.
    console.error('page error', error.digest ?? error.name);
  }, [error]);
  return (
    <main id="main" className="authc-page authc-main">
      <title>{`${t('metaTitle')} | Meroz in Italia`}</title>
      <div className="authc-card">
        <StatusCard title={t('title')} body={t('body')} homeHref={`/${locale}`} homeLabel={t('home')} waLabel={t('whatsapp')}
          extra={<button type="button" onClick={reset} className="btn btn-outline-green btn-block">{t('retry')}</button>} />
      </div>
    </main>
  );
}
