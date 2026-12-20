status: draft
date: 2026-12-20
language: en
open questions: yes - 9, listed in Hebrew at the end of microcopy.he.md. Build notes for Claude Code are at the end of this file.

# Microcopy and error messages - English

238 rows. Every key here has a row with the same key in microcopy.he.md. Variables are in curly braces. "Replaces" in the last column names an existing key in the locale files whose value this text replaces. All other rows are new. Consent wording for privacy and terms belongs to tasks 1 and 2 and is not repeated here.

## 1. Sign-up and sign-in error messages

| Key | Text | Where it appears |
| --- | --- | --- |
| `auth.errors.emailInUse` | It looks like there's already an account with this email. You can sign in, or reset your password if you've forgotten it. | Register - message at top of form. The words sign in and reset your password are links. Replaces: auth.register.errors.emailInUse |
| `auth.errors.passwordTooShort` | The password needs at least 8 characters. Add a few more and try again. | Register, New password - message under field. Replaces: auth.register.errors.passwordTooShort |
| `auth.errors.passwordMismatch` | The two passwords don't match. Please type them again. | New password - message under field. The register mockup has no confirm-password field, so this is needed only here. Replaces: auth.register.errors.passwordMismatch |
| `auth.errors.invalidCredentials` | That email and password don't match. Try again, or reset your password. | Sign in - message at top of form. Replaces: auth.login.errors.invalidCredentials |
| `auth.errors.tooManyAttempts` | There were several attempts in a row, so we've paused for a moment to keep the account safe. Please try again in a few minutes. | Register and sign in - message at top of form |
| `auth.errors.emailRateLimit` | We sent an email just a moment ago. Check your inbox, and if it hasn't arrived, try again in a minute. | Sign in, Forgot password, Register - message at top of form. When a link or confirmation email is requested twice in a row |
| `errors.offline` | There's no internet connection right now. Check your connection and try again. What you filled in is still in the form. | All forms - message at top of form |
| `auth.errors.linkExpired` | This link is no longer valid. Ask for a new one and we'll send it right away. | Sign in, New password - message at top of form. A sign-in, reset or confirmation link that expired or was already used |
| `auth.errors.linkExpiredAction` | Send me a new link | Sign in, New password - button |
| `auth.errors.callbackFailed` | We couldn't complete the sign-in. Try again, and if you came from an email link, ask for a new one. | Sign in - message at top of form. A Google or email-link sign-in that did not complete. Replaces: auth.login.errors.callbackFailed |
| `auth.errors.emailNotConfirmed` | Your account is waiting for email confirmation. Click the link in the email we sent, or ask for a new one. | Sign in - message at top of form |
| `auth.errors.resendConfirmation` | Resend the confirmation email | Sign in - button |
| `auth.errors.sessionExpired` | For security, please sign in again. You'll come back to where you were. | Sign in - message at top of form. When the session ends in the middle of an action |
| `errors.generic` | Something went wrong on our side. Please try again in a moment, and if it keeps happening, message Roy on WhatsApp. | All forms - message at top of form. Replaces: auth.login.errors.generic, auth.register.errors.generic |

## 2. Forms and account screens

| Key | Text | Where it appears |
| --- | --- | --- |
| `common.submitting` | Sending... | All forms - button state while sending. Replaces: auth.login.loading, auth.register.loading |
| `common.saving` | Saving... | All forms - button state while sending |
| `common.loading` | Loading... | Site-wide - text |
| `common.tryAgain` | Try again | Site-wide - button |
| `common.optional` | optional | All forms - marker next to label. Replaces: auth.register.phoneOptional |
| `common.requiredMark` | required | All forms - screen-reader text |
| `common.showPassword` | Show password | Register, Sign in, New password - screen-reader text |
| `common.hidePassword` | Hide password | Register, Sign in, New password - screen-reader text |
| `common.whatsappRoy` | Message Roy on WhatsApp | Site-wide - button |
| `forms.fullName.label` | Full name | Register - field label. One field instead of first and last name, per the mockup. Replaces: auth.register.firstName, auth.register.lastName |
| `forms.fullName.required` | We're missing your name. Please enter your first and last name. | Register - message under field |
| `forms.name.label` | Name | Call-back form - field label |
| `forms.name.required` | We're missing a name. Tell us what to call you. | Call-back form - message under field |
| `forms.email.label` | Email | Register, Sign in, Forgot password - field label. Replaces: auth.login.email, auth.register.email |
| `forms.email.help` | We'll send confirmations, receipts and meeting details here. | Register - helper text under field |
| `forms.email.required` | We're missing an email address. Enter it to continue. | Register, Sign in, Forgot password - message under field |
| `forms.email.invalid` | That address looks incomplete. Check that it follows the pattern name@example.com. | Register, Sign in, Forgot password - message under field |
| `forms.phone.labelShort` | Phone | Call-back form - field label. Register keeps the existing label: Phone / WhatsApp |
| `forms.phone.help` | Roy gets in touch by WhatsApp or phone. For a number outside Israel, add the country code. | Register, Call-back form - helper text under field |
| `forms.phone.required` | We're missing a phone number. Roy needs it to get back to you. | Register, Call-back form - message under field |
| `forms.phone.invalid` | That number looks incomplete. Check the digits, and add a country code if it isn't an Israeli number. | Register, Call-back form - message under field |
| `forms.password.required` | We're missing a password. Choose one with at least 8 characters. | Register, New password - message under field |
| `forms.password.requiredLogin` | We're missing your password. Enter it to sign in. | Sign in - message under field |
| `forms.service.label` | What are you interested in? | Call-back form - field label |
| `forms.service.notSure` | Not sure yet | Call-back form - select option. The other three options are the existing service names |
| `callback.title` | Want Roy to call you back? | Call-back form - heading |
| `callback.submit` | Call me back | Call-back form - button. Matches the label quoted in task 1's privacy notice |
| `callback.success.title` | Roy has your details | Call-back form - message. Shown in place of the form after sending, with a WhatsApp button |
| `callback.success.body` | Roy will get back to you by WhatsApp or phone. Don't want to wait? Message him now. | Call-back form - message |
| `callback.error` | Your details didn't go through. Try again, or message Roy directly on WhatsApp. | Call-back form - message at top of form |
| `callback.rateLimit` | We already received a request from this number a moment ago. Roy will get back to you, and you can also message him on WhatsApp. | Call-back form - message at top of form |
| `order.steps.label` | Booking steps | Register, checkout, scheduling - screen-reader text |
| `order.steps.details` | Details | Register, checkout, scheduling - step name |
| `order.steps.payment` | Payment | Register, checkout, scheduling - step name |
| `order.steps.meeting` | Meeting | Register, checkout, scheduling - step name |
| `order.steps.done` | done | Register, checkout, scheduling - screen-reader text |
| `order.steps.current` | current step | Register, checkout, scheduling - screen-reader text |
| `auth.register.selectedService` | You chose: {service} | Register - banner |
| `auth.register.changeService` | Change | Register - link |
| `auth.register.title` | Nice to meet you | Register - heading. Replaces: auth.register.title |
| `auth.register.subtitle` | A few quick details, then on to payment and booking your meeting. | Register - text under heading. Replaces: auth.register.subtitle |
| `auth.register.subtitleNoService` | A few quick details and your account is ready. | Register - text under heading. When signing up without choosing a service first |
| `auth.register.googleButton` | Continue with Google | Register - button. Replaces: auth.register.googleButton |
| `auth.register.registerButton` | Create account and continue to payment | Register - button. Replaces: auth.register.registerButton |
| `auth.register.registerButtonNoService` | Create account | Register - button. When signing up without choosing a service first |
| `auth.register.help` | Need help? Message Roy on WhatsApp | Register - link |
| `auth.login.title` | Welcome back | Sign in - heading. Replaces: auth.login.title |
| `auth.login.subtitle` | Sign in to your account to see your meetings, payments and files. | Sign in - text under heading. Replaces: auth.login.subtitle |
| `auth.login.googleButton` | Sign in with Google | Sign in - button. Replaces: auth.login.googleButton |
| `auth.login.forgotPassword` | Forgot your password? | Sign in - link. Replaces: auth.login.forgotPassword |
| `auth.login.magicLinkButton` | Email me a sign-in link | Sign in - button. Replaces: auth.login.magicLinkButton |
| `auth.forgot.title` | Reset your password | Forgot password - heading |
| `auth.forgot.subtitle` | Enter the email you signed up with and we'll send a link to choose a new password. | Forgot password - text under heading |
| `auth.forgot.submit` | Send me a reset link | Forgot password - button |
| `auth.forgot.sent.title` | Check your inbox | Forgot password - message |
| `auth.forgot.sent.body` | If there's an account for {email}, we've sent it a link to choose a new password. | Forgot password - message. Same wording when no such account exists, so registered addresses are not revealed |
| `auth.forgot.help` | No email? Check your spam folder, or message Roy on WhatsApp. | Forgot password - text |
| `auth.forgot.backToLogin` | Back to sign in | Forgot password - link |
| `auth.reset.title` | Choose a new password | New password - heading |
| `auth.reset.newPassword` | New password | New password - field label |
| `auth.reset.confirmPassword` | New password, once more | New password - field label |
| `auth.reset.submit` | Save password | New password - button |
| `auth.reset.success.title` | Your password is updated | New password - message |
| `auth.reset.success.body` | From now on, sign in with your new password. | New password - message |
| `auth.reset.success.action` | Go to my account | New password - button |

## 3. Client area

| Key | Text | Where it appears |
| --- | --- | --- |
| `dashboard.nav.myArea` | My account | Client area - link. Replaces: nav.myAccount |
| `dashboard.metaTitle` | My account | Client area - browser tab title |
| `dashboard.greeting` | Hi {name} | Client area - heading. Replaces: dashboard.welcome |
| `dashboard.subtitle.fullPlanning` | This is where you see how your planning is going and what comes next. | Client area - text under heading |
| `dashboard.subtitle.call` | This is where you see your meeting, your payment and what comes next. | Client area - text under heading. Consultation and advisory. Not in the mockup |
| `dashboard.noService.title` | This is where it starts | Client area - empty state. Signed up, no service chosen yet |
| `dashboard.noService.body` | Once you choose a service, your meetings, payments and files will appear here. | Client area - empty state |
| `dashboard.noService.action` | Choose a service | Client area - button |
| `dashboard.noService.secondary` | Not sure what fits? Message Roy | Client area - link |
| `dashboard.unpaid.title` | Only the payment is left | Client area - empty state. Service chosen, not paid yet |
| `dashboard.unpaid.body` | You chose {service}. After payment, you book your meeting with Roy. | Client area - empty state |
| `dashboard.unpaid.action` | Go to summary and payment | Client area - button |
| `dashboard.progress.label` | Progress | Client area - screen-reader text |
| `dashboard.progress.title` | Your road to Tuscany | Client area - card heading |
| `dashboard.progress.steps.registered` | Signed up | Client area - step name |
| `dashboard.progress.steps.advancePaid` | Advance paid | Client area - step name |
| `dashboard.progress.steps.introCall` | Intro call | Client area - step name |
| `dashboard.progress.steps.planning` | Itinerary in planning | Client area - step name |
| `dashboard.progress.steps.approval` | Final approval | Client area - step name |
| `dashboard.progress.steps.departure` | Off you go | Client area - step name |
| `dashboard.progress.steps.paid` | Payment received | Client area - step name. Consultation and advisory. Not in the mockup |
| `dashboard.progress.steps.itinerarySent` | Itinerary sent to Roy | Client area - step name. Advisory. Not in the mockup |
| `dashboard.progress.steps.consultationCall` | Consultation call | Client area - step name. Consultation. Not in the mockup |
| `dashboard.progress.steps.advisoryCall` | Call about your itinerary | Client area - step name. Advisory. Not in the mockup |
| `dashboard.progress.status.done` | Done | Client area - status badge |
| `dashboard.progress.status.now` | Now | Client area - status badge. When the step has no date. Otherwise the date is shown |
| `dashboard.progress.status.upcoming` | Coming up | Client area - status badge |
| `dashboard.meeting.eyebrow` | Your next meeting | Client area - card heading |
| `dashboard.meeting.title.first` | First Zoom call with Roy | Client area - heading |
| `dashboard.meeting.title.second` | Second Zoom call with Roy | Client area - heading |
| `dashboard.meeting.title.consultation` | Consultation call with Roy | Client area - heading |
| `dashboard.meeting.title.advisory` | Call with Roy about your itinerary | Client area - heading |
| `dashboard.meeting.when` | {date} · {time} (Israel time) | Client area - text |
| `dashboard.meeting.linkNote` | The Zoom link is in the confirmation email you received. | Client area - text |
| `dashboard.meeting.addToCalendar` | Add to calendar | Client area - button |
| `dashboard.meeting.reschedule` | Reschedule | Client area - button |
| `dashboard.meeting.empty.title` | No meeting booked yet | Client area - empty state |
| `dashboard.meeting.empty.body` | Pick a day and time that suit you for your call with Roy. | Client area - empty state |
| `dashboard.meeting.empty.action` | Book a meeting | Client area - button |
| `dashboard.meeting.between.title` | Your next call is booked once the itinerary reaches you | Client area - empty state. Full planning, between the first and second calls |
| `dashboard.meeting.between.body` | Roy is working on your itinerary now. When it's ready, you'll book a second call. | Client area - empty state |
| `dashboard.service.title` | Your service | Client area - card heading |
| `dashboard.service.status.awaitingPayment` | Awaiting payment | Client area - status badge |
| `dashboard.service.status.awaitingBooking` | Awaiting booking | Client area - status badge |
| `dashboard.service.status.awaitingCall` | Awaiting your call | Client area - status badge |
| `dashboard.service.status.inPlanning` | In planning | Client area - status badge |
| `dashboard.service.status.awaitingApproval` | Awaiting your approval | Client area - status badge |
| `dashboard.service.status.ready` | Ready to go | Client area - status badge |
| `dashboard.service.status.completed` | Completed | Client area - status badge |
| `dashboard.payments.title` | Payments | Client area - card heading |
| `dashboard.payments.advance` | Advance | Client area - text |
| `dashboard.payments.balance` | Balance | Client area - text |
| `dashboard.payments.full` | Full payment | Client area - text. Consultation and advisory. Not in the mockup |
| `dashboard.payments.status.paid` | Paid | Client area - status badge |
| `dashboard.payments.status.pending` | Awaiting payment | Client area - status badge |
| `dashboard.payments.status.processing` | Being checked | Client area - status badge |
| `dashboard.payments.status.failed` | Not completed | Client area - status badge |
| `dashboard.payments.status.refunded` | Refunded | Client area - status badge |
| `dashboard.payments.receipt` | Receipt | Client area - link |
| `dashboard.payments.receiptPending` | Your receipt is on its way by email | Client area - text |
| `dashboard.payments.balanceNote` | The final price is set after your call with Roy. You pay only after you approve the itinerary. | Client area - text |
| `dashboard.payments.balanceDue` | Your balance is ready to pay. | Client area - text. After the itinerary is approved |
| `dashboard.payments.payBalance` | Pay the balance | Client area - button |
| `dashboard.payments.failedNote` | The payment didn't go through. You can try again, and if you see a charge on your card, message Roy and we'll check. | Client area - text |
| `dashboard.payments.empty` | No payments yet. | Client area - empty state |
| `dashboard.questionnaire.title` | Before your call | Client area - card heading |
| `dashboard.questionnaire.item` | Personal questionnaire | Client area - text |
| `dashboard.questionnaire.status.notSent` | Coming soon | Client area - status badge |
| `dashboard.questionnaire.status.sent` | Waiting for you | Client area - status badge |
| `dashboard.questionnaire.status.received` | Received | Client area - status badge |
| `dashboard.questionnaire.body.notSent` | Roy will send you a short questionnaire so the call can start with what matters to you. | Client area - text |
| `dashboard.questionnaire.body.sent` | The questionnaire has been sent to you. It takes about five minutes to fill in. | Client area - text. Five minutes is the target set in task 7 |
| `dashboard.questionnaire.body.received` | Your answers are in. Roy will read them before the call. | Client area - text |
| `dashboard.questionnaire.advisoryNote` | Before the call, send Roy your existing itinerary. | Client area - text. Advisory |
| `dashboard.files.title` | Files | Client area - card heading |
| `dashboard.files.empty.launch` | No files here yet. Until this area opens, Roy sends your files to you directly. | Client area - empty state. Launch wording. Files on the site arrive only with the admin area in January |
| `dashboard.files.empty.fullPlanning` | No files here yet. Your information files and itinerary will appear here after the first call. | Client area - empty state. The mockup wording. Use only once file delivery works |
| `dashboard.files.empty.call` | No files here yet. Anything Roy sends you will appear here. | Client area - empty state. Consultation and advisory, once file delivery works |
| `dashboard.help.title` | Need anything? | Client area - card heading |
| `dashboard.help.body` | A question, a change, or just something you're weighing up. Roy is on WhatsApp. | Client area - text |
| `dashboard.help.action` | Message Roy | Client area - button |

## 4. Checkout and scheduling

| Key | Text | Where it appears |
| --- | --- | --- |
| `checkout.title` | Summary and payment | Checkout - heading |
| `checkout.changeService` | Change service | Checkout - link |
| `checkout.how.title` | How payment works | Checkout - card heading |
| `checkout.how.fullPlanning.now` | Now: an advance. | Checkout - text. The words before the colon are bold |
| `checkout.how.fullPlanning.afterCall` | After the call: Roy sets the final price based on your trip. | Checkout - text |
| `checkout.how.fullPlanning.afterApproval` | After you approve the itinerary: you pay the balance. | Checkout - text |
| `checkout.how.consultation` | Now: payment in full. Then you book your call. | Checkout - text. Not in the mockup. Follows the payment wording on the service card |
| `checkout.how.advisory` | Now: payment in full. Then you send Roy your itinerary and book the call. | Checkout - text. Not in the mockup. Follows the payment wording on the service card |
| `checkout.payNow` | To pay now | Checkout - text. Next to it the amount, supplied as {amount} |
| `checkout.taxNote` | No VAT (exempt dealer) · A receipt is emailed after payment | Checkout - text |
| `checkout.termsRequired` | To continue to payment, please tick the box confirming the terms and cancellation policy. | Checkout - message under field. The checkbox label itself belongs to task 2 |
| `checkout.submit` | Continue to secure payment | Checkout - button |
| `checkout.redirecting` | Taking you to the payment page... | Checkout - button state while sending |
| `checkout.secureNote` | Payment is made on the payment provider's secure page. Your card details are not stored on this site. | Checkout - text |
| `checkout.startError` | The payment page didn't open. Try again, and if it keeps happening, message Roy on WhatsApp. | Checkout - message at top of form |
| `checkout.success.title` | Payment received. | Scheduling - banner. The success message, at the top of the scheduling page |
| `checkout.success.body` | We've emailed you a receipt. | Scheduling - banner |
| `checkout.failed.title` | The payment didn't go through | Checkout - message |
| `checkout.failed.body` | It happens sometimes. Trying again or using another card usually solves it. If you see a charge on your card, message Roy and we'll check. | Checkout - message |
| `checkout.failed.retry` | Try again | Checkout - button |
| `checkout.cancelled.title` | Your payment hasn't been made yet | Checkout - message. When returning from the payment page without paying |
| `checkout.cancelled.body` | The service you chose is saved. You can return to payment whenever you're ready, or ask Roy a question first. | Checkout - message |
| `checkout.cancelled.action` | Back to payment | Checkout - button |
| `checkout.pending.title` | We're checking your payment | Checkout - message. When the provider's confirmation is delayed |
| `checkout.pending.body` | The confirmation from the payment provider hasn't arrived yet. It can take a few moments. There's no need to pay again. | Checkout - message |
| `checkout.alreadyPaid.title` | This service is already paid for | Checkout - message |
| `checkout.alreadyPaid.body` | There's no need to pay again. You can go on to book your meeting. | Checkout - message |
| `checkout.alreadyPaid.action` | Book a meeting | Checkout - button |
| `schedule.title.first` | Book your first Zoom call | Scheduling - heading |
| `schedule.title.second` | Book your second Zoom call | Scheduling - heading |
| `schedule.title.consultation` | Book your consultation call | Scheduling - heading |
| `schedule.title.advisory` | Book a call about your itinerary | Scheduling - heading |
| `schedule.subtitle` | Pick a day and time that suit you. Times are in Israel time. | Scheduling - text under heading |
| `schedule.prevWeek` | Previous week | Scheduling - screen-reader text |
| `schedule.nextWeek` | Next week | Scheduling - screen-reader text |
| `schedule.slotsTitle` | Available times on {weekday} | Scheduling - card heading |
| `schedule.selected` | You picked: {date}, {time} | Scheduling - text |
| `schedule.confirm` | Confirm meeting | Scheduling - button |
| `schedule.questionnaireNote` | Before the call, Roy will send you a short questionnaire. | Scheduling - text |
| `schedule.advisoryNote` | Before the call, send Roy your existing itinerary. | Scheduling - text. Advisory |
| `schedule.noSlots.title` | No times available this week | Scheduling - empty state |
| `schedule.noSlots.body` | Try next week, or message Roy and we'll find a time that works. | Scheduling - empty state |
| `schedule.slotTaken` | That time was just taken. Please pick another. | Scheduling - message at top of form |
| `schedule.error` | The meeting wasn't booked. Try again, or message Roy and we'll set it up together. | Scheduling - message at top of form |
| `schedule.success.title` | Your meeting is booked | Scheduling - message |
| `schedule.success.body` | When: {date}, {time} (Israel time). We've emailed you the Zoom link and a way to change the time. | Scheduling - message |
| `schedule.success.action` | Go to my account | Scheduling - button |
| `schedule.reschedule.title` | Change your meeting time | Scheduling - heading |
| `schedule.reschedule.success` | Your meeting time is updated. We've emailed you the new details. | Scheduling - message |

## 5. 404 and general error page

| Key | Text | Where it appears |
| --- | --- | --- |
| `notFound.metaTitle` | Page not found | 404 page - browser tab title |
| `notFound.title` | This road doesn't lead anywhere | 404 page - heading |
| `notFound.body` | The link may have changed, or the page may have been removed. You can carry on from here: | 404 page - text under heading |
| `notFound.home` | Back to home | 404 page - button |
| `notFound.whatsapp` | Message Roy | 404 page - button |
| `error.metaTitle` | Temporary problem | Error page - browser tab title |
| `error.title` | Something went wrong along the way | Error page - heading |
| `error.body` | The problem is on our side, not yours. Try loading the page again. If it keeps happening, message Roy and we'll sort it out. | Error page - text under heading |
| `error.retry` | Reload the page | Error page - button |
| `error.home` | Back to home | Error page - button |
| `error.whatsapp` | Message Roy | Error page - button |

## 6. Homepage FAQ

| Key | Text | Where it appears |
| --- | --- | --- |
| `faq.eyebrow` | FAQ | Homepage FAQ - text. Above the heading, after the number 06 |
| `faq.title` | What people ask before they start | Homepage FAQ - heading. As in the mockup |
| `faq.items.cost.q` | How much does it cost? | Homepage FAQ - question. Question 1 of 8. In the mockup, wording improved |
| `faq.items.cost.a` | It depends on the service. The consultation call and the existing trip advisory each have a fixed price, paid up front. For full trip planning you pay an advance, and Roy sets the final price in a call, based on your trip. You always see the exact amount before you pay. | Homepage FAQ - answer |
| `faq.items.difference.q` | What's the difference between a consultation call and full trip planning? | Homepage FAQ - question. Question 2 of 8. New |
| `faq.items.difference.a` | In a consultation call you get recommendations, an explanation of the regions and a framework for your trip in one Zoom call, and you carry on planning yourselves. With full trip planning Roy builds a day-by-day itinerary, books restaurants, wineries and activities, and stays with you throughout the trip. | Homepage FAQ - answer |
| `faq.items.undecided.q` | We haven't decided what suits us yet. Can we still get in touch? | Homepage FAQ - question. Question 3 of 8. In the mockup, wording improved |
| `faq.items.undecided.a` | Yes. Message Roy on WhatsApp or leave your details in the form at the bottom of the page, and he'll explain what each service gives you. Getting in touch doesn't commit you to anything. | Homepage FAQ - answer |
| `faq.items.existingTrip.q` | We've already built an itinerary ourselves. Is there anything here for us? | Homepage FAQ - question. Question 4 of 8. In the mockup, wording improved |
| `faq.items.existingTrip.a` | Yes. With the existing trip advisory you send Roy your itinerary and he goes through it with you on a Zoom call, pointing out the gaps and adding places you won't find in guidebooks. | Homepage FAQ - answer |
| `faq.items.support.q` | Is there support during the trip itself? | Homepage FAQ - question. Question 5 of 8. In the mockup, wording improved |
| `faq.items.support.a` | With full trip planning, yes. Roy is available on WhatsApp for questions and changes, from the first call until you're back home. | Homepage FAQ - answer |
| `faq.items.calls.q` | How do the calls with Roy take place? | Homepage FAQ - question. Question 6 of 8. New |
| `faq.items.calls.a` | On Zoom. After you pay, you pick a day and time on the site that suit you and get an email with the link. Roy lives in Tuscany, and times on the site are shown in Israel time. | Homepage FAQ - answer |
| `faq.items.payment.q` | How do we pay, and do we get a receipt? | Homepage FAQ - question. Question 7 of 8. New |
| `faq.items.payment.a` | You pay on the payment provider's secure page, and your card details are not stored on this site. A receipt is emailed to you after every payment. Roy is registered in Israel as an exempt dealer (osek patur), so no VAT is charged and no tax invoice is issued. | Homepage FAQ - answer |
| `faq.items.areas.q` | Which areas do you plan trips for? | Homepage FAQ - question. Question 8 of 8. In the mockup, wording improved |
| `faq.items.areas.a` | Tuscany and northern Italy. These are the areas where Roy lives and travels, and where his recommendations come from. | Homepage FAQ - answer. Waits for Roy's answer on regions in the decisions sheet |

## Notes for Claude Code

Read these before using the tables. None of them is a request to change code outside the normal loop.

1. Consent wording is owned by tasks 1 and 2 and is not repeated here. Privacy: `privacy.register.notice`, `privacy.register.checkbox`, `privacy.register.checkboxError`, `privacy.google.notice`, `privacy.callback.notice` in `content/legal/privacy-notes.md`. Terms: the checkout checkbox label is in the task 2 Claude Doc linked from `content/legal/terms-notes.md`. `checkout.termsRequired` here is only the message shown when that box is left unticked.
2. Two conflicts between the mockup and task 1, both legal calls and both in the open questions (H8): the register mockup has one combined checkbox for terms and privacy while task 1 requires a separate, required privacy checkbox, and the call-back form mockup has a one-line privacy note while task 1 wrote a five-sentence notice. Build to tasks 1 and 2 and flag both in the G1 report.
3. Keys marked "Replaces" change the value of an existing key or retire it. Existing keys that the mockup keeps as they are stay untouched and are not listed: `auth.login.orDivider`, `auth.login.magicLinkSentTitle`, `auth.login.magicLinkSentBody`, `auth.login.magicLinkTryAgain`, `auth.login.noAccount`, `auth.login.registerLink`, `auth.register.phone`, `auth.register.password`, `auth.register.passwordHint`, `auth.register.hasAccount`, `auth.register.loginLink`, `auth.register.successTitle`, `auth.register.successHeading`, `auth.register.successBody`, `auth.register.goToLogin`, `dashboard.signOut`.
4. Field messages go under their field and are tied to it with `aria-describedby`. Form-level messages go at the top of the form in an element with `role="alert"`. Every button state (sending, success, error) has visible text.
5. `auth.forgot.sent.body` is deliberately the same whether or not an account exists. `auth.errors.emailInUse` does reveal that an address is registered, because the task brief asks for that message. If the auth provider is configured not to report existing addresses on sign-up, leave that protection on and drop the key.
6. `auth.errors.sessionExpired` promises a return to the same place, and `errors.offline` promises that the form keeps what was typed. Implement both behaviours or cut the second sentence of each.
7. The meeting platform is an open question (H7). Zoom is named in these keys: `dashboard.meeting.title.first`, `dashboard.meeting.title.second`, `dashboard.meeting.linkNote`, `schedule.title.first`, `schedule.title.second`, `schedule.success.body`, `faq.items.difference.a`, `faq.items.existingTrip.a`, `faq.items.calls.a`. If the answer is Meet, change the word in both languages.
8. "Israel time" is true only if the scheduling embed is locked to the Asia/Jerusalem time zone. If the embed shows the visitor's own time zone, replace the phrase with that zone's name in: `dashboard.meeting.when`, `schedule.subtitle`, `schedule.success.body`, `faq.items.calls.a`.
9. The scheduling strings wrap the Cal.com embed. Text inside the embed comes from Cal.com's own localisation and is not covered here.
10. Files at launch: use `dashboard.files.empty.launch`. The mockup wording (`dashboard.files.empty.fullPlanning`) promises files on the site, which only arrive with M4.
11. The amount appears only as `{amount}` next to `checkout.payNow`, formatted with its currency by the server. No other string may carry an amount.
12. A root-level error boundary cannot load translations. Show `error.title` and `error.body` there in both languages.
13. The review cards in the homepage mockup carry a star graphic labelled "5 out of 5 stars". The source reviews are Facebook posts with no rating. Do not ship a rating label without a source. Raised with Roee in the open questions file.
