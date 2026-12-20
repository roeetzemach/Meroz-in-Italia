status: draft
date: 2026-12-20
language: en
open questions: yes - Roy: Zoom or Google Meet, how the existing itinerary is sent

# meeting-reminder (en)

- To: client
- Trigger: one day before the call
- Sent by: site through Resend, or a Cal.com workflow - see variables.md, build notes
- Variables: {name}, {meeting_name}, {meeting_date}, {meeting_time}, {meeting_url}, {reschedule_url}
- Notation and fallbacks: content/emails/variables.md

## Subject

Reminder: our call is tomorrow at {meeting_time}

## Preview

Your Zoom link is inside. You can still change the time if you need to.

## Body

Hi {name},

Roy here. Our call is tomorrow.

When: {meeting_date} at {meeting_time}, Israel time
Call: {meeting_name}

BUTTON: Join the Zoom call | {meeting_url}

Time no longer works? Change it here: {reschedule_url}

<!-- IF service=existing_trip -->
If you haven't sent your current itinerary yet, please send it today so I have time to go through it.
<!-- ENDIF -->

Roy Meroz, Meroz in Italia

Questions? Message me on WhatsApp: https://wa.me/972544614060
