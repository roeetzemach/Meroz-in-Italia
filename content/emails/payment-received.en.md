status: draft
date: 2026-12-20
language: en
open questions: yes - Roy: registered business name, dealer number, business address, charge currency, how the existing itinerary is sent. Legal: the cancellation line follows section 6 of the draft terms and waits for their approval. Build: whether the receipt arrives in a separate email

# payment-received (en)

- To: client
- Trigger: the payment provider confirms the payment
- Sent by: site, through Resend
- Variables: {name}, {service}, {amount}, {currency}, {payment_date}, {receipt_url}, {booking_url}, {terms_url}
- Notation and fallbacks: content/emails/variables.md

## Subject

Payment received - {service}

## Preview

Your receipt is inside. Next step: pick a time for our call.

## Body

Hi {name},

Roy here. Your payment came through, thank you.

Service: {service}
Amount paid: {amount} {currency}
Date: {payment_date}
Receipt: {receipt_url}

<!-- IF service=full_planning -->
This amount is the advance. I'll set the final price after our first call, based on the kind of trip you want, and the balance is due only after you approve the itinerary.
<!-- ENDIF -->

<!-- IF service=existing_trip -->
Please send me your current itinerary before the call, on WhatsApp or by replying to this email.
<!-- ENDIF -->

Next step: pick a time for our call.

BUTTON: Book your call | {booking_url}

Service provider: Roy Meroz [registered business name, if different], Israeli exempt dealer (osek patur) no. [dealer number], [business address]. The price does not include VAT and no VAT will be added.

Cancelling: you can cancel this order within 14 days of the payment or of receiving this email, whichever is later, as long as you tell me at least two days that are not rest days before the call. To cancel, write to info@merozinitalia.com or message me on WhatsApp. Full terms: {terms_url} [cancellation wording waits for the terms to be approved]

Roy Meroz, Meroz in Italia

Questions? Message me on WhatsApp: https://wa.me/972544614060
