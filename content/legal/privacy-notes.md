status: draft
date: 2026-12-17
language: en (form strings in he and en)
open questions: yes - see section "Open questions" below

> Draft - not yet approved by a qualified professional. Claude is not a lawyer and this review is not a sign-off.
> Internal file. Nothing here is published on the site, except the form strings in section 3 once approved.
> The full Hebrew version of this material, for Roee, Roy and the legal professional, is the Claude Doc
> "Meroz - מדיניות פרטיות": https://claude.ai/artifact/SxQs5Rd4fcupLzZ7kryBKr

# Privacy policy - notes for the build

Companion to `privacy.he.md` and `privacy.en.md`. Written on 2026-12-17 from the task brief, the project
instructions, `docs/agent/BRIEF.md`, `docs/agent/STATE.md`, `package.json`, `src/styles/globals.css`, the live
site and the legal sources listed in section 7.

## 1. Legal findings in short

- Israeli Privacy Protection Law, Amendment 13, in force since 14 August 2025. Roy Meroz is the controller
  (בעל שליטה). The infrastructure vendors are holders (מחזיקים).
- No database registration, no notification to the Authority, no privacy protection officer: none of the
  thresholds in sections 8A and 17B1 is met.
- Section 11 notice is mandatory wherever personal data is requested. Five items: whether there is a legal
  duty to provide the data and what happens on refusal, the purpose, the controller's name and contact
  details, who receives the data and why, and the rights of access and correction. This is why every form
  needs the short notice in section 3, not only a link to the policy.
- Privacy Protection Authority opinion on consent, 25 February 2026: consent must be informed, vague wording
  is not enough, recipient types must be named, active opt-in is expected for uses not needed for the
  service (marketing, profiling), consent should be recorded and can be withdrawn.
- Data security regulations 2017: the database is probably a "database managed by an individual" if at most
  three people in total can use it, otherwise basic level. In both cases a database definition document is
  required. It is not part of this task.
- Transfer abroad regulations 2001: transfers out of Israel need a legal basis. The draft relies on the data
  subject's consent (regulation 2(1)) plus disclosure. Regulation 3 also requires a written undertaking from
  each recipient. Whether the vendors' standard DPAs satisfy it is a question for the professional.
- GDPR: Roy lives and works in Italy. Article 3(1) applies the GDPR to a controller established in the EU
  wherever the data subjects are. The draft was written to Israeli law only. Unresolved, see weaknesses.
- Marketing messages need prior consent (Communications Law, section 30A). The site sends service messages
  only. No marketing opt-in at launch.
- Accounting documents are kept 7 years (secondary source, not checked against the official text).

## 2. Data map

Retention values in square brackets are proposals awaiting Roy's decision.

| Data | Purpose | Vendor and location | Retention |
| --- | --- | --- | --- |
| Registration: name, email, phone, password, chosen service | Account, identification, contact | Supabase (database and auth). Project region unknown | While the account is active. No order: [24 months of inactivity] |
| Google sign-in: name, email, profile picture if any | Passwordless sign-in | Google, Supabase. Requested scopes not verified | Same as an account |
| Call-back form: name, phone, service of interest | Calling or messaging the lead back | Supabase, notification email via Resend (US) to a Google Workspace mailbox | No order: [12 months] |
| Payment: amount, date, service, status, transaction id. Card details stay with the payment provider | Collecting and recording payment | Grow (Israel). Its privacy policy was not checked | 7 years |
| Receipt: payer name, email, amount, service description | Issuing the receipt, tax duty | morning, Green Invoice Ltd. (Israel) | 7 years |
| Booking: name, email, time, notes | Scheduling and reminders | Cal.com (US), Roy's Google Calendar, Zoom | [12 months after the meeting]. Deletion in Cal.com not configured |
| Zoom call: audio and video, plus a recording file if recorded | Providing the service | Zoom (US). Unknown whether meetings are recorded | Nothing kept if not recorded |
| System emails: address, name, message content | Confirmations, sign-in links, reminders | Resend (US) for sending, Google Workspace for the info@ and roy@ mailboxes | Resend logs per Resend. Mailbox: [3 years] |
| WhatsApp: phone, name, content, files | Answering enquiries, support during the trip | Roy's phone and Meta. Account type and cloud backup unknown | [3 years after the service ends] |
| Pre-meeting questionnaire: travellers and children's ages, dates, interests, food, accommodation, budget range, optional health or accessibility limits | Preparing the meeting and the itinerary | Sent by hand until built into the site, tool unknown. Later Supabase | [3 years after the service ends] |
| Itinerary: one the client sends, the one Roy prepares, bookings | Providing the service | Email, WhatsApp, later Supabase Storage | [3 years after the service ends] |
| Details passed to travel suppliers: name, dates, party size, special requests | Booking hotels, wineries, restaurants, attractions | Suppliers in Italy. Actual fields unknown | Per the supplier |
| Technical: IP address, browser and device, server logs | Running and securing the site | Vercel (hosting), Supabase (auth logs), Cloudflare (DNS) | Per the vendors, not defined |
| Cookies: Supabase session cookie, locale cookie | Keeping the session and the language | The visitor's browser | Until sign-out or expiry |
| Testimonials on the site: name and text | Showing past clients' experience | Site code | While the client agrees. Consent not verified |

Vendor facts taken from the vendors' own pages (read as search-result excerpts): Resend stores customer data
in the US. Cal.com is hosted in the US. A Supabase project lives in one region chosen at creation. Vercel's
DPA states it applies to Pro and Enterprise plans, and the plan of this project is not verified.

## 3. Form strings

Keys are suggestions. Texts are draft until the policy is approved.

### Registration form

`privacy.register.notice` (he)
הפרטים משמשים לפתיחת חשבון, לתיאום פגישה ולמתן השירות. אין חובה חוקית למסור אותם, אבל בלעדיהם לא נוכל לפתוח לכם חשבון. המידע נשמר אצל רועי מרוז (Meroz in Italia) ואצל ספקי התשתית שלו, חלקם מחוץ לישראל. אפשר לעיין במידע, לתקן אותו או לבקש למחוק אותו: info@merozinitalia.com.

`privacy.register.notice` (en)
We use these details to open your account, schedule a meeting and provide the service. You are not legally required to provide them, but without them we cannot open an account. Your information is kept by Roy Meroz (Meroz in Italia) and his infrastructure providers, some of them outside Israel. You can ask to see, correct or delete it: info@merozinitalia.com.

`privacy.register.checkbox` (he)
קראתי את מדיניות הפרטיות ואני מסכים/ה לאיסוף המידע ולשימוש בו כמתואר בה, כולל שמירתו אצל ספקים מחוץ לישראל.

`privacy.register.checkbox` (en)
I have read the Privacy Policy and agree to my information being collected and used as it describes, including storage with providers outside Israel.

`privacy.register.checkboxError` (he)
כדי להירשם צריך לאשר את מדיניות הפרטיות.

`privacy.register.checkboxError` (en)
Please accept the Privacy Policy to sign up.

### Google sign-in

`privacy.google.notice` (he)
בהמשך עם Google נקבל מ-Google את השם, את כתובת האימייל ואת תמונת הפרופיל שלכם.

`privacy.google.notice` (en)
If you continue with Google, we receive your name, email address and profile picture from Google.

### Call-back form

`privacy.callback.notice` (he)
נשתמש בשם ובטלפון רק כדי לחזור אליכם בעניין השירות שבחרתם. אין חובה למסור אותם, אבל בלעדיהם לא נוכל לחזור אליכם. הפרטים נשמרים אצל רועי מרוז (Meroz in Italia) ואצל ספקי התשתית שלו, חלקם מחוץ לישראל. לעיון, לתיקון או למחיקה: info@merozinitalia.com. בלחיצה על "חזרו אליי" אתם מאשרים את מדיניות הפרטיות.

`privacy.callback.notice` (en)
We will use your name and phone number only to get back to you about the service you chose. You do not have to provide them, but without them we cannot call you back. Your details are kept by Roy Meroz (Meroz in Italia) and his infrastructure providers, some of them outside Israel. To see, correct or delete them: info@merozinitalia.com. By tapping "Call me back" you accept the Privacy Policy.

### Implementation requirements

- The registration checkbox is unchecked by default and required. The form does not submit without it.
- The words "מדיניות הפרטיות" / "Privacy Policy" in every string link to the policy page.
- Store, per account and per call-back request, the time of consent and the policy version shown
  (for example `privacy_consent_at`, `privacy_policy_version`).
- Google sign-in skips the form, so a first-time Google user must see a one-time confirmation screen with
  the same notice and checkbox before the account is created.
- No marketing opt-in checkbox at launch.
- Acceptance of the terms of service is separate. Its wording belongs to task 2.
- The health and accessibility question in the questionnaire needs its own notice. It belongs to task 7.
- The label of the call-back button in the English notice must match the real button label.

## 4. Cookie banner recommendation

No cookie banner is needed at launch, provided the site sets only essential cookies and loads no measurement
or advertising tools. A cookies section in the policy and a footer link to the policy are enough.

Reasons:
1. Israeli law has no explicit cookie-banner rule. The Authority's consent opinion does not address cookies
   directly. Active consent is expected for uses not needed for the service, such as profiling for ads.
2. The code today has no analytics or pixel: `package.json` has no analytics package, and cookies appear only
   in the Supabase auth code and in `middleware.ts` (checked 2026-12-17).
3. The practical exposure is third-party trackers. The class actions reported in 2026 concern pixels that
   sent visitor data to social networks.

Conditions the recommendation depends on:
- Self-host the fonts. `src/styles/globals.css` line 1 imports them from `fonts.googleapis.com`, which sends
  every visitor's IP address to Google.
- Load the Cal.com embed only on the scheduling page.
- No Vercel Analytics, Google Analytics, Meta Pixel or TikTok Pixel at launch.
- If traffic measurement is wanted: a cookieless tool that shares nothing for advertising, and the policy is
  updated before it is switched on.
- If an advertising pixel is ever wanted: an active opt-in banner that blocks the tool until consent, with a
  way to refuse and to change the choice later.

If the professional decides the GDPR applies, EU cookie rules apply too. They were not checked in this task.

## 5. Open questions

The policy cannot be published before Roy answers question 1 and a professional decides the GDPR question.

For Roy Meroz (to be folded into the task 4 decisions sheet):
1. Registered business name, dealer number and postal address.
2. Who besides Roy sees client details, and in what role. The testimonials mention Adi and Liad.
3. Are Zoom meetings recorded.
4. Which WhatsApp account is used with clients (regular or Business), on which devices, with cloud backup or not.
5. How the pre-meeting questionnaire is sent today: form, file or message.
6. Where client files are kept: computer, Google Drive or elsewhere.
7. Which details are passed to suppliers when booking, and whether any supplier is outside Italy.
8. Approval of the proposed retention periods: 24 months, 12 months, 3 years.
9. Confirmation of the commitment not to sell data or pass it to advertisers.
10. Any plan to send marketing offers or updates to clients.
11. Did the clients whose testimonials are on the site agree to publication under their names.
12. Is the business registered or reporting in Italy as well.

For Roee Tzemach:
1. Supabase project region.
2. Vercel plan: Hobby or Pro.
3. Who holds admin access to Supabase, Vercel, Google Workspace and Cloudflare.
4. Will any traffic measurement tool run at launch.
5. The professional who will approve the text, preferably one who also knows the GDPR.

For Claude Code to verify during the build:
1. The scopes requested from Google at sign-in and what is stored from them.
2. The actual list of cookies the site sets, with names and lifetimes.
3. That passwords are stored by Supabase only in hashed form.
4. Whether site traffic is proxied through Cloudflare or only DNS is managed there.
5. Where a call-back request is stored and who is notified.

For the legal professional to decide:
1. Does the GDPR apply, and if so what must be added to the policy.
2. The basis for transfers abroad: consent under regulation 2(1) or a contract under regulation 2(4), and
   whether the vendors' DPAs satisfy regulation 3.
3. The security level of the database and the documents it requires.
4. Is consent by pressing the button enough on the call-back form.
5. Is separate consent needed for health and accessibility data in the questionnaire.
6. The statutory time limits for answering access and correction requests.
7. Governing law of the policy.

## 6. Weaknesses and risks

The draft is not fit to publish as it stands. The first three are substantive.

1. The governing law may be wrong. The draft follows Israeli law. Roy lives and works in Italy, and the GDPR
   applies to a controller established in the EU. If it applies, the draft lacks a legal basis per purpose,
   the transfer mechanisms for the US, the right to complain to the Italian authority, and duties that sit
   outside the policy page.
2. The controller's identity is missing. Section 11 requires a name and contact details. Registered name,
   dealer number and address are unknown.
3. The basis for transfers abroad is weak. The draft relies on consent given at registration. The Authority
   treats consent that the service is conditioned on with suspicion. Regulation 3 also requires a written
   undertaking from each recipient not to pass the data on, while the vendors use sub-processors. Nobody has
   checked the vendors' DPAs against this.
4. The Vercel DPA may not apply. It names Pro and Enterprise plans. The plan is not verified.
5. The Supabase region is unknown. The key sentence in section 5 of the policy depends on it. A European
   region would ease the transfer basis.
6. WhatsApp is outside any control. Client correspondence sits on a personal phone and with Meta: no DPA, no
   deletion policy, backup unknown. The policy discloses it and does not fix it.
7. Sensitive data without special handling. The questionnaire may hold health data and children's data.
   Health data is specially sensitive data and may raise the required security level.
8. Retention periods are proposals. Nobody decided them, and the site has no mechanism that deletes by them.
9. Deletion on request is not operational. Data is spread across Supabase, Cal.com, Resend, the mailbox,
   WhatsApp and morning. No procedure guarantees deletion everywhere within 30 days.
10. No database definition document exists, and the list of authorised persons is unknown.
11. The security statements are unverified. STATE.md lists the database access rules as claimed, never
    verified. Section 8 of the policy is modest but still assumes access is restricted.
12. The cookies section depends on the build. It is true only if the new site loads no measurement tool and
    self-hosts its fonts. Embedded third-party services set cookies the site does not control.
13. Google sign-in has no active consent unless the confirmation screen is built.
14. Testimonials publish client names. Their consent is not verified.
15. Partial sources. The consent opinion was read through two law-firm summaries because the Authority's page
    did not load. The regulation 2(4) opinion file comes from the public-comments folder and may differ from
    the final text. The transfer regulations, the tax retention period and the vendor facts were read as
    search-result excerpts. Statutory response times for access requests were not checked.
16. The policy covers launch only. The admin area, the client portal with files and the January automations
    will change what is collected.

## 7. Sources

All checked on 2026-12-17.

Opened and read:
- Privacy Protection Law (Amendment 13), 2024, Sefer HaChukim 3287 (first 100,000 of about 127,000 characters): https://www.gov.il/BlobFolder/legalinfo/standards_law/he/laws_standards-law_law3287.pdf
- Privacy Protection Authority, duties of a database controller: https://www.gov.il/BlobFolder/generalpage/manager_duties/he/InfoDuties_new.pdf
- Privacy Protection Authority, opinion on regulation 2(4) (file in the public-comments folder): https://www.gov.il/BlobFolder/publicsharing/regulation_2_4/he/regulation%202%284%29.pdf
- Shibolet, final opinion on regulation 2(4), 13 April 2026: https://www.shibolet.com/%D7%92%D7%99%D7%9C%D7%95%D7%99-%D7%93%D7%A2%D7%AA-%D7%A1%D7%95%D7%A4%D7%99-%D7%91%D7%A0%D7%95%D7%A9%D7%90-%D7%94%D7%A2%D7%91%D7%A8%D7%AA-%D7%9E%D7%99%D7%93%D7%A2-%D7%90%D7%99%D7%A9%D7%99-%D7%9E%D7%97/
- Gornitzky, client update on the consent opinion, 8 March 2026: https://www.gornitzky.co.il/wp-content/uploads/pdf/post/30642_---------.pdf
- APM, the consent opinion: https://www.apm.law/he/opinion-consent-privacy-protection-law/
- Data Security Regulations 2017, full text (taken from Wikisource per the page): https://dpoisrael.com/law/security-regulations/
- GDPR Article 3: https://www.legislation.gov.uk/eur/2016/679/article/3/adopted/data.htm
- Kol Zchut, advertising messages without consent: https://www.kolzchut.org.il/he/%D7%A4%D7%99%D7%A6%D7%95%D7%99_%D7%91%D7%92%D7%99%D7%9F_%D7%9E%D7%A9%D7%9C%D7%95%D7%97_%D7%93%D7%91%D7%A8%D7%99_%D7%A4%D7%A8%D7%A1%D7%95%D7%9E%D7%AA_%D7%9C%D7%9C%D7%90_%D7%94%D7%A1%D7%9B%D7%9E%D7%94_%D7%A9%D7%9C_%D7%94%D7%A0%D7%9E%D7%A2%D7%9F_(%D7%97%D7%95%D7%A7_%D7%94%D7%A1%D7%A4%D7%90%D7%9D)
- Slate, class actions over pixels and cookies, 11 September 2026: https://www.slate.co.il/news/2026-09-11-cookie-consent-class-actions
- The live site: https://merozinitalia.com
- Repo files: docs/agent/BRIEF.md, docs/agent/STATE.md, CLAUDE.md, package.json, src/styles/globals.css

Read only as search-result excerpts:
- Transfer of data abroad regulations 2001 (the page itself did not load): https://he.wikisource.org/wiki/%D7%AA%D7%A7%D7%A0%D7%95%D7%AA_%D7%94%D7%92%D7%A0%D7%AA_%D7%94%D7%A4%D7%A8%D7%98%D7%99%D7%95%D7%AA_(%D7%94%D7%A2%D7%91%D7%A8%D7%AA_%D7%9E%D7%99%D7%93%D7%A2_%D7%90%D7%9C_%D7%9E%D7%90%D7%92%D7%A8%D7%99_%D7%9E%D7%99%D7%93%D7%A2_%D7%A9%D7%9E%D7%97%D7%95%D7%A5_%D7%9C%D7%92%D7%91%D7%95%D7%9C%D7%95%D7%AA_%D7%94%D7%9E%D7%93%D7%99%D7%A0%D7%94)
- Chamber of Commerce, Amendment 13 commencement date: https://www.chamber.org.il/serviceslobby/legal/74023/164240/
- Kol Zchut, keeping account books for 7 years: https://www.kolzchut.org.il/he/ניהול_ספרי_החשבונות_של_העסק
- Supabase GDPR guide and DPA: https://supabase.com/docs/guides/security/gdpr , https://supabase.com/legal/dpa
- Vercel DPA: https://vercel.com/legal/dpa
- Resend GDPR page: https://resend.com/security/gdpr
- Cal.com GDPR page and DPA: https://cal.com/gdpr , https://cal.com/dpa
- morning privacy policy and outsourcing annex: https://www.greeninvoice.co.il/privacy , https://www.greeninvoice.co.il/dpa

Not opened:
- The Authority's page for the consent opinion did not load: https://www.gov.il/he/pages/consent-2026
- The privacy policies of Grow, Zoom, Google Workspace and WhatsApp were not checked.
