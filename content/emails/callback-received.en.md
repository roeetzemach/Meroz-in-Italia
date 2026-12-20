status: draft
date: 2026-12-20
language: en
open questions: yes - Roy: the response time, in the preview and the body. Roee: the call-back form collects no email address, so this email can only go to a signed-in visitor unless an optional email field is added

# callback-received (en)

- To: client
- Trigger: the call-back form is submitted and an email address is known
- Sent by: site, through Resend
- Variables: {name}, {service}, {phone}
- Notation and fallbacks: content/emails/variables.md

## Subject

I got your message

## Preview

I'll get back to you by phone or WhatsApp [within the response time].

## Body

Hi {name},

Roy here. I got your request about {service}, and I'll get back to you on {phone} [within the response time - Roy to confirm].

Roy Meroz, Meroz in Italia

Rather not wait? Message me on WhatsApp now and we'll take it from there: https://wa.me/972544614060
