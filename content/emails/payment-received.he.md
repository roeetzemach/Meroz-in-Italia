status: draft
date: 2026-12-20
language: he
open questions: yes - Roy: registered business name, dealer number, business address, charge currency, how the existing itinerary is sent. Legal: the cancellation line follows section 6 of the draft terms and waits for their approval. Build: whether the receipt arrives in a separate email

# payment-received (he)

- To: client
- Trigger: the payment provider confirms the payment
- Sent by: site, through Resend
- Variables: {name}, {service}, {amount}, {currency}, {payment_date}, {receipt_url}, {booking_url}, {terms_url}
- Notation and fallbacks: content/emails/variables.md

## Subject

התשלום התקבל - {service}

## Preview

הקבלה בפנים. השלב הבא: קובעים מועד לשיחה.

## Body

שלום {name},

כאן רועי. התשלום שלכם התקבל, תודה.

שירות: {service}
סכום ששולם: {amount} {currency}
תאריך: {payment_date}
קבלה: {receipt_url}

<!-- IF service=full_planning -->
הסכום הזה הוא המקדמה. את המחיר הסופי אקבע אחרי השיחה הראשונה שלנו, לפי אופי הטיול, והיתרה משולמת רק אחרי שתאשרו את המסלול.
<!-- ENDIF -->

<!-- IF service=existing_trip -->
שלחו לי את המסלול הקיים שלכם לפני השיחה, בוואטסאפ או בתשובה למייל הזה.
<!-- ENDIF -->

השלב הבא: קובעים מועד לשיחה.

BUTTON: קביעת מועד לשיחה | {booking_url}

נותן השירות: רועי מרוז [השם הרשום של העסק, אם שונה], עוסק פטור מספר [מספר עוסק], [כתובת העסק]. המחיר אינו כולל מע"מ ולא יתווסף לו מע"מ.

ביטול: אפשר לבטל את ההזמנה בתוך 14 יום מיום התשלום או מיום קבלת המייל הזה, לפי המאוחר, אם הודעתם לפחות שני ימים שאינם ימי מנוחה לפני מועד השיחה. מבטלים בהודעה לכתובת info@merozinitalia.com או בוואטסאפ. התנאים המלאים בתקנון: {terms_url} [נוסח הביטול מחכה לאישור התקנון]

רועי מרוז, Meroz in Italia

שאלות? כתבו לי בוואטסאפ: https://wa.me/972544614060
