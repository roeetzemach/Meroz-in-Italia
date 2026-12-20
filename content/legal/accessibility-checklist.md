status: draft
date: 2026-12-17
language: en
open questions: 3 - who runs the test and when, whether an outside licensed expert is hired, whether any accessibility plugin is installed (default: none). Roy's open items are listed at the end of accessibility.he.md.

# Accessibility checklist - what must be true before the statement is true

Written for Claude Code. Treat it as M1 acceptance criteria (BRIEF, "Parallel text tasks").
It belongs to `accessibility.he.md` and `accessibility.en.md` in this folder.

Draft - not yet approved by a qualified professional. The legal reading below is an
analysis, not legal advice. Sources, weaknesses and risks:
https://claude.ai/artifact/SoTZiAkAfe7JkKjFU1NLJJ

## The rule

A sentence in the statement may be published only when its row here has passed and
the evidence is saved. If a row fails, do one of two things: fix the site, or delete
the sentence and describe the gap under "Known limitations". Never soften a sentence
so that a failing check appears to pass. The statement says "tested against", not
"complies with": keep it that way unless every row passes and a professional agrees.

## Legal basis in short

- Standard: Israeli Standard 5568 Part 1, level AA (regulation 35א(א) of the Service
  Accessibility Regulations, 2013). The May 2021 edition adopts WCAG 2.0 with national
  changes: 2.4.10 (section headings) is raised to AA, 3.1.2 (language of parts) is
  declared not applicable, 1.2.4 and 1.2.5 are lowered to AAA.
- Roy is an עוסק פטור. Regulation 35ו(ז) exempts an עוסק פטור from the web accessibility
  adjustments. The exemption depends on his tax status and ends if it changes, so the
  site is built to level AA regardless.
- The statement must sit in a prominent place and include: the adjustments made, and
  the details for reporting a gap or asking for an adjustment (regulation 35ה). No
  "accessibility coordinator" is required below 25 employees (section 19מב of the law),
  so the statement names an "accessibility contact".
- A reported gap must be fixed within a reasonable time, 60 days at most
  (regulation 35א(ד)).

## Part A - one row per sentence in "What is in place"

The last column is what was seen in the repo and on the live site on 2026-12-17,
before the redesign. Re-verify, do not rely on it.

| ID | Sentence | What must be true on the site | How to verify | Seen on 2026-12-17 |
|---|---|---|---|---|
| A1 | Keyboard | Every link, button, field, menu, language switch, accordion, "read more" control and form can be reached and operated with Tab, Shift+Tab, Enter, Space and Esc. Focus order follows the visual order in RTL and LTR. No keyboard trap. (WCAG 2.1.1, 2.1.2, 2.4.3) | Playwright keyboard walk plus a manual pass through every flow, he and en, 390px and 1280px | Services toggle is a real button with `aria-expanded`. Other components not verified. |
| A2 | Visible focus | Every focusable element shows a `:focus-visible` outline of at least 2px with at least 3:1 contrast against what is around it, on cream, white, green and burgundy backgrounds. No `outline: none` without a replacement. (2.4.7) | Screenshot of each component type in focus | `.auth-input` sets `outline: none` and replaces it with a 10% opacity shadow. No global focus style found. |
| A3 | Skip link | First focusable element on every page, visible on focus, moves focus to `<main>`. Text in the page language. (2.4.1) | Keyboard test on every page template | None found. |
| A4 | Text alternatives | Informative images have alt text in the page language, from the locale files. Decorative images have `alt=""` or `aria-hidden`. Icon-only links and buttons have a name that says what they do, in the page language. Emoji used as icons are hidden or labelled. Star ratings have a text equivalent. (1.1.1, 4.1.2) | axe plus a manual read of the accessibility tree per page | Logo alt is English on the Hebrew page. The WhatsApp float is labelled "WhatsApp" in both locales. Stars are bare characters. |
| A5 | Contrast | Text at least 4.5:1. Large text (24px, or 18.66px bold, and up) at least 3:1. Never lower contrast with `opacity` on text. Input borders and focus outlines at 3:1 (WCAG 2.1 item 1.4.11, beyond the standard, still required here). (1.4.3) | axe plus a table of measured ratios for every text and background pair in use | See the contrast table below. `globals.css` puts brown text at opacity 0.5 to 0.7 and cream text at opacity 0.4 on the auth screens: those fail. |
| A6 | Headings | Exactly one h1 per page. No skipped levels. Every section label that works as a heading is a heading element (the Israeli standard raises 2.4.10 to AA). Landmarks: one header, nav, main, footer. (1.3.1, 2.4.6, 2.4.10) | Heading outline per page, both locales | Live homepage: the small section labels above the h2 headings are plain text. |
| A7 | Language and direction | `<html lang dir>` matches the locale. Blocks in the other language (Hebrew reviews on the English page) carry their own `lang` and `dir`. Email and phone fields are `dir="ltr"`. (3.1.1) | Read the rendered HTML of both locales | `layout.tsx` sets `lang` and `dir` per locale. Review cards set `dir` but no `lang`. |
| A8 | Forms | Every input has a programmatic label, not only a placeholder. Required fields are marked in text. Errors appear as text next to the field, are tied to it with `aria-describedby` and `aria-invalid`, and are announced (`role="alert"` or a live region). Error text says what happened and what to do. `autocomplete` is set on name, email and phone. (1.3.1, 3.3.1, 3.3.2, 3.3.3, 4.1.2) | Submit each form empty and with wrong input, with a screen reader running | Login form has labels and `role="alert"`. Register form could not be read in that session. The call-back form does not exist yet. |
| A9 | Text resize | At 200% browser zoom nothing is cut off, overlaps or disappears, and every function still works. The viewport meta does not block zoom. Also check 320px width with no horizontal scroll (WCAG 2.1 item 1.4.10). (1.4.4) | Screenshots at 200% for every page | `html` and `body` use `overflow-x: hidden`, which hides overflow instead of fixing it. |
| A10 | Reduced motion, no hidden text | With `prefers-reduced-motion: reduce` there are no transitions, entrance animations, marquee or smooth scroll. With JavaScript off, and with it on, no text is left at `opacity: 0` (same as QA.md 1.7). (2.2.2, 2.3.1) | Playwright with reduced motion emulated, and with JavaScript disabled | No `prefers-reduced-motion` rule in `globals.css`. `.fade-up` starts at `opacity: 0` and waits for FadeObserver. Hero keyframes start at `opacity: 0`. `scroll-behavior: smooth` is unconditional. STATE reports the h1 stuck at `opacity: 0`. |
| A11 | Flashing and moving content | Nothing flashes more than three times a second. Anything that moves by itself for more than five seconds has a visible pause control that works by keyboard, or does not move by itself. A duplicated carousel set is hidden from assistive technology and not focusable. (2.2.2, 2.3.1) | Manual check of each moving component | Testimonials is an endless marquee with the cards rendered twice and no pause control. `.scroll-hint` bounces forever. |
| A12 | No plugin | No third-party accessibility overlay script is loaded. If one is ever added, delete the sentence and describe the plugin instead. | Search the built HTML for third-party scripts | None in the repo. |

### Contrast of the brand colours (computed with the WCAG formula, 2026-12-17)

| Text on background | Ratio | Normal text |
|---|---|---|
| Green #1D3D2A on cream #F5EFE0 | 10.44 | pass |
| Burgundy #7A2D35 on cream | 8.12 | pass |
| Brown #4A3728 on cream | 9.80 | pass |
| Cream on green | 10.44 | pass |
| Cream on burgundy | 8.12 | pass |
| White #FFFFFF on green | 11.98 | pass |
| White on burgundy | 9.32 | pass |
| Burgundy on green | 1.29 | fail - never use, not even for large text or icons |
| Brown on cream at opacity 0.75 | 4.88 | pass, barely |
| Brown on cream at opacity 0.70 | 4.29 | fail |
| Brown on cream at opacity 0.60 | 3.31 | fail (large text only) |
| Brown on cream at opacity 0.50 | 2.61 | fail |
| Cream on green at opacity 0.84 | 7.90 | pass |
| Cream on green at opacity 0.40 | 3.01 | fail (large text only) |

Use solid colours for text. Do not dim text with opacity.

## Part B - behind the sentence "tested against Israeli Standard 5568, level AA"

- B1. Automated scan: axe-core on every public page, he and en, 390px and 1280px, tags
  `wcag2a` and `wcag2aa`, zero violations of any impact. This is stricter than QA.md,
  which allows minor and moderate ones. A violation that stays becomes a Known
  limitation. The tool name and version fill `[tool name]` / `[שם הכלי]`.
- B2. Screen reader: VoiceOver with Safari on an iPhone, since visitors arrive on phones,
  and one desktop pair. Complete these flows: read the homepage, send the call-back
  form, register and sign in, and from M3 pay and book. The pair used fills
  `[screen reader and browser]` / `[שם קורא המסך והדפדפן]`. If no real screen reader pass
  was done, delete that part of the sentence. Reading the accessibility tree with a
  script is not a screen reader test.
- B3. The list of pages actually tested fills `[list of pages]` / `[רשימת העמודים]`. A page
  that was not tested is not listed.
- B4. `[who tested]` / `[מי בדק]` names who ran the test. Keep the sentence "it was not
  carried out by a licensed service accessibility expert" unless one did.
- B5. Page titles and link text: each page has a unique, descriptive `<title>` per locale.
  Link and button text makes sense out of context. "Read more" controls name the review
  they open and expose `aria-expanded`. (2.4.2, 2.4.4)
- B6. Colour is never the only signal: required fields, errors, progress steps, links
  inside text (`a { text-decoration: none }` is global today). (1.4.1)
- B7. Valid markup: no duplicate ids. Custom controls expose name, role and state.
  (4.1.1, 4.1.2)
- B8. No change of context on focus or on input. The language switch acts only when
  activated. (3.2.1, 3.2.2)
- B9. Time limits: record every place a session, a magic link or a checkout can expire,
  and what the visitor is told. (2.2.1)
- B10. Third parties: run the keyboard, axe and screen reader checks on the Grow payment
  page in test mode and on the Cal.com booking page. Any iframe has a title. The results
  fill `[Test results for the payment page and the booking page]`. A failure there is a
  Known limitation, together with the alternative Roy confirms.
- B11. No audio or video is on the site. If any is added, the statement needs captions
  and a new line.
- B12. No PDF or other document is offered for download. When the trip plan document (M5)
  is delivered through the site, the document rules of the standard apply and the
  statement needs a new line.

## Part C - the statement page and the publishing gate

- C1. The statement is linked from the footer of every page, in both locales, with the
  link text "הצהרת נגישות" and "Accessibility statement". Regulation 35ה asks for a
  prominent place.
- C2. The statement page itself passes every check above.
- C3. No square bracket is left in either language file, and both files are
  `status: approved`. Legal texts go to production only when approved (CLAUDE.md).
- C4. Known limitations is filled in: either the list of gaps, or one sentence saying the
  last test found no open issues, and only if the evidence shows that.
- C5. Each Known limitation states what does not work, on which page, who is affected,
  the way around it, and a fix date only if one is really planned.
- C6. "Last updated" equals the date of the test evidence. Re-test and update at every
  gate that changes a public page.
- C7. Evidence is saved under `docs/agent/evidence/<milestone>/a11y/`.
- C8. The contact channels in the statement are monitored, and a reported gap is fixed
  within 60 days at most.
- C9. The "Legal status" section is published only if the professional who approves the
  text says so. Otherwise delete the whole section.

## How the placeholders get filled

| Placeholder | Filled by | From |
|---|---|---|
| update date, test date | Claude Code | date of the test evidence |
| list of pages, tool name, screen reader and browser, who tested | Claude Code | the test run (B1 to B4) |
| test results for the payment page and the booking page | Claude Code | B10 |
| Known limitations | Claude Code, reviewed by Roee | failed rows that were not fixed |
| accessibility contact, email, WhatsApp, phone, response time | Roy | open questions 1 to 3 in accessibility.he.md |
| alternative way to pay and to book | Roy | open question 4 |
| Zoom or Google Meet | Roy | STATE, H7 |
| plugin sentence | Roee | open question 8, default: no plugin |
| Legal status section | the approving professional | open question 9 |
