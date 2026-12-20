status: draft
date: 2026-12-20
language: en (display values in he and en)
open questions: yes - see section "Open questions" below

# Emails - variables, notation and build notes

Task 6 of the parallel text tasks. The readable version of every email, for Roee and Roy, is the Claude Doc
"Meroz - מיילים אוטומטיים": https://claude.ai/artifact/CthufrRJARVuaMSkvfdkjZ

## Files

Eleven emails, eighteen text files. Client emails exist in `he` and `en`. Roy's notifications exist in `he` only, on purpose: Roy is their only recipient.

| File (without language suffix) | To | Languages | Trigger | Sent by |
|---|---|---|---|---|
| `signup-confirmation` | client | he, en | registration with email and password | Supabase Auth, "Confirm signup" template |
| `magic-link` | client | he, en | request to sign in without a password | Supabase Auth, "Magic link" template |
| `password-reset` | client | he, en | "forgot password" request | Supabase Auth, "Reset password" template |
| `callback-received` | client | he, en | call-back form submitted, email address known | site, Resend |
| `payment-received` | client | he, en | payment confirmed by the provider | site, Resend |
| `meeting-booked` | client | he, en | a time is picked in the calendar | site through Resend, or a Cal.com workflow (see build notes) |
| `meeting-reminder` | client | he, en | one day before the call | site through Resend, or a Cal.com workflow (see build notes) |
| `roy-new-signup` | Roy | he | every registration, email or Google | site, Resend |
| `roy-new-callback` | Roy | he | call-back form submitted | site, Resend |
| `roy-payment-received` | Roy | he | payment confirmed by the provider | site, Resend |
| `roy-meeting-booked` | Roy | he | a time is picked in the calendar | site, Resend |

## Notation

- Each file has three sections: `## Subject`, `## Preview` (the preheader line), `## Body`.
- `{curly_braces}` is a variable the system fills in.
- `[square brackets]` is a missing fact that waits for an answer. Text that still contains square brackets must not be sent to a real person.
- `BUTTON: label | {variable}` on its own line is the single button of the email. The label is the button text, the variable is its link.
- `<!-- IF service=key -->` ... `<!-- ENDIF -->` wraps a paragraph that is sent only for that service. The key is the internal service key, see the table below. The comment lines themselves are never sent.
- In the detail blocks (service, amount, date and so on) every line is its own line in the email.
- No amount appears anywhere except through `{amount}` in `payment-received` and `roy-payment-received`.
- The client gets the language they used on the site. The link variables point to pages in that language.

## Fixed text, not variables

- Brand: Meroz in Italia. Signature: `רועי מרוז, Meroz in Italia` / `Roy Meroz, Meroz in Italia`.
- Roy's WhatsApp link, the last line of every client email: `https://wa.me/972544614060`.
- Business email: `info@merozinitalia.com`.

## Service keys and display names

| Key | he | en |
|---|---|---|
| `full_planning` | תכנון מסע מלא | Full Trip Planning |
| `consultation` | שיחת ייעוץ | Consultation Call |
| `existing_trip` | ייעוץ למסע בנוי | Existing Trip Advisory |

Display names are the ones on the live site, read on 2026-12-20. The keys are the ones listed in `docs/agent/STATE.md` under "Old checklist - claimed, never verified": check them against the database.

## Variables

| Variable | Content | Source | Used in | When the value is missing |
|---|---|---|---|---|
| `{name}` | Name to greet: first name from registration, or the name typed in the call-back form | registration form, call-back form | all seven client emails | greet with `שלום,` / `Hi,` and no name |
| `{confirm_url}` | Link that confirms the email address | Supabase Auth | signup-confirmation | - |
| `{login_url}` | One-time sign-in link | Supabase Auth | magic-link | - |
| `{reset_url}` | Link to choose a new password | Supabase Auth | password-reset | - |
| `{service}` | Service display name in the language of the email | the client's choice on the site | callback-received, payment-received, roy-new-signup, roy-new-callback, roy-payment-received | callback-received: drop the words `בנושא {service}` / `about {service}`. Roy's emails: `לא נבחר` |
| `{phone}` | Phone number the client typed in the form | call-back form | callback-received | - |
| `{amount}` | Amount paid, as a number | payment confirmation from the provider | payment-received, roy-payment-received | - |
| `{currency}` | Charge currency [ILS or EUR - Roy to confirm] | payment confirmation from the provider | payment-received, roy-payment-received | - |
| `{payment_date}` | Date of the payment, Israel time | payment confirmation from the provider | payment-received | - |
| `{receipt_url}` | Link to the receipt (קבלה) | morning | payment-received, roy-payment-received | see build notes |
| `{receipt_number}` | Receipt number | morning | roy-payment-received | - |
| `{booking_url}` | Link to the scheduling page on the site | site | payment-received | - |
| `{terms_url}` | Link to the terms of service | site | payment-received | - |
| `{meeting_name}` | Call type in the language of the email, for example `שיחה ראשונה - תכנון מסע מלא` [the list of names follows the event types in the calendar] | Cal.com | meeting-booked, meeting-reminder, roy-meeting-booked | - |
| `{meeting_date}` | Full date with the weekday, in the language of the email | Cal.com | meeting-booked, meeting-reminder, roy-meeting-booked | - |
| `{meeting_time}` | Time of the call in Israel time, 24-hour clock | Cal.com | meeting-booked, meeting-reminder, roy-meeting-booked | - |
| `{meeting_time_italy}` | The same moment in Italy time | computed from the booking | roy-meeting-booked | - |
| `{meeting_duration}` | Length of the call in minutes | Cal.com | meeting-booked, roy-meeting-booked | - |
| `{meeting_url}` | Link to the video call | Cal.com | meeting-booked, meeting-reminder, roy-meeting-booked | - |
| `{reschedule_url}` | Link to change the time | Cal.com | meeting-booked, meeting-reminder | - |
| `{client_name}` | Client's full name | registration form, call-back form | all four Roy emails | - |
| `{client_phone}` | Client's phone number | registration form, call-back form | all four Roy emails | `לא נמסר` |
| `{client_email}` | Client's email address | registration form | roy-new-signup, roy-payment-received, roy-meeting-booked | - |
| `{client_whatsapp_url}` | wa.me link that opens a WhatsApp chat with the client | built from the client's phone number | all four Roy emails | drop the whole line |
| `{client_language}` | Language the client used on the site: `עברית` or `אנגלית` | site | roy-new-signup, roy-new-callback | - |
| `{signup_method}` | `אימייל וסיסמה` or `Google` | Supabase Auth | roy-new-signup | - |
| `{event_time}` | Date and time of the event, Israel time | site | roy-new-signup, roy-new-callback, roy-payment-received | - |
| `{payment_type}` | `מקדמה` for full planning, `תשלום מלא` for the other two services | site, by service | roy-payment-received | - |
| `{payment_status}` | `שולם`, or `ללא תשלום` for a free discovery call | site | roy-meeting-booked | - |

## Open questions

For Roy Meroz

1. Response time to a call-back request. Appears in `callback-received`, preview and body.
2. How many hours before a call the time can still be changed. Appears in `meeting-booked`. Already listed in the open questions of the terms.
3. Registered business name, dealer number and business address, for `payment-received`. Questions א5, א6, א7 in `content/roy/decisions-needed.he.md`.
4. Charge currency, ILS or EUR. Question ב6.
5. Zoom or Google Meet. Question ב12. If Meet, the word "זום" / "Zoom" changes in `meeting-booked`, `meeting-reminder` and `roy-meeting-booked`.
6. The address Roy's notifications go to, and the address client emails are sent from. `payment-received` invites the client to reply, so replies must reach a mailbox Roy reads.
7. How an existing-trip client sends the itinerary: WhatsApp, reply to the email, or both. `payment-received` and `meeting-reminder` assume both.
8. Names of the call types in the calendar, including the free discovery call if it stays. Question ב13.

For Roee

1. The call-back form collects a name and a phone number only, so `callback-received` has no address to go to. Default taken here: send it only when the visitor is signed in at the moment of submitting. The alternative is an optional email field in the form, which also means updating the privacy notice next to the form (`privacy.callback.notice` in `content/legal/privacy-notes.md`).
2. Roy's notifications were written in Hebrew only, although the task asks for a file per email and per language.
3. Emails that are not in the task and were not written: time changed, call cancelled, payment failed, remainder paid, and a first email for a client who registers through Google and therefore never gets `signup-confirmation`.

## Build notes

- Auth emails. `signup-confirmation`, `magic-link` and `password-reset` are sent by Supabase Auth, not by site code. Their text goes into the Supabase email templates. The link comes from `{{ .ConfirmationURL }}`, and the name and language can be read from user metadata through `{{ .Data }}`. Sending two languages from one template needs the user's language stored at signup. Source: https://supabase.com/docs/guides/auth/auth-email-templates
- Cal.com sends its own booking confirmation to the attendee. It can be switched off only when a workflow that emails the attendee on booking is enabled for that event type. Source: https://cal.com/help/event-types/disable-confirmation. So either `meeting-booked` and `meeting-reminder` are sent from a Cal.com workflow with the text in these files, or the client gets two confirmations. Decide it in `docs/agent/M3-design.md`.
- `payment-received` doubles as the written disclosure document after the sale (Consumer Protection Law, section 14ג(ב)), as decided in `content/legal/terms-notes.md`. That is why it carries the business details, the amount and how to cancel. Its cancellation line mirrors section 6 of the draft terms and must change with them.
- Receipt. Not checked: whether morning emails the receipt to the client by itself. If it does, replace the line `קבלה: {receipt_url}` / `Receipt: {receipt_url}` in `payment-received` with `הקבלה נשלחה אליכם במייל נפרד.` / `Your receipt was sent to you in a separate email.`
- No marketing content in any email. Adding any means checking section 30א of the Communications Law first. Not checked in this task.
- All times shown to the client are Israel time, as the task requires. An English-speaking client outside Israel will see a time that is not their local time.
- `{meeting_date}` in `roy-meeting-booked` is the date in Israel. Around midnight the Italian date can differ.

## Sources

- Project instructions and the task brief: https://claude.ai/artifact/CQwzg6ZuxKuH8dhYYwivPR (task 6)
- Live site, he and en, read 2026-12-20: https://merozinitalia.com
- Repo files, read only: `src/messages/he.json`, `src/messages/en.json`, `content/legal/terms.he.md`, `content/legal/terms-notes.md`, `content/roy/decisions-needed.he.md`, `docs/agent/BRIEF.md`, `docs/agent/ROADMAP.md`, `docs/agent/STATE.md`
- Supabase email templates: https://supabase.com/docs/guides/auth/auth-email-templates
- Cal.com, disabling the attendee confirmation email: https://cal.com/help/event-types/disable-confirmation
