# M1 milestone QA (QA.md section 2)

Where: local production build (`next build && next start`), branch ms/1-trust.
The Vercel preview is behind Vercel login (H17), so the QA.md rule "run on the
preview URL" could not be met; the default recorded in H17 applies.

## Performance and SEO (Lighthouse 12, mobile profile, 2026-12-20)

| Page | Performance | Accessibility | Best practices | SEO | Notes |
| --- | --- | --- | --- | --- | --- |
| /he | 86 | 100 | 100 | 92 | LCP 4.2 s (hero photo, already `priority`), CLS 0, TBT 50 ms |
| /en/reviews | 94 | 100 | 100 | 92 | LCP 3.1 s, CLS 0, TBT 0 ms |

Targets 85 / 95 / 95 / 95. The SEO 92 is one audit only: "invalid canonical",
because the test ran on localhost while the canonical points to
https://www.merozinitalia.com. That is correct on production; rerun there after
the merge. Raw reports: `lighthouse-he-mobile.json`, `lighthouse-en-reviews-mobile.json`.

## Function: acceptance lines (ROADMAP M1)

| Acceptance line | Evidence | Result |
| --- | --- | --- |
| Homepage to the approved mockup, no JS needed | GD approval; `e2e/fulltext.spec.ts`, smoke | pass |
| Roy's photo | H9 not received; slot is a marked placeholder | **open (blocks merge)** |
| Call-back form | `e2e/callback.spec.ts`, agent walkthrough; table migration not applied (H1) | built; **needs migration at merge** |
| Reviews page, content defects | `e2e/fulltext.spec.ts`, ROADMAP evidence | pass |
| Footer and legal page template | `e2e/legal.spec.ts` | pass |
| Privacy, terms, accessibility texts | drafts + `legal-review.md`; professional approval H8 | **open (blocks merge)** |
| Login, register, errors, autofill | `e2e/auth*.spec.ts` | pass |
| Forgot / reset password | `e2e/password.spec.ts`, `e2e/confirm.spec.ts` (dry run); real email after merge + H21 | pass locally; real run open |
| Google first sign-in consent | `e2e/consent.spec.ts`; real Google run open | pass locally |
| 404 and error pages | `e2e/errors.spec.ts`; 404 text needs JS (known gap) | pass with gap |
| Client area shell | `e2e/dashboard.spec.ts` via local test view | pass |
| robots, crawlers upstream, full text, JSON-LD, canonical text, agent form checks | `e2e/robots|fulltext|jsonld|agent-forms.spec.ts`; crawler UA fetch of production | pass |
| Accessibility, metadata, icons, sitemap | `e2e/a11y|keyboard|metadata.spec.ts` | pass |

Flows walked end to end in both locales at 390 px: by the e2e suite (402 tests
green, 20 skipped by design: mobile duplicates of the keyboard pass, local-only
views on remote runs, and the LIVE_AUTH test). Not walked: anything needing a
real inbox or a real Google account (G1 check list).

## Accessibility
- axe WCAG 2.2 A/AA on every page, he+en: 0 serious/critical (`e2e/a11y.spec.ts`).
- Keyboard pass with visible focus on the main pages (`e2e/keyboard.spec.ts`).
- Contrast: covered by axe `color-contrast` on the colours actually rendered.
- Not done: a manual screen-reader pass; 200% zoom check.

## Machines as an audience
- Full text in plain HTML, he+en, all public pages: pass (`e2e/fulltext.spec.ts`).
- 15 crawler user agents get 200 and the full page on production: pass (ROADMAP evidence).
- robots.txt and sitemap.xml valid and pointing at each other: pass (local).
- JSON-LD: validator.schema.org 0 errors 0 warnings; values equal visible text: pass.
- Agent walkthrough (fresh agent, built-in browser, goal "leave my details so Roy
  calls me back"): finished first try, result page /he/callback/thanks. Fixed after
  it: the spam-trap field was visible in page text, now fully hidden (851a8e0).
  Noted, not changed: the hero buttons lead to registration (mockup), the form is
  at the bottom under "רוצים שרועי יחזור אליכם?".
- No hover, drag, timed animation or CAPTCHA in any flow: pass.

## Security
- No secret in the repo or history; only the anon key is public (independent review).
- Protected pages and server actions check the user on the server: pass (review).
- Open redirect found and fixed (b4ebbf9); clickjacking headers added.
- RLS tested for real, Supabase security advisor: **not done** (no database access, H1).

## Independent review
`independent-review.md`: 3 blockers (all human inputs: photo, legal approval,
open refund clause), 5 major (redirect, false-pass test, Google consent fixed;
migration order and draft texts are gate items), 8 minor (fixed: e-mail link,
rate-limit bypass in SQL, framing, BRIEF number, dead CSS; known gap: 404 without
JS; open: cancellation link (M3 task), terms fee amount for the professional).

## Honesty check
- Placeholders: Roy's photo; all three legal texts; content/seo, fact sheet and
  consent-screen texts are draft or agent-written.
- Not on the preview URL (H17). Lighthouse SEO canonical audit only valid on production.
- Skipped: RLS/advisor (H1), real-email and real-Google runs, screen reader, zoom.
