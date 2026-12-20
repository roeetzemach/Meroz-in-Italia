status: draft
date: 2026-12-20
language: en
open questions: none in the text. Sender address and two-language delivery: see variables.md

# signup-confirmation (en)

- To: client
- Trigger: right after registration with email and password
- Sent by: Supabase Auth, template "Confirm signup"
- Variables: {name}, {confirm_url}
- Notation and fallbacks: content/emails/variables.md

## Subject

Confirm your email address

## Preview

One tap and your Meroz in Italia account is ready.

## Body

Hi {name},

Thanks for signing up with Meroz in Italia. To activate your account, please confirm that this email address is yours.

BUTTON: Confirm email address | {confirm_url}

The link works once and expires after a short time. If the button doesn't open, copy this address into your browser: {confirm_url}

Didn't sign up? You can ignore this email and the account won't be activated.

Roy Meroz, Meroz in Italia

Questions? Message me on WhatsApp: https://wa.me/972544614060
