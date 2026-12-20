status: draft
date: 2026-12-20
language: en
open questions: yes - Roy: how many hours before the call the time can still be changed, Zoom or Google Meet, the names of the call types

# meeting-booked (en)

- To: client
- Trigger: the client picks a time in the calendar
- Sent by: site through Resend, or a Cal.com workflow - see variables.md, build notes
- Variables: {name}, {meeting_name}, {meeting_date}, {meeting_time}, {meeting_duration}, {meeting_url}, {reschedule_url}
- Notation and fallbacks: content/emails/variables.md

## Subject

Your call is booked - {meeting_date} at {meeting_time}

## Preview

Israel time. Your Zoom link and how to reschedule are inside.

## Body

Hi {name},

Roy here. Our call is booked.

Call: {meeting_name}
When: {meeting_date} at {meeting_time}, Israel time
Length: {meeting_duration} minutes
Where: Zoom

BUTTON: Join the Zoom call | {meeting_url}

Need a different time? Change it here: {reschedule_url} [you can reschedule up to ___ hours before the call - Roy to confirm]

Roy Meroz, Meroz in Italia

Questions? Message me on WhatsApp: https://wa.me/972544614060
