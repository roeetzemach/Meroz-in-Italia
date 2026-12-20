import type { ReactNode } from 'react';
import { WhatsAppIcon } from '@/components/home/icons';
import { whatsappLink } from '@/lib/contact';

// The not-found artboard: big code, heading, text, home button, WhatsApp button.
export default function StatusCard({ code, title, body, homeHref, homeLabel, waLabel, extra }: {
  code?: string; title: string; body: string; homeHref: string; homeLabel: string; waLabel: string; extra?: ReactNode;
}) {
  return (
    <div className="status-card">
      {code ? <p className="status-code" aria-hidden="true">{code}</p> : null}
      <h1 className="status-title">{title}</h1>
      <p className="authc-sub">{body}</p>
      {extra}
      <a href={homeHref} className="btn btn-burgundy btn-lg btn-block">{homeLabel}</a>
      <a href={whatsappLink()} className="btn btn-outline-green btn-block"><WhatsAppIcon /> {waLabel}</a>
    </div>
  );
}
