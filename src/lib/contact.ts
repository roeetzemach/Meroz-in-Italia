// Contact details shown on the site. One place, so a change is one edit.
// WhatsApp number: the live site has always linked the Italian number. Which number
// Roy wants published is an open question (STATE, Human queue).
export const WHATSAPP_NUMBER = '393517231156';
export const PHONE_DISPLAY = '+39 351 723 1156';
export const PHONE_TEL = '+393517231156';
export const EMAIL = 'info@merozinitalia.com';
export const INSTAGRAM_URL = 'https://www.instagram.com/meroz_in_toscana/';
export const INSTAGRAM_HANDLE = '@Meroz_In_Toscana';

export function whatsappLink(message?: string) {
  const base = `https://wa.me/${WHATSAPP_NUMBER}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}
