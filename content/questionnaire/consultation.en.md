status: draft
date: 2026-12-20
language: en
open questions: 5 - four for Roy Meroz, one for the legal professional. Listed at the end of content/questionnaire/full-planning.en.md

# Pre-meeting questionnaire - consultation call

Claude Doc for this task: https://claude.ai/artifact/XV77ionDJFk1oaH51ov6js

Estimated time to fill in: about three minutes. This is an estimate, not measured with clients.

## Intro

Before our consultation call, I would like to ask a few short things so we can start straight from your questions. It takes about three minutes.

## Questions

| Question | Help text | Field type | Options | Required | Key | Shown when |
| --- | --- | --- | --- | --- | --- | --- |
| Who is travelling? |  | Single choice | A couple / A family with children / Friends / Another group | Required | party | Always |
| How old are the children? | For example: 4, 9, 13 | Short text |  | Required | children_ages | party is "A family with children" |
| Where are you with the dates? |  | Single choice | Flights are booked / We have dates and can move a day or two / We know the month, the dates are open / Not decided yet | Required | dates_status | Always |
| When, and for how many days? | For example: 12-20 May. Or: September, about a week. | Short text |  | Required | dates_text | dates_status is option 1, 2 or 3 |
| Where are you in the planning? |  | Single choice | We have not started / We have a general direction / Part of the route is already set | Required | planning_stage | Always |
| How will you get around? |  | Single choice | Rental car for the whole trip / Rental car for part of the trip / No car / Not decided yet | Required | car | Always |
| What are you most drawn to? Choose up to five. |  | Multiple choice, 1 to 5 | Cities and art / Villages and small towns / Views and scenery / Wineries and tastings / Food and restaurants / A cooking class / Nature and walks / Markets and shopping / Activities for children / Rest by the pool | Required | interests | Always |
| Have you been to Italy before? |  | Single choice | This is our first time / We have been to Italy, not Tuscany / We have been to Tuscany | Required | italy_experience | Always |
| What matters most to cover on the call? Choose up to three. |  | Multiple choice, 1 to 3 | Which areas to focus on / Where to stay / How many days in each place / Wineries and restaurants / Travelling with children / Driving and getting around / Something else | Required | call_topics | Always |
| Is there anything I should know so the route works for everyone travelling? | Many Tuscan towns have steep streets, steps and cobblestones. I ask only so I can choose places and walking distances that suit you. You can skip this, or tell me on the call. | Multiple choice | Long walks are difficult / Steps or steep streets are difficult / Wheelchair / Baby stroller / We'll tell you on the call | Optional | accessibility | Always |
| Anything to add? |  | Short text |  | Optional | accessibility_details | accessibility has any option other than "We'll tell you on the call" |
| Which questions would you like me to answer on the call? | For example: where to stay, how many days in Florence. | Long text |  | Optional | questions | Always |

## Notice under the accessibility question (draft)

This answer is optional. I will use it only to fit the planning to you, and you can ask me to delete it at any time: info@merozinitalia.com.

## After submit

Thank you, I have it. See you on the call. If anything changes before then, message me on WhatsApp.

Button: Send

## Message version

For sending by hand on WhatsApp or email, until the form is built into the site.

Before our consultation call, I would like to ask a few short things so we can start straight from your questions. It takes about three minutes. You can answer right here, by number.

1. Who is travelling? A couple, a family with children (how old?), friends, or another group.
2. When, and for how many days? Are flights booked?
3. Where are you in the planning: not started, a general direction, or part of the route already set?
4. Car: for the whole trip, for part of it, no car, or not decided yet?
5. What are you most drawn to? Choose up to five: cities and art, villages and small towns, views and scenery, wineries and tastings, food and restaurants, a cooking class, nature and walks, markets and shopping, activities for children, rest by the pool.
6. Have you been to Italy or Tuscany before?
7. What matters most to cover on the call? Choose up to three: which areas to focus on, where to stay, how many days in each place, wineries and restaurants, travelling with children, driving and getting around, something else.
8. Optional: is there anything I should know so the route works for everyone travelling? For example difficulty with long walks or steps, a wheelchair, a baby stroller. I ask only so I can choose places and walking distances that suit you. You can also tell me on the call.
9. Which questions would you like me to answer on the call?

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
