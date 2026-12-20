status: draft
date: 2026-12-20
language: he
open questions: yes - Roy: the address these notifications go to, charge currency

# roy-payment-received (he)

- To: Roy Meroz, at [the address Roy reads on his phone]
- Trigger: the payment provider confirms a payment
- Sent by: site, through Resend
- Variables: {client_name}, {service}, {payment_type}, {amount}, {currency}, {event_time}, {receipt_number}, {receipt_url}, {client_phone}, {client_email}, {client_whatsapp_url}
- Language: Hebrew only. There is no English file on purpose: Roy is the only recipient
- Notation and fallbacks: content/emails/variables.md

## Subject

התקבל תשלום: {client_name} - {service}

## Preview

סכום: {amount} {currency}. סוג התשלום: {payment_type}.

## Body

רועי, התקבל תשלום באתר.

לקוח: {client_name}
שירות: {service}
סוג התשלום: {payment_type}
סכום: {amount} {currency}
מתי: {event_time}
קבלה: {receipt_number}, {receipt_url}
טלפון: {client_phone}
אימייל: {client_email}

הלקוח קיבל מייל עם הקבלה ועם קישור לקביעת שיחה. כשייקבע מועד תגיע אליך התראה נפרדת.

<!-- IF service=full_planning -->
זו המקדמה. את הצעת המחיר הסופית שולחים אחרי השיחה הראשונה.
<!-- ENDIF -->

כתיבה ללקוח בוואטסאפ: {client_whatsapp_url}
