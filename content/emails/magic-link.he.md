status: draft
date: 2026-12-20
language: he
open questions: none in the text. Sender address and two-language delivery: see variables.md

# magic-link (he)

- To: client
- Trigger: the client asks to sign in without a password
- Sent by: Supabase Auth, template "Magic link"
- Variables: {name}, {login_url}
- Notation and fallbacks: content/emails/variables.md

## Subject

קישור הכניסה שלכם ל-Meroz in Italia

## Preview

הקישור תקף לזמן קצר ולכניסה אחת בלבד.

## Body

שלום {name},

ביקשתם להיכנס לחשבון בלי סיסמה. לחצו על הכפתור ותגיעו ישר לאזור האישי שלכם.

BUTTON: כניסה לחשבון | {login_url}

הקישור תקף לזמן קצר ולכניסה אחת. אם פג תוקפו, בקשו קישור חדש בעמוד הכניסה.

לא ביקשתם קישור? אפשר להתעלם מהמייל, ושום דבר לא ישתנה בחשבון.

רועי מרוז, Meroz in Italia

שאלות? כתבו לי בוואטסאפ: https://wa.me/972544614060
