status: draft
date: 2026-12-20
language: he
open questions: none in the text. Sender address and two-language delivery: see variables.md

# password-reset (he)

- To: client
- Trigger: the client taps "שכחת סיסמה?" on the sign-in page
- Sent by: Supabase Auth, template "Reset password"
- Variables: {name}, {reset_url}
- Notation and fallbacks: content/emails/variables.md

## Subject

איפוס הסיסמה שלכם

## Preview

בוחרים סיסמה חדשה וממשיכים. הקישור תקף לזמן קצר.

## Body

שלום {name},

התקבלה בקשה לאפס את הסיסמה של החשבון שלכם ב-Meroz in Italia. לחצו על הכפתור ובחרו סיסמה חדשה.

BUTTON: בחירת סיסמה חדשה | {reset_url}

הקישור תקף לזמן קצר ולשימוש אחד. אם פג תוקפו, לחצו שוב על "שכחת סיסמה?" בעמוד הכניסה.

לא ביקשתם לאפס? אפשר להתעלם מהמייל. הסיסמה הנוכחית נשארת בתוקף.

רועי מרוז, Meroz in Italia

שאלות? כתבו לי בוואטסאפ: https://wa.me/972544614060
