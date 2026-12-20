status: draft
date: 2026-12-20
language: he
open questions: yes - Roy: the response time, in the preview and the body. Roee: the call-back form collects no email address, so this email can only go to a signed-in visitor unless an optional email field is added

# callback-received (he)

- To: client
- Trigger: the call-back form ("חזרו אליי") is submitted and an email address is known
- Sent by: site, through Resend
- Variables: {name}, {service}, {phone}
- Notation and fallbacks: content/emails/variables.md

## Subject

קיבלתי את הפנייה שלכם

## Preview

אחזור אליכם בטלפון או בוואטסאפ [בתוך זמן המענה].

## Body

שלום {name},

כאן רועי. קיבלתי את הפנייה שלכם בנושא {service}, ואחזור אליכם למספר {phone} [בתוך זמן המענה - לאישור רועי].

רועי מרוז, Meroz in Italia

לא רוצים לחכות? כתבו לי עכשיו בוואטסאפ ונתחיל משם: https://wa.me/972544614060
