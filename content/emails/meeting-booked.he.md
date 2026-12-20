status: draft
date: 2026-12-20
language: he
open questions: yes - Roy: how many hours before the call the time can still be changed, Zoom or Google Meet, the names of the call types

# meeting-booked (he)

- To: client
- Trigger: the client picks a time in the calendar
- Sent by: site through Resend, or a Cal.com workflow - see variables.md, build notes
- Variables: {name}, {meeting_name}, {meeting_date}, {meeting_time}, {meeting_duration}, {meeting_url}, {reschedule_url}
- Notation and fallbacks: content/emails/variables.md

## Subject

נקבעה שיחה - {meeting_date} בשעה {meeting_time}

## Preview

לפי שעון ישראל. בפנים: הקישור לזום ואיך משנים מועד.

## Body

שלום {name},

כאן רועי. השיחה שלנו נקבעה.

סוג השיחה: {meeting_name}
מתי: {meeting_date} בשעה {meeting_time}, לפי שעון ישראל
משך: {meeting_duration} דקות
איפה: בזום

BUTTON: כניסה לשיחת הזום | {meeting_url}

צריכים מועד אחר? משנים כאן: {reschedule_url} [אפשר לשנות עד ___ שעות לפני השיחה - לאישור רועי]

רועי מרוז, Meroz in Italia

שאלות? כתבו לי בוואטסאפ: https://wa.me/972544614060
