status: draft
date: 2026-12-20
language: he
open questions: yes - Roy: the address these notifications go to

# roy-new-callback (he)

- To: Roy Meroz, at [the address Roy reads on his phone]
- Trigger: the call-back form ("חזרו אליי") is submitted
- Sent by: site, through Resend
- Variables: {client_name}, {client_phone}, {service}, {client_language}, {event_time}, {client_whatsapp_url}
- Language: Hebrew only. There is no English file on purpose: Roy is the only recipient
- Notation and fallbacks: content/emails/variables.md

## Subject

פנייה חדשה מהאתר: {client_name}

## Preview

מחכים שתחזור אליהם. טלפון: {client_phone}.

## Body

רועי, מישהו השאיר פרטים בטופס "חזרו אליי" ומחכה שתחזור אליו.

שם: {client_name}
טלפון: {client_phone}
השירות שמעניין: {service}
שפה: {client_language}
מתי: {event_time}

כתיבה בוואטסאפ: {client_whatsapp_url}
