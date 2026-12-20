import { Fragment, type ReactNode } from 'react';

// Inline Markdown used by the legal texts: **bold**, [placeholder], e-mail addresses
// and web addresses. A placeholder is shown marked, so it is never mistaken for
// final text (CLAUDE.md: every placeholder is marked in the UI).
const PHONE = /^\+\d[\d -]{6,}\d$/;
const TOKEN = /(\*\*[^*]+\*\*|\[[^\]]+\]|[\w][\w.+-]*@[\w-]+\.[\w.-]*\w|https?:\/\/[^\s)]+|\+\d[\d -]{6,}\d)/g;

export default function LegalInline({ text }: { text: string }) {
  const out: ReactNode[] = [];
  text.split(TOKEN).forEach((part, i) => {
    if (!part) return;
    if (part.startsWith('**') && part.endsWith('**')) out.push(<strong key={i}><LegalInline text={part.slice(2, -2)} /></strong>);
    else if (part.startsWith('[') && part.endsWith(']')) out.push(<mark key={i} className="placeholder" data-placeholder="legal">{part}</mark>);
    // Phone numbers keep their order inside Hebrew text.
    else if (PHONE.test(part)) out.push(<span key={i} dir="ltr" className="nowrap">{part}</span>);
    else if (/^https?:\/\//.test(part)) out.push(<a key={i} href={part} dir="ltr">{part}</a>);
    else if (/^[\w.+-]+@/.test(part)) out.push(<a key={i} href={`mailto:${part}`} dir="ltr">{part}</a>);
    else out.push(<Fragment key={i}>{part}</Fragment>);
  });
  return <>{out}</>;
}
