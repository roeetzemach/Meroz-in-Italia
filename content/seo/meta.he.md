status: approved
date: 2026-12-20
language: he
open questions: 5 - listed at the end of this file (2 for Roee, 2 for Roy, 1 for Claude Code)

# SEO titles, descriptions and share text - Hebrew (task 10)

The strings below are Hebrew, written for visitors. The keys and notes are English, for Claude Code. The English strings are in `content/seo/meta.en.md`.

## How to use this file

- Each page block gives the exact strings for `<title>`, `<meta name="description">`, `og:title` and `og:description`. The number in brackets is the character count.
- Limits used: title 60, description 155, og:title 60, og:description 110. The first two come from the task brief. The og:description limit is a working choice, not a platform rule.
- Google states there is no fixed length for titles or descriptions and that it truncates to fit the device width, and that it may rewrite either. The limits are a convention, not a guarantee of what is shown.
- The title already contains the brand. Do not add a site-wide title template on top of it.
- `twitter:title` and `twitter:description` reuse the og values.
- No price amounts anywhere in these strings. Do not add any.
- `h1 proposed` is a recommendation. Only the homepage h1 changes an approved-pending mockup, so it waits for Roee (open question 1).

## Pages

### home (דף הבית)

- path: /he
- robots: index, follow
- title (49): תכנון טיול בטוסקנה בהתאמה אישית | Meroz in Italia
- description (139): רועי מרוז גר בטוסקנה ומתכנן לכם טיול אישי: מסלול יום אחר יום, הזמנות למסעדות וליקבים וליווי לאורך כל הטיול. אפשר גם להתחיל בשיחת ייעוץ אחת.
- og:title (37): טיול בטוסקנה, מתוכנן על ידי מי שגר שם
- og:description (86): מסלול אישי, הזמנות וליווי לאורך הטיול. בוחרים שירות, קובעים שיחה עם רועי ויוצאים לדרך.
- h1 proposed: הטיול לטוסקנה שחלמתם עליו. מתוכנן בשבילכם.
- h1 current: הטיול לאיטליה שחלמתם עליו. מתוכנן בשבילכם.
- h1 note: change one word (איטליה to טוסקנה) so the main heading names the place people search for. Needs Roee's approval: it changes the mockup hero.

### full-planning (תכנון מסע מלא)

- path: /he/services/full-planning
- robots: index, follow
- title (57): תכנון מסע מלא בטוסקנה, עם הזמנות וליווי | Meroz in Italia
- description (146): שאלון אישי, שתי שיחות זום, מסלול מפורט יום אחר יום, הזמנות למסעדות, ליקבים ולקורסים וליווי לאורך כל הטיול. מקדמה בהזמנה, והיתרה אחרי אישור המסלול.
- og:title (46): תכנון מסע מלא בטוסקנה: יוצאים לדרך עם הכל מוכן
- og:description (66): רועי בונה איתכם את המסלול, מטפל בהזמנות ונשאר זמין לאורך כל הטיול.
- h1 proposed: תכנון מסע מלא בטוסקנה
- h1 current: none, the page does not exist yet
- h1 note: new page. The service name plus the place.

### consultation (שיחת ייעוץ)

- path: /he/services/consultation
- robots: index, follow
- title (48): שיחת ייעוץ לטיול בטוסקנה, בזום | Meroz in Italia
- description (140): שיחת זום אחת עם רועי מרוז, שגר בטוסקנה: המלצות לפי ההעדפות שלכם, הסבר על האזורים ומסגרת למסלול. משלמים מראש, קובעים מועד וממשיכים לתכנן לבד.
- og:title (43): שיחת ייעוץ אחת, לפני שמתכננים את טוסקנה לבד
- og:description (77): המלצות, הסבר על האזורים ומסגרת למסלול בשיחת זום עם רועי. משם אתם ממשיכים לבד.
- h1 proposed: שיחת ייעוץ לטיול בטוסקנה
- h1 current: none, the page does not exist yet
- h1 note: new page. The service name plus the place.

### advisory (ייעוץ למסע בנוי)

- path: /he/services/advisory
- robots: index, follow
- title (58): כבר בניתם מסלול לטוסקנה? ייעוץ למסע בנוי | Meroz in Italia
- description (144): שולחים לרועי את המסלול שבניתם ועוברים עליו יחד בשיחת זום: מה חסר, מה כדאי לשנות ואילו מקומות להוסיף. משלמים מראש, שולחים את המסלול וקובעים שיחה.
- og:title (42): יש לכם מסלול לטוסקנה? רועי עובר עליו איתכם
- og:description (73): סקירה של המסלול הקיים, המלצות לשדרוג ומקומות פחות מתוירים, בשיחת זום אחת.
- h1 proposed: ייעוץ למסע בנוי: עוברים יחד על המסלול שלכם
- h1 current: none, the page does not exist yet
- h1 note: new page. The service name alone does not say what it is, so the heading explains it.

### reviews (המלצות)

- path: /he/reviews
- robots: index, follow
- title (47): המלצות של לקוחות על רועי מרוז | Meroz in Italia
- description (128): מה כתבו מטיילים שרועי מרוז תכנן להם טיול בטוסקנה: על המסלול, על ההזמנות ועל הליווי בזמן הטיול. ההמלצות מובאות במילים של הלקוחות.
- og:title (44): מה מספרים מי שטיילו בטוסקנה עם מסלול של רועי
- og:description (51): המלצות של לקוחות על התכנון ועל הליווי, במילים שלהם.
- h1 proposed: המלצות של לקוחות
- h1 current: לקוחות שחזרו ולא מפסיקים לספר
- h1 note: the current line is the homepage section heading. On its own page the heading should say plainly what the page is; the current line can stay as a sub-heading.

### faq (שאלות נפוצות)

- path: /he/faq
- robots: index, follow
- title (52): שאלות נפוצות על תכנון טיול בטוסקנה | Meroz in Italia
- description (142): איך משלמים, מה כולל כל שירות, האם יש ליווי בזמן הטיול ולאילו אזורים מתכננים. תשובות קצרות לפני שבוחרים שירות, ואפשר גם לשאול את רועי בוואטסאפ.
- og:title (38): לפני שמתחילים: שאלות ותשובות על השירות
- og:description (64): תשלום, ליווי, אזורים ומה מתאים למי. תשובות קצרות לשאלות שחוזרות.
- h1 proposed: שאלות נפוצות
- h1 current: כל מה שרציתם לדעת לפני שמתחילים
- h1 note: the current line is the homepage section heading in the mockup. On its own page the heading should be the plain name; the current line can stay as a sub-heading.

### register (הרשמה)

- path: /he/auth/register
- robots: noindex, follow
- title (36): הרשמה והזמנת שירות | Meroz in Italia
- description (96): פותחים חשבון בכמה פרטים קצרים, ממשיכים לתשלום וקובעים פגישה עם רועי. הסכום מוצג לכם לפני התשלום.
- og:title (29): הרשמה: מתחילים לתכנן את הטיול
- og:description (44): כמה פרטים קצרים, תשלום וקביעת פגישה עם רועי.
- h1 proposed: הרשמה
- h1 current: הרשמה (live site), נעים להכיר (mockup)
- h1 note: keep the live heading as the h1 so the page names its purpose; the mockup line can sit above it as a small greeting. Low priority: the page is noindex.

### login (כניסה)

- path: /he/auth/login
- robots: noindex, follow
- title (30): כניסה לחשבון | Meroz in Italia
- description (86): כניסה לחשבון שלכם באתר. אפשר להיכנס עם Google, עם סיסמה או עם קישור שנשלח אליכם במייל.
- og:title (17): כניסה לחשבון שלכם
- og:description (44): כניסה עם Google, עם סיסמה או עם קישור במייל.
- h1 proposed: כניסה לחשבון
- h1 current: כניסה לחשבון (live site), ברוכים השבים (mockup)
- h1 note: keep the live heading as the h1; the mockup line can sit above it as a small greeting. Low priority: the page is noindex.

### privacy (מדיניות פרטיות)

- path: /he/privacy
- robots: index, follow
- title (32): מדיניות פרטיות | Meroz in Italia
- description (97): איזה מידע נאסף באתר ובמהלך השירות, למה הוא נאסף, איפה הוא נשמר ומה הזכויות שלכם. כתוב בשפה פשוטה.
- og:title (23): מדיניות הפרטיות של האתר
- og:description (38): איזה מידע נאסף, למה, ומה הזכויות שלכם.
- h1 proposed: מדיניות פרטיות
- h1 current: מדיניות פרטיות
- h1 note: no change.

### terms (תקנון)

- path: /he/terms
- robots: index, follow
- title (35): תקנון ותנאי שימוש | Meroz in Italia
- description (94): התנאים של השירותים באתר: מה כולל כל שירות, איך מזמינים ומשלמים, ומה מדיניות הביטולים וההחזרים.
- og:title (27): התקנון ותנאי השימוש של האתר
- og:description (41): מה כולל כל שירות, איך משלמים ואיך מבטלים.
- h1 proposed: תקנון ותנאי שימוש
- h1 current: תקנון ותנאי שימוש - Meroz in Italia
- h1 note: drop the brand from the heading; the brand is already in the title and in the header.

### accessibility (הצהרת נגישות)

- path: /he/accessibility
- robots: index, follow
- title (30): הצהרת נגישות | Meroz in Italia
- description (102): מצב הנגישות של האתר, התקן שלפיו הוא נבדק, המגבלות הידועות ודרכי הפנייה לבקשות ולדיווח על בעיות נגישות.
- og:title (21): הצהרת הנגישות של האתר
- og:description (46): מצב הנגישות, המגבלות הידועות ואיך פונים אלינו.
- h1 proposed: הצהרת נגישות
- h1 current: הצהרת נגישות
- h1 note: no change.

## URL structure

Verified on 2026-12-20: `https://merozinitalia.com/` redirects to `https://www.merozinitalia.com/he`. Google indexes the `www` host. Canonical URLs therefore use `https://www.merozinitalia.com`.

| page | this locale | other locale |
| --- | --- | --- |
| home | /he | /en |
| full-planning | /he/services/full-planning | /en/services/full-planning |
| consultation | /he/services/consultation | /en/services/consultation |
| advisory | /he/services/advisory | /en/services/advisory |
| reviews | /he/reviews | /en/reviews |
| faq | /he/faq | /en/faq |
| register | /he/auth/register | /en/auth/register |
| login | /he/auth/login | /en/auth/login |
| privacy | /he/privacy | /en/privacy |
| terms | /he/terms | /en/terms |
| accessibility | /he/accessibility | /en/accessibility |

Rules:

- Same Latin slug in both languages, lower case, words joined by hyphens. Only the locale prefix differs. No Hebrew characters in paths.
- Keep the `/he` and `/en` prefix on every page, as the site does today. `/` keeps redirecting to `/he`.
- `rel="canonical"` on every page points to itself on the `www` host. `hreflang` alternates on every indexable page: `he`, `en`, and `x-default` pointing to the `/he` version.
- `/auth/*` and `/dashboard` are `noindex` and stay out of `sitemap.xml`, in line with the crawler policy in BRIEF.md.
- The homepage sections keep their anchors (`#services`, `#how`, `#about`, `#reviews`, `#faq`, `#contact`). Anchors are not pages and do not go in the sitemap.
- The service slugs match the content file names of task 5 (`full-planning`, `consultation`, `advisory`). The register link keeps its `?service=` parameter; the canonical of the register page has no parameter.

## Research notes (2026-12-20)

Checked in Google from Roee's computer in Israel (hl=he, gl=il), first page only. Not checked: search volumes, mobile results, Bing, ranks beyond page one. Results may be personalized.

- Google corrects "תכנון טיול לטוסקנה" to "תכנון טיול בטוסקנה" and autocompletes only the "בטוסקנה" forms. Titles use "בטוסקנה".
- Autocomplete for "טיול לטוסקנה": 5 ימים, 7 ימים, שבוע, לזוג, עם ילדים, עם רכב, המלצות, ואומבריה. For "מסלול טוסקנה": 3, 4, 6, 8, 10 ימים and "תכנון מסלול טוסקנה". These are information searches and belong to articles, not to service page titles.
- "ייעוץ טיול" autocompletes to Japan, South America and the USA, not to Tuscany or Italy.
- First page for "תכנון טיול לטוסקנה": an AI overview, guides (travelitaly.co.il, lametayel.co.il, masa.co.il, tuscany.co.il), competing services (selectedplaces.co.il, hamagaf.com), a Facebook group, one ad. merozinitalia.com is not on it.
- First page for "תכנון טיול בהתאמה אישית לטוסקנה": three ads on top, then hamagaf.com, selectedplaces.co.il, north-italy.co.il, hakolal.co.il, michal-dror.com, a post from the group "טוסקנה למטיילים", travelitaly.co.il. merozinitalia.com is not on it.
- Brand searches: for "Meroz in Italia" and for "רועי מרוז טוסקנה" the site is first. The title Google shows is "Meroz" only, and the snippet is built from the menu and hero text, because the pages have no title and no description.
- English ("custom Tuscany trip planner local", gl=us): the first page is local agencies writing in English.

Sources opened:

- https://developers.google.com/search/docs/appearance/title-link
- https://developers.google.com/search/docs/appearance/snippet (read through the search result excerpt only, not opened in full)
- https://developers.google.com/search/docs/crawling-indexing/url-structure

## Open questions

1. Roee: approve the homepage h1 change from "הטיול לאיטליה שחלמתם עליו" to "הטיול לטוסקנה שחלמתם עליו" (and "Italy" to "Tuscany" in English). It changes the mockup hero.
2. Roee: approve the URL structure above. It becomes hard to change once pages are indexed and shared.
3. Roy: consent of the clients to publish their reviews by name. The reviews page title and description assume a public reviews page exists.
4. Roy: is "טוסקנה" enough in titles, or should "צפון איטליה" or "אומבריה" appear too? The mockup FAQ says he plans Tuscany and northern Italy. Titles here say Tuscany only.
5. Claude Code: STATE.md (H14) says the sitemap is published, but on 2026-12-20 `https://www.merozinitalia.com/sitemap.xml` and `/robots.txt` returned 404, and `/he` and `/en` had no title, description, og tags, canonical or hreflang. Check against production and correct STATE.md if needed.

## What is missing for status approved

- Roee's answers to questions 1 and 2.
- The service pages, the reviews page and the FAQ page do not exist yet. Their descriptions were written from the homepage texts and the mockup and must be re-checked against the real page content (tasks 5 and 8) before publishing.
- Search volumes were not measured in any tool. Re-check the title wording after four weeks of Search Console data.
- An Open Graph image is not part of this task. Share text without an image previews poorly.
