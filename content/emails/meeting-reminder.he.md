status: draft
date: 2026-12-20
language: he
open questions: yes - Roy: Zoom or Google Meet, how the existing itinerary is sent

# meeting-reminder (he)

- To: client
- Trigger: one day before the call
- Sent by: site through Resend, or a Cal.com workflow - see variables.md, build notes
- Variables: {name}, {meeting_name}, {meeting_date}, {meeting_time}, {meeting_url}, {reschedule_url}
- Notation and fallbacks: content/emails/variables.md

## Subject

תזכורת: מחר בשעה {meeting_time} מדברים

## Preview

הקישור לזום בפנים. אם המועד כבר לא מתאים, אפשר לשנות.

## Body

שלום {name},

כאן רועי. מחר אנחנו מדברים.

מתי: {meeting_date} בשעה {meeting_time}, לפי שעון ישראל
סוג השיחה: {meeting_name}

BUTTON: כניסה לשיחת הזום | {meeting_url}

המועד כבר לא מתאים? משנים כאן: {reschedule_url}

<!-- IF service=existing_trip -->
אם עוד לא שלחתם את המסלול הקיים, שלחו לי אותו היום כדי שאספיק לעבור עליו.
<!-- ENDIF -->

רועי מרוז, Meroz in Italia

שאלות? כתבו לי בוואטסאפ: https://wa.me/972544614060
