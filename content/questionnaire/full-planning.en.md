status: draft
date: 2026-12-20
language: en
open questions: 5 - four for Roy Meroz, one for the legal professional. Listed at the end of content/questionnaire/full-planning.en.md

# Pre-meeting questionnaire - full trip planning

Claude Doc for this task: https://claude.ai/artifact/XV77ionDJFk1oaH51ov6js

Estimated time to fill in: about five minutes. This is an estimate, not measured with clients.

## Intro

Before our first call, I would like to ask a few things so I come prepared. It takes about five minutes, and most questions are multiple choice. There are no right answers. If you have not decided something yet, choose "Not decided yet" and we will talk it through.

## Questions

| Question | Help text | Field type | Options | Required | Key | Shown when |
| --- | --- | --- | --- | --- | --- | --- |
| How many adults are travelling? |  | Number, min 1 |  | Required | adults | Always |
| How many children are coming? | Leave 0 if none. | Number, min 0, default 0 |  | Required | children | Always |
| How old are the children? | For example: 4, 9, 13 | Short text |  | Required | children_ages | children is above 0 |
| Where are you with the dates? |  | Single choice | Flights are booked / We have dates and can move a day or two / We know the month, the dates are open / Not decided yet | Required | dates_status | Always |
| Arrival date in Italy |  | Date |  | Required | arrival_date | dates_status is option 1 or 2 |
| Return flight date |  | Date, not before arrival_date |  | Required | departure_date | dates_status is option 1 or 2 |
| Which month, and roughly how many days? | For example: late May, 8 days | Short text |  | Required for option 3, optional for option 4 | dates_text | dates_status is option 3 or 4 |
| Which airport are you flying into? |  | Single choice | Florence / Pisa / Bologna / Rome / Milan / Another airport / Flights not booked yet | Required | arrival_airport | Always |
| Which airport? |  | Short text |  | Required | arrival_airport_other | arrival_airport is "Another airport" |
| Which airport are you flying home from? |  | Single choice | The same airport / A different airport / Not booked yet | Required | departure_airport | Always |
| Which airport? |  | Short text |  | Required | departure_airport_other | departure_airport is "A different airport" |
| How will you get around? |  | Single choice | Rental car for the whole trip / Rental car for part of the trip / No car / Not decided yet | Required | car | Always |
| What pace suits you? |  | Single choice | Relaxed - one or two places a day / Balanced - full days with breaks / Packed - see as much as possible | Required | pace | Always |
| What are you most drawn to? Choose up to five. |  | Multiple choice, 1 to 5 | Cities and art / Villages and small towns / Views and scenery / Wineries and tastings / Food and restaurants / A cooking class / Nature and walks / Markets and shopping / Activities for children / Rest by the pool | Required | interests | Always |
| How much wine do you want on this trip? |  | Single choice | A lot - several wineries / Some - one or two wineries / No wine | Required | wine | Always |
| What kind of place do you like to stay in? Choose any that fit. |  | Multiple choice | Agriturismo - a farm stay / A small hotel in a town / A city hotel / An apartment or villa / No preference | Required | lodging_type | Always |
| Is your accommodation booked? |  | Single choice | Not yet / Some nights / Yes, every night | Required | lodging_status | Always |
| Where, and for which nights? |  | Short text |  | Optional | lodging_booked | lodging_status is option 2 or 3 |
| What level of spending suits you on the trip itself? | This means accommodation, food and activities. | Single choice | Budget - simple and good / Mid-range - comfortable, with a treat here and there / High - special places / Let's talk about it on the call | Required | budget_level | Always |
| Have you been to Italy before? |  | Single choice | This is our first time / We have been to Italy, not Tuscany / We have been to Tuscany | Required | italy_experience | Always |
| Any food preferences or restrictions? | I ask so that I only book places that suit everyone. | Multiple choice | None / Kosher / Vegetarian / Vegan / Gluten-free / An allergy or another restriction | Optional | diet | Always |
| Which allergy or restriction? |  | Short text |  | Optional | diet_other | diet includes "An allergy or another restriction" |
| Is there anything I should know so the route works for everyone travelling? | Many Tuscan towns have steep streets, steps and cobblestones. I ask only so I can choose places and walking distances that suit you. You can skip this, or tell me on the call. | Multiple choice | Long walks are difficult / Steps or steep streets are difficult / Wheelchair / Baby stroller / We'll tell you on the call | Optional | accessibility | Always |
| Anything to add? |  | Short text |  | Optional | accessibility_details | accessibility has any option other than "We'll tell you on the call" |
| Where have you been, and what did you love there? |  | Short text |  | Optional | visited_places | italy_experience is option 2 or 3 |
| What do you want to avoid on this trip? | For example: long hours in the car, queues, early mornings. | Short text |  | Optional | avoid | Always |
| Anything else I should know before the call? | For example: a special occasion, a place you have dreamed of. | Long text |  | Optional | notes | Always |

## Notice under the food and accessibility questions (draft)

This answer is optional. I will use it only to fit the planning to you, and you can ask me to delete it at any time: info@merozinitalia.com.

## After submit

Thank you, I have it. See you on the call. If anything changes before then, message me on WhatsApp.

Button: Send

## Message version

For sending by hand on WhatsApp or email, until the form is built into the site.

Before our first call, I would like to ask a few things so I come prepared. It takes about five minutes. You can answer right here, by number. If you have not decided something yet, write "not yet" and we will talk it through.

1. How many adults are travelling, and how many children? If there are children, how old are they?
2. Arrival and return dates. If not final yet: which month, and for how many days? Are flights booked?
3. Which airport are you flying into, and which one are you flying home from?
4. Car: for the whole trip, for part of it, no car, or not decided yet?
5. Pace: relaxed (one or two places a day), balanced, or packed (see as much as possible)?
6. What are you most drawn to? Choose up to five: cities and art, villages and small towns, views and scenery, wineries and tastings, food and restaurants, a cooking class, nature and walks, markets and shopping, activities for children, rest by the pool.
7. Wine: a lot, some, or none?
8. Accommodation: agriturismo (a farm stay), a small hotel in a town, a city hotel, an apartment or villa? And what is already booked?
9. Spending on the trip itself, for accommodation, food and activities: budget, mid-range or high? We can also talk about it on the call.
10. Have you been to Italy or Tuscany before? Where, and what did you love there?
11. Optional: any food preferences or restrictions? Kosher, vegetarian, vegan, gluten-free, an allergy. I ask so that I only book places that suit everyone.
12. Optional: is there anything I should know so the route works for everyone travelling? For example difficulty with long walks or steps, a wheelchair, a baby stroller. I ask only so I can choose places and walking distances that suit you. You can also tell me on the call.
13. What do you want to avoid on this trip?
14. Anything else I should know before the call?

Thank you. See you on the call.

## Open questions

Same five questions as in full-planning.he.md, where they are written in Hebrew for Roy.

For Roy Meroz:

1. The personal questionnaire he sends today: send it as it is, and say how it is sent (message, file or form), so no question he always asks is lost.
2. The airports in the list (Florence, Pisa, Bologna, Rome, Milan): are these where clients actually land?
3. The options under interests and accommodation types: what to add or remove? A question about areas will be added once question C6 (ג6) in the decisions sheet is answered.
4. The existing itinerary in the advisory service: receive it on WhatsApp, by email or both? Both are written for now.

For the legal professional:

5. The food and accessibility questions: is a separate checkbox consent needed, and may a detail such as an allergy be passed to a supplier when booking. Until answered, the notice next to these questions is a draft.

## Build notes for Claude Code

- One table row is one field, in row order. Keys are identical in the he and en files. Options are in the same order in both files: pair them by position.
- Field types: number, single choice, multiple choice (limits in the type column), date, short text (one line), long text, and file-link-or-text (accept at least one of: file upload, link, pasted text).
- "Shown when" defines conditional fields. A hidden field is not required and is not saved.
- Exclusive options, which clear the others when chosen: diet "None", lodging_type "No preference", booked "Nothing is booked yet".
- Do not ask for name, email or the service: they are known from the account and the payment. The phone is optional at registration (register.phoneOptional in src/messages). If the account has no phone, add one required short-text field at the end, key `whatsapp`: he "לאיזה מספר וואטסאפ לכתוב לכם?", en "Which WhatsApp number should I use to reach you?".
- Show the notice string (key suggestion `questionnaire.sensitive.notice`) under `diet` and under `accessibility`. Both hold health-related data: never make them required, store them so they can be deleted on request, and do not copy their content into email bodies. The notice is a draft until the legal professional answers open question 5.
- Intro above the form, outro after a successful submit, button label as given. No amounts anywhere: `budget_level` is a level, never a number.
- Choice questions come first and free text comes last, on purpose. Short follow-up fields stay next to their parent question. Target: a phone, about five minutes. That time is an estimate and was not measured with clients.
- The "message version" is for Roy to send by hand until the form exists. Do not build from it.
