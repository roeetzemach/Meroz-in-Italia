import { getTranslations } from 'next-intl/server';
import { whatsappLink } from '@/lib/contact';
import { WhatsAppIcon } from './home/icons';

// Always-visible WhatsApp fallback (BRIEF: "WhatsApp stays as an always-visible fallback").
export default async function WhatsAppFloat() {
  const t = await getTranslations('home');
  return (
    <a href={whatsappLink()} className="wa-float" aria-label={t('waFloat')}>
      <WhatsAppIcon size={28} />
    </a>
  );
}
