status: draft
date: 2026-12-20
language: he
open questions: yes - Roy: the address these notifications go to, Zoom or Google Meet, the names of the call types

# roy-meeting-booked (he)

- To: Roy Meroz, at [the address Roy reads on his phone]
- Trigger: the client picks a time in the calendar
- Sent by: site, through Resend
- Variables: {client_name}, {meeting_name}, {meeting_date}, {meeting_time_italy}, {meeting_time}, {meeting_duration}, {meeting_url}, {payment_status}, {client_phone}, {client_email}, {client_whatsapp_url}
- Language: Hebrew only. There is no English file on purpose: Roy is the only recipient
- Notation and fallbacks: content/emails/variables.md

## Subject

נקבעה שיחה: {client_name}, {meeting_date} בשעה {meeting_time_italy}

## Preview

סוג השיחה: {meeting_name}. הקישור לזום בפנים.

## Body

רועי, נקבעה שיחה ביומן.

לקוח: {client_name}
סוג השיחה: {meeting_name}
מתי: {meeting_date} בשעה {meeting_time_italy} לפי שעון איטליה ({meeting_time} לפי שעון ישראל)
משך: {meeting_duration} דקות
קישור לזום: {meeting_url}
תשלום: {payment_status}
טלפון: {client_phone}
אימייל: {client_email}

לפני השיחה: לשלוח ללקוח את השאלון, אם עוד לא נשלח.

<!-- IF service=existing_trip -->
לוודא שהמסלול הקיים של הלקוח הגיע.
<!-- ENDIF -->

כתיבה ללקוח בוואטסאפ: {client_whatsapp_url}
