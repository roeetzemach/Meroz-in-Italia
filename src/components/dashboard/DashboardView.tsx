import Image from 'next/image';
import { getTranslations } from 'next-intl/server';
import { signOutAction } from '@/app/actions/signout';
import { WhatsAppIcon } from '@/components/home/icons';
import { whatsappLink } from '@/lib/contact';

export type DashboardData = { locale: string; firstName: string | null; serviceId: string | null };

type Service = { id: string; title: string; includes: string[] };

// Client area shell (artboard "אזור הלקוחות"), M1 scope: only what is real today,
// the visitor's name and chosen service. Progress, meeting, payments,
// questionnaire and files cards arrive with M3, when that data exists.
export default async function DashboardView({ locale, firstName, serviceId }: DashboardData) {
  const t = await getTranslations('dashboard');
  const h = await getTranslations('home.header');
  const svc = await getTranslations('home.services');
  const service = (svc.raw('items') as Service[]).find((s) => s.id === serviceId) ?? null;
  const alt = locale === 'he' ? 'en' : 'he';

  return (
    <div className="dash-page">
      <a href="#main" className="skip-link">{h('skip')}</a>
      <header className="dash-header">
        <div className="dash-header-inner">
          <a href={`/${locale}`} className="brand" aria-label={h('homeLabel')}>
            <Image src="/logo.png" alt="" width={44} height={44} className="brand-logo" />
            <span className="brand-text" aria-hidden="true"><span className="brand-name">Meroz</span>{' '}<span className="brand-italia" lang="it">In Italia</span></span>
          </a>
          <nav aria-label={t('navLabel')} className="dash-nav">
            <a href={`/${alt}/dashboard`} hrefLang={alt} lang={alt} className="header-link header-lang" aria-label={h('langSwitchLabel')}>{h('langSwitch')}</a>
            <a href={`/${locale}/dashboard`} aria-current="page" className="header-link dash-current">{t('myArea')}</a>
            <form action={signOutAction}>
              <input type="hidden" name="locale" value={locale} />
              <button type="submit" className="header-link link-plain">{t('signOut')}</button>
            </form>
          </nav>
        </div>
      </header>

      <main id="main" className="dash-main">
        <div className="dash-hello">
          <h1 className="dash-title">{firstName ? t('greeting', { name: firstName }) : t('greetingNoName')}</h1>
          {service ? <p className="dash-sub">{service.id === 'full_planning' ? t('subtitleFullPlanning') : t('subtitleCall')}</p> : null}
        </div>

        <div className="dash-grid">
          {service ? (
            <section className="dash-card" aria-labelledby="dash-service">
              <h2 id="dash-service" className="dash-card-title">{t('serviceTitle')}</h2>
              <p className="dash-service-name">{service.title}</p>
              <ul className="dash-checks">
                {service.includes.map((i) => (
                  <li key={i}><svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--burgundy)" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg><span>{i}</span></li>
                ))}
              </ul>
            </section>
          ) : (
            <section className="dash-card dash-card-wide" aria-labelledby="dash-start">
              <h2 id="dash-start" className="dash-card-title">{t('noServiceTitle')}</h2>
              <p>{t('noServiceBody')}</p>
              <a href={`/${locale}#services`} className="btn btn-burgundy btn-block">{t('noServiceAction')}</a>
              <a href={whatsappLink()} className="authc-link">{t('noServiceSecondary')}</a>
            </section>
          )}

          <section className="dash-card" aria-labelledby="dash-help">
            <h2 id="dash-help" className="dash-card-title">{t('helpTitle')}</h2>
            <p>{t('helpBody')}</p>
            <a href={whatsappLink()} className="btn btn-burgundy btn-block dash-push"><WhatsAppIcon size={20} /> {t('helpAction')}</a>
          </section>
        </div>
      </main>
    </div>
  );
}
