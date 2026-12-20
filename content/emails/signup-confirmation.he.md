status: draft
date: 2026-12-20
language: he
open questions: none in the text. Sender address and two-language delivery: see variables.md

# signup-confirmation (he)

- To: client
- Trigger: right after registration with email and password
- Sent by: Supabase Auth, template "Confirm signup"
- Variables: {name}, {confirm_url}
- Notation and fallbacks: content/emails/variables.md

## Subject

אשרו את כתובת האימייל שלכם

## Preview

לחיצה אחת והחשבון שלכם ב-Meroz in Italia פעיל.

## Body

שלום {name},

תודה שנרשמתם ל-Meroz in Italia. כדי להפעיל את החשבון, אשרו שכתובת האימייל הזאת שלכם.

BUTTON: אישור כתובת האימייל | {confirm_url}

הקישור תקף לזמן קצר ולשימוש אחד. אם הכפתור לא נפתח, העתיקו את הכתובת הזאת לדפדפן: {confirm_url}

לא נרשמתם? אפשר להתעלם מהמייל, והחשבון לא יופעל.

רועי מרוז, Meroz in Italia

שאלות? כתבו לי בוואטסאפ: https://wa.me/972544614060
