status: draft
date: 2026-12-20
language: en
open questions: 5 - four for Roy Meroz, one for the legal professional. Listed at the end of content/questionnaire/full-planning.en.md

# Pre-meeting questionnaire - existing trip advisory

Claude Doc for this task: https://claude.ai/artifact/XV77ionDJFk1oaH51ov6js

Estimated time to fill in: about three minutes. This is an estimate, not measured with clients.

## Intro

Before our call, I go over the itinerary you have built. A few short details and the itinerary itself are all I need to come prepared. It takes about three minutes.

## Questions

| Question | Help text | Field type | Options | Required | Key | Shown when |
| --- | --- | --- | --- | --- | --- | --- |
| How many adults are travelling? |  | Number, min 1 |  | Required | adults | Always |
| How many children are coming? | Leave 0 if none. | Number, min 0, default 0 |  | Required | children | Always |
| How old are the children? | For example: 4, 9, 13 | Short text |  | Required | children_ages | children is above 0 |
| Arrival date in Italy | If the dates are not final, choose approximate ones. | Date |  | Required | arrival_date | Always |
| Return flight date |  | Date, not before arrival_date |  | Required | departure_date | Always |
| What is already booked? Tick everything that applies. |  | Multiple choice | Flights / Accommodation / Car / Restaurants or wineries / Attractions and tickets / Nothing is booked yet | Required | booked | Always |
| How will you get around? |  | Single choice | Rental car for the whole trip / Rental car for part of the trip / No car / Not decided yet | Required | car | Always |
| How does the itinerary feel to you right now? |  | Single choice | Too packed / Good, we just want to check it / It has empty days / Not sure | Required | itinerary_feeling | Always |
| What should I look at most closely? Choose up to three. |  | Multiple choice, 1 to 3 | The order of days and driving distances / Where you are staying / Restaurants and wineries / What is missing / What you could drop / Whether it works for children | Required | review_focus | Always |
| Is there anything I should know so the route works for everyone travelling? | Many Tuscan towns have steep streets, steps and cobblestones. I ask only so I can choose places and walking distances that suit you. You can skip this, or tell me on the call. | Multiple choice | Long walks are difficult / Steps or steep streets are difficult / Wheelchair / Baby stroller / We'll tell you on the call | Optional | accessibility | Always |
| Anything to add? |  | Short text |  | Optional | accessibility_details | accessibility has any option other than "We'll tell you on the call" |
| Your itinerary | In any form you have: a file, a link or pasted text. Include the bookings you have already made. | File, link or text, at least one of the three |  | Required | itinerary | Always |
| What worries you most about the itinerary? |  | Short text |  | Optional | concerns | Always |
| What should I leave as it is? | For example: a day that is already booked, a place you have dreamed of. | Short text |  | Optional | keep | Always |

## Notice under the accessibility question (draft)

This answer is optional. I will use it only to fit the planning to you, and you can ask me to delete it at any time: info@merozinitalia.com.

## After submit

Thank you, I have it. See you on the call. If anything changes before then, message me on WhatsApp.

Button: Send

## Message version

For sending by hand on WhatsApp or email, until the form is built into the site.

Before our call, I go over the itinerary you have built. A few short details and the itinerary itself are all I need to come prepared. It takes about three minutes. You can answer right here, by number.

1. How many adults are travelling, and how many children? If there are children, how old are they?
2. Arrival and return dates. If not final yet, approximate dates.
3. What is already booked? Flights, accommodation, car, restaurants or wineries, attractions and tickets.
4. Car: for the whole trip, for part of it, no car, or not decided yet?
5. How does the itinerary feel to you right now: too packed, good and you just want to check it, it has empty days, or not sure?
6. What should I look at most closely? Choose up to three: the order of days and driving distances, where you are staying, restaurants and wineries, what is missing, what you could drop, whether it works for children.
7. Optional: is there anything I should know so the route works for everyone travelling? For example difficulty with long walks or steps, a wheelchair, a baby stroller. I ask only so I can choose places and walking distances that suit you. You can also tell me on the call.
8. What worries you most about the itinerary, and what should I leave as it is?
9. Send me the itinerary here on WhatsApp or by email to info@merozinitalia.com, in any form you have: a file, a link or screenshots. Include the bookings you have already made.

Thank you. See you on the call.

Open questions: the full list is at the end of full-planning.en.md.

## Build notes for Claude Code

- One table row is one field, in row order. Keys are identical in the he and en files. Options are in the same order in both files: pair them by position.
- Field types: number, single choice, multiple choice (limits in the type column), date, short text (one line), long text, and file-link-or-text (accept at least one of: file upload, link, pasted text).
- "Shown when" defines conditional fields. A hidden field is not required and is not saved.
- Exclusive options, which clear the others when chosen: diet "None", lodging_type "No preference", booked "Nothing is booked yet".
- Do not ask for name, email or the service: they are known from the account and the payment. The phone is optional at registration (register.phoneOptional in src/messages). If the account has no phone, add one required short-text field at the end, key `whatsapp`: he "לאיזה מספר וואטסאפ לכתוב לכם?", en "Which WhatsApp number should I use to reach you?".
- Show the notice string (key suggestion `questionnaire.sensitive.notice`) under `diet` and under `accessibility`. Both hold health-related data: never make them required, store them so they can be deleted on request, and do not copy their content into email bodies. The notice is a draft until the legal professional answers open question 5.
- Intro above the form, outro after a successful submit, button label as given. No amounts anywhere: `budget_level` is a level, never a number.
- Choice questions come first and free text comes last, on purpose. Short follow-up fields stay next to their parent question. Target: a phone, about three minutes. That time is an estimate and was not measured with clients.
- The "message version" is for Roy to send by hand until the form exists. Do not build from it.
