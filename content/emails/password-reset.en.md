status: draft
date: 2026-12-20
language: en
open questions: none in the text. Sender address and two-language delivery: see variables.md

# password-reset (en)

- To: client
- Trigger: the client taps "Forgot password?" on the sign-in page
- Sent by: Supabase Auth, template "Reset password"
- Variables: {name}, {reset_url}
- Notation and fallbacks: content/emails/variables.md

## Subject

Reset your password

## Preview

Choose a new password and carry on. The link expires after a short time.

## Body

Hi {name},

A password reset was requested for your Meroz in Italia account. Tap the button to choose a new password.

BUTTON: Choose a new password | {reset_url}

The link works once and expires after a short time. If it has expired, tap "Forgot password?" on the sign-in page again.

Didn't request this? You can ignore this email. Your current password stays as it is.

Roy Meroz, Meroz in Italia

Questions? Message me on WhatsApp: https://wa.me/972544614060
