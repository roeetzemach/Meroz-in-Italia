import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';
import LegalInline from '@/components/legal/LegalInline';
import { EMAIL } from '@/lib/contact';
import { LEGAL_DOCS, isLegalDoc, loadLegal, type Block } from '@/lib/legal';

type Props = { params: Promise<{ locale: string; legal: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return ['he', 'en'].flatMap((locale) => LEGAL_DOCS.map((legal) => ({ locale, legal })));
}

function load(locale: string, legal: string) {
  if (!isLegalDoc(legal)) notFound();
  return loadLegal(legal, locale === 'en' ? 'en' : 'he');
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, legal } = await params;
  const doc = load(locale, legal);
  return {
    title: `${doc.title} | Meroz in Italia`,
    // A text that is not approved must not be indexed as the business's legal terms.
    robots: doc.status === 'approved' ? undefined : { index: false, follow: true },
    alternates: { languages: { he: `/he/${legal}`, en: `/en/${legal}` } },
  };
}

function plain(text: string) {
  return text.replace(/\*\*/g, '');
}

function BlockView({ b }: { b: Block }) {
  switch (b.type) {
    case 'h2': return <h2 id={b.id} className="legal-h2"><LegalInline text={b.text} /></h2>;
    case 'h3': return <h3 className="legal-h3"><LegalInline text={b.text} /></h3>;
    case 'p': return <p><LegalInline text={b.text} /></p>;
    case 'ul': return <ul>{b.items.map((t, i) => <li key={i}><LegalInline text={t} /></li>)}</ul>;
    case 'ol': return <ol start={b.start}>{b.items.map((t, i) => <li key={i}><LegalInline text={t} /></li>)}</ol>;
    case 'table':
      return (
        <div className="legal-table-wrap">
          <table className="legal-table">
            <thead><tr>{b.head.map((h, i) => <th key={i} scope="col"><LegalInline text={h} /></th>)}</tr></thead>
            <tbody>{b.rows.map((r, i) => <tr key={i}>{r.map((c, j) => <td key={j}><LegalInline text={c} /></td>)}</tr>)}</tbody>
          </table>
        </div>
      );
  }
}

export default async function LegalPage({ params }: Props) {
  const { locale, legal } = await params;
  setRequestLocale(locale);
  const doc = load(locale, legal);
  const t = await getTranslations('legal');
  const alt = locale === 'he' ? 'en' : 'he';
  const headings = doc.blocks.filter((b): b is Extract<Block, { type: 'h2' }> => b.type === 'h2');

  return (
    <div id="top">
      <SiteHeader locale={locale} altLocaleHref={`/${alt}/${legal}`} />
      <main id="main">
        <div className="legal-hero">
          <div className="legal-hero-inner">
            <nav aria-label={t('docsNav')} className="legal-tabs">
              {LEGAL_DOCS.map((d) => (
                <a key={d} href={`/${locale}/${d}`} aria-current={d === legal ? 'page' : undefined} className="legal-tab">{t(`docs.${d}`)}</a>
              ))}
            </nav>
            <h1 className="legal-title">{doc.title}</h1>
            <p className="legal-meta">
              {doc.updated ? <><LegalInline text={doc.updated} /> · </> : null}{t('business')}
            </p>
            {doc.status !== 'approved' ? (
              <p className="legal-draft" role="note" data-placeholder="legal-draft">
                <strong>{t('draftTitle')}</strong> {t('draftBody')}
              </p>
            ) : null}
          </div>
        </div>
        <div className="legal-body">
          {headings.length > 1 ? (
            <nav aria-labelledby="toc-title" className="legal-toc">
              <h2 id="toc-title" className="legal-toc-title">{t('toc')}</h2>
              <ol>{headings.map((h) => <li key={h.id}><a href={`#${h.id}`}>{plain(h.text)}</a></li>)}</ol>
            </nav>
          ) : null}
          <article className="legal-article">
            {doc.blocks.map((b, i) => <BlockView key={i} b={b} />)}
            <aside className="legal-contact" aria-labelledby="legal-contact-title">
              <h2 id="legal-contact-title" className="legal-contact-title">{t(`contactTitle.${legal}`)}</h2>
              <p>{t.rich('contactBody', { email: () => <a href={`mailto:${EMAIL}`} dir="ltr">{EMAIL}</a> })}</p>
            </aside>
          </article>
        </div>
      </main>
      <SiteFooter locale={locale} />
    </div>
  );
}
