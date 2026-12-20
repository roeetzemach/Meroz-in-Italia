status: draft
date: 2026-12-20
language: en
open questions: none in the text. Sender address and two-language delivery: see variables.md

# magic-link (en)

- To: client
- Trigger: the client asks to sign in without a password
- Sent by: Supabase Auth, template "Magic link"
- Variables: {name}, {login_url}
- Notation and fallbacks: content/emails/variables.md

## Subject

Your sign-in link for Meroz in Italia

## Preview

The link works once and expires after a short time.

## Body

Hi {name},

You asked to sign in without a password. Tap the button and you'll go straight to your account.

BUTTON: Sign in | {login_url}

The link works once and expires after a short time. If it has expired, ask for a new one on the sign-in page.

Didn't ask for a link? You can ignore this email and nothing in your account will change.

Roy Meroz, Meroz in Italia

Questions? Message me on WhatsApp: https://wa.me/972544614060
