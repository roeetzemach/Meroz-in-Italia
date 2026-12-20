status: draft
date: 2026-12-20
language: he
open questions: yes - Roy: the address these notifications go to

# roy-new-signup (he)

- To: Roy Meroz, at [the address Roy reads on his phone]
- Trigger: every new registration, by email and password or through Google
- Sent by: site, through Resend
- Variables: {client_name}, {client_phone}, {client_email}, {service}, {client_language}, {signup_method}, {event_time}, {client_whatsapp_url}
- Language: Hebrew only. There is no English file on purpose: Roy is the only recipient
- Notation and fallbacks: content/emails/variables.md

## Subject

נרשם לקוח חדש: {client_name}

## Preview

השירות שסומן: {service}. טלפון: {client_phone}.

## Body

רועי, נרשם לקוח חדש באתר.

שם: {client_name}
טלפון: {client_phone}
אימייל: {client_email}
השירות שסומן: {service}
שפה: {client_language}
נרשם דרך: {signup_method}
מתי: {event_time}

עדיין אין תשלום. אם לא תגיע התראה על תשלום, אפשר לכתוב ללקוח ולשאול אם צריך עזרה.

כתיבה ללקוח בוואטסאפ: {client_whatsapp_url}
