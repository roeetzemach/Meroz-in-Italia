# ROADMAP - milestones, tasks, gates

Tick a task only with evidence written next to it. Order is binding.
Requests outside the current milestone go to "Later" at the bottom.

## Target

Launch by 31 December 2026. "Launch" means a stranger arriving from a Facebook
group on a phone can: understand the offer, trust the business (legal pages,
working account flows), pay for a service, book a meeting, and Roy is notified.
That is G0 + M1 + M3. The admin area, client portal and automation come after
launch. Until then Roy handles clients from email notifications, the payment
provider's dashboard, Cal.com and the Supabase table view.

Target dates (code side): G0 by 18 Dec. M1 preview by 23 Dec. M3 preview by 29 Dec.
Launch 31 Dec. The redesign added to M1 on 17 Dec makes this tight: if one of the
two has to slip, M3 slips, not the quality of M1. The dates hold only if the Human queue in STATE is answered on
time. If a human input is late, say so in the report with the new date. Do not
lower the quality bar to keep the date.

---

## G0 - Baseline (branch `ms/0-baseline`, report and continue, no approval needed)

Purpose: replace nine months of unverified claims with facts, and install the
tooling every later milestone depends on. No visible feature work.

- [x] Clean install and `npm run build` pass. Record Node, Next, React versions.
      Evidence 2026-12-20: `npm ci` + `npm run build` green. Node 24.14.0, npm 11.9.0,
      Next 16.1.6, React 19.2.3, next-intl 4.8.3.
- [x] Pin `next-intl` to exactly `4.8.3` in `package.json`. Evidence: commit 1cf57e7.
- [x] Add scripts: `typecheck`, `lint`, `i18n:check` (he/en key parity and no
      empty values), `test:e2e` (Playwright), and `qa` that runs all of them plus
      the build. Evidence: commit 1cf57e7, `npm run qa` green 2026-12-20. Lint had one
      error in the register page, silenced with a reasoned comment (page is rebuilt in M1).
- [x] Playwright smoke suite, in `he` and `en`, at 390px and 1280px: homepage
      renders with no console errors, language toggle works, each CTA goes where
      it should, login and register pages render, `/dashboard` redirects to login
      when logged out. Evidence: `e2e/smoke.spec.ts`, 34 tests green on localhost and
      on production (`BASE_URL=https://merozinitalia.com npm run test:e2e`). The login test
      is marked expected-fail: its forgot-password link is a 404 (M1 task).
- [x] Live-site audit of https://merozinitalia.com in both locales. Confirm or
      dismiss every item under "Observed, unverified" in STATE. Screenshots in
      `docs/agent/evidence/`. Evidence: `docs/agent/evidence/g0/` (screenshots,
      `live-audit.json`, `scripts/audit-live.mjs`). Results written into STATE.
- [x] Production auth check: register a test user, confirm email, log in, log
      out, Google button reaches Google. If it fails, check whether the Supabase
      project is paused.
      FAILED 2026-12-20 morning: the Supabase host returned NXDOMAIN (H16).
      Later on 2026-12-20 the host resolves again (project restored): `/auth/v1/health`
      200, providers on: email, google; signup open; email confirmation required.
      A wrong password on production now gets Supabase's 400, and the Google button
      lands on accounts.google.com (`evidence/g0/live-google-button.png`).
      2026-12-20 evening, with Roee: account r.tzemach@albyan.de created by the sign-in
      link, email confirmed, and a sign-in link opened directly in the same browser
      lands on the client area ("Welcome, r.tzemach@albyan.de",
      `evidence/g0/prod-magic-link-dashboard.png`). Needed H20 (www in the Supabase
      allow-list). A forwarded link opened later fails (PKCE window/browser), fixed for
      G1 by `/auth/confirm` + H21. Log out (Roee, 2026-12-20): "Sign out" lands on
      https://www.merozinitalia.com/en, signed out. All steps passed.
- [x] Database baseline (needs H1): export the live schema to
      `supabase/migrations/0000_baseline.sql`. Then verify and record: table list,
      RLS on or off per table, every policy expression, `is_admin()`,
      `handle_new_user()`, whether `leads.service_type` exists, security advisor
      findings. Evidence 2026-12-21: `supabase/migrations/20260306000000_baseline.sql`
      (reconstructed from the catalog, no pg_dump), `evidence/m1/db-2026-12-21.md`.
      Found and fixed: any user could make themselves admin (20261221140000).
- [x] Claimed vs actual: go through "Old checklist" in STATE and mark each item
      verified or false, with evidence. Done 2026-12-24, results in STATE.
- [ ] Confirm a pushed branch produces a Vercel preview URL and that Supabase
      auth works on it (redirect URL allow-list may need the preview domain: H-item
      if so).
      Partly 2026-12-20: pushing `ms/0-baseline` produced a successful Vercel Preview
      deployment (GitHub deployment 8704480976). It sits behind Vercel Deployment
      Protection (302 to vercel.com/sso-api), so automated QA cannot reach it (H17).
      Auth on it cannot be tested until H16.
- [x] Secrets check: nothing secret in git history, only the anon key is exposed
      through `NEXT_PUBLIC_` variables. Evidence 2026-12-20: no `.env*` file ever committed,
      no JWT / service-role / API-key pattern in `git log --all -p`. Only
      `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` are used; the key's role is `anon`.
- [x] Write the G0 report (Hebrew, same format as a gate report, plus the full
      Human queue as one list). Merge `ms/0-baseline` only if it changes nothing a
      visitor can see. Otherwise carry it into `ms/1-trust`.
      Evidence: `docs/agent/reports/G0.md`, 2026-12-20. Not merged (merging is a production
      change that needs approval); carried into `ms/1-trust`.

## GD - Design direction (no branch, approval needed before M1 visual work)

- [x] Compare the current site with plannit.co.il, tripplanner.co.il and
      ish-haolam.co.il. Done in the setup session, 17 Dec 2026.
- [x] Mockup of the redesigned homepage, desktop and phone. Link in BRIEF.
- [x] Roee approved the homepage mockup, 17 Dec 2026 ("looks excellent").
- [x] Mockups of the other launch screens added to the same canvas: register,
      login, forgot password, checkout, scheduling, not found, client area,
      legal page template.
- [x] Roee looks at the other screens and approves or changes them (H12). Approved 2026-12-21.
- [x] Roee decides whether the call-back form is in scope for M1 (H13). In scope: he
      asked for changes to it and for its table on 2026-12-21.

G0 does not wait for GD. M1 tasks that are not visual (legal drafts, account
flows, SEO files) do not wait for GD either.

## M1 - Trust (branch `ms/1-trust`) - GATE G1

Purpose: a stranger can believe this is a real, legal, working business, and the
site looks current next to its competitors.

Redesign (after GD)
- [x] Rebuild the homepage to the approved mockup: tokens, typography, header,
      hero, why us, services, how it works, about, reviews, FAQ, contact, footer.
      Hebrew and English. No text hidden behind a reveal animation.
      Evidence 2026-12-20, commit c8a5397: `npm run qa` green (54 tests), incl.
      `e2e/home.spec.ts` (all text in server HTML, zero opacity-0 elements with JS off,
      no amounts, nav anchors, all reviews open). Screenshots `evidence/m1/home-*`.
      Differences from the mockup, on purpose: no star ratings (no source rating);
      service buttons go to registration with the service, not to #contact; contact
      band has no form yet (next task); footer has no legal links yet (pages do not
      exist; footer task); WhatsApp floating button kept (BRIEF); WhatsApp links use
      the Italian number as today (H18); copy follows `content/` rules (no "three
      years", no "travel agent", heading "מקומי שהפך לחבר").
- [x] Rebuild login, register and forgot-password to their artboards.
      Evidence 2026-12-20, commits f1e3f61 (forgot/reset) and 05320ec (login/register):
      `e2e/auth.spec.ts`, `e2e/password.spec.ts`, `e2e/confirm.spec.ts` green, incl. JS off.
      Screenshots `evidence/m1/login-*`, `register-*`, `forgot-*`. Differences on purpose:
      no step indicator and no "continue to payment" on register until M3 (payment does
      not exist yet); separate privacy checkbox instead of the combined terms+privacy box
      (privacy-notes, legal call for H8). Built before H12: flagged for G1.
- [x] Not-found and error pages to the not-found artboard.
      Evidence 2026-12-20, commit 57669af: `e2e/errors.spec.ts` green (he/en 404 with status
      404 for one- and multi-segment paths, error page without the error text).
      Screenshots `evidence/m1/404-he-390.png`, `error-en-390.png`.
- [x] Client area shell to its artboard, with real data only where it exists in
      M1 (name, service). The payment, meeting and files cards arrive in M3.
      Evidence 2026-12-20, commit e699848: `e2e/dashboard.spec.ts` green (sign-in
      required; first-name greeting, no email shown; service card; start state;
      sign out works with JS off). Screenshots `evidence/m1/dashboard-*`. Checked
      through a local-only test view (`/qa-dashboard`, 404 on Vercel), because the
      agent does not sign in to production; Roee checks the real one at G1.
- [x] Call-back form, if H13 says yes: saves a lead on the server, validates,
      rate-limits, shows a translated confirmation. Needs a migration (H1).
      Progress 2026-12-20, commit e77517d: form, server action, validation, honeypot,
      thank-you page and migration `20261220120000_callback_requests.sql` (insert-only
      RLS, consent time and policy version, rate-limit trigger) built; `e2e/callback.spec.ts`
      green (labels, errors, kept values, dry-run success, works with JS off).
      Table applied 2026-12-21; insert, rate limit and one real submission pass
      (`evidence/m1/db-2026-12-21.md`).
- [x] Roy's photo in the about section (H9). Evidence 3361a0f,
      `evidence/m1/about-photo-he-*.png`.

Pricing and copy
- [x] Remove every amount from the site, in both locale files and in any
      component. Each service card states how payment works (wording in BRIEF,
      Roy confirms: H5).
      Evidence: commit c8a5397 removed the old price keys; grep for currency signs
      and amounts in `src/messages` and `src/components` finds nothing; test
      "no price amount on the page" green in he and en. Wording still awaits H5.
- [x] Fix every confirmed content defect from the G0 audit: duplicated reviews,
      inconsistent spelling of Roy's name, broken hero sentence, "no forms" copy
      that contradicts the real flow, mistranslated headings.
      Evidence 2026-12-20 (re-checked on ms/1-trust after the GD homepage rebuild):
      server HTML has 4 review quotes on /he and /en and 8 on /he/reviews, no
      duplicates; "no forms"/"בלי טפסים", "three years", "travel agent" and price
      signs appear in no locale string; "why" label is "למה Meroz in Italia" (brand
      kept, no literal translation); hero sentence was a false alarm (G0 audit).
      Roy's name: site copy is רועי / Roy everywhere; two customer quotes say "רוי"
      and stay verbatim (decision logged in STATE).
- [x] Footer: dynamic year, links to privacy, terms and accessibility statement.
      Evidence: commit f5992bd, test "footer links to all three legal pages" (he, en);
      the call-back form's privacy link now opens the policy (test green).

Legal (drafts by the agent, approval by a professional - H8)
- [ ] Privacy policy, he and en. Covers what is collected at registration, Google
      sign-in, Supabase, Vercel, analytics if any, the Israeli privacy law
      requirements in force at the time of writing (check the current law, do not
      rely on memory).
- [ ] Terms of service, he and en. Names the business and its עוסק פטור status
      (needs H11), prices without VAT, קבלה per payment, cancellation and refund
      rules that comply with the Israeli consumer protection law for distance
      selling (check the current law), the advance-then-quote flow, and the refund
      policy for a rejected quote (needs H4).
- [ ] Accessibility statement page, he and en.
      Progress 2026-12-20: all three texts (drafts from the parallel chats) are live on
      the preview through the legal template. Still open: the agent's own strict review
      of each text (BRIEF), the professional's approval (H8), the facts only Roy has.
      Progress 2026-12-20: the agent's strict review of all three texts is done:
      `evidence/m1/legal-review.md` (blockers: Google sign-up without consent, GDPR
      applicability, EUR pricing s.17ד, continuing-service cancellation, "I have read"
      wording s.4(12) Standard Contracts Law, placeholders, wrong WhatsApp number, claims
      true only from M3). Goes to the professional with the texts (H8).
- [x] First-time Google sign-in shows the privacy notice and asks for consent once,
      storing time and policy version, before the client area (legal review P1).
      Added 2026-12-20 by the agent: without it privacy s.5 is untrue for Google users.
      Evidence e042e3b: `e2e/consent.spec.ts` green (he, en, JS off; signed-out visitors go to
      login; checkbox required; 'not now' signs out). Screenshots `evidence/m1/consent-*`.
      Not testable locally: the redirect after a real Google sign-in and the saved
      consent; on the G1 check list. Known gap: Google creates the account before the
      screen; a visitor who declines keeps an account without consent until deleted.

Account flows
- [ ] `/auth/forgot-password` and the reset flow, he and en, end to end.
      Progress 2026-12-20, commit f1e3f61: both pages built to the "איפוס סיסמה" artboard,
      server actions, no-JS, neutral confirmation, expired-link state; `e2e/password.spec.ts`
      green (dry run, no email sent). NOT ticked: the real email-to-new-password run needs a
      human: it is in the G1 report's check list (H22 closed).
- [x] Register page: the browser autofill bug (phone field receives the email).
      Evidence 05320ec: every field has its own `name`, `type` and `autocomplete`
      (name, email, tel, new-password); test "chosen service is shown and the fields
      autofill correctly" green in he and en.
- [x] Register and login errors: distinct, translated messages for rate limit,
      duplicate email, invalid input and network failure. No raw errors.
      Evidence 05320ec: `src/lib/auth-errors.ts`; `e2e/auth-errors.spec.ts` (every failure
      maps to its own key, present in both languages); `e2e/auth.spec.ts` (field
      messages, real wrong-password answer from Supabase shown translated).
- [x] Branded 404 and error pages in both locales.
      Evidence 2026-12-20, commit 57669af: `e2e/errors.spec.ts` green (he/en 404 with status
      404 for one- and multi-segment paths, error page without the error text).
      Screenshots `evidence/m1/404-he-390.png`, `error-en-390.png`.

Machines as an audience (rules in BRIEF)
- [x] `robots.txt` with an explicit allow policy for search and AI crawlers on
      public pages and disallow for private areas. Take every crawler name from
      its vendor's current documentation and list the source URLs in a comment.
      Evidence 2026-12-20, commit d74f284: `src/app/robots.ts` (sources in its header;
      Bing's page did not load, Bing falls under `*`); `e2e/robots.spec.ts` green. Live
      /robots.txt is still 404 until the G1 merge.
- [x] Confirm nothing upstream blocks those crawlers: Vercel firewall and bot
      settings, Cloudflare settings for the domain. Evidence: a request with
      each crawler's user agent returns 200 with the full page text.
      Evidence 2026-12-20: https://www.merozinitalia.com/he fetched with 15 crawler user
      agents (Googlebot, OAI-SearchBot, GPTBot, ChatGPT-User, ClaudeBot, Claude-SearchBot,
      Claude-User, PerplexityBot, Perplexity-User, bingbot, Applebot, CCBot, DuckDuckBot,
      meta-externalagent, facebookexternalhit): all 200 with the full Hebrew text, same
      byte size as a browser (bingbot differs only in framework metadata markup).
      Cloudflare is DNS only (nameservers on Cloudflare, responses served by Vercel, no
      cf-ray), so no Cloudflare bot rules apply. Limit: requests came from one IP, not
      the crawlers' own; recheck in Search Console / Bing Webmaster after launch.
- [x] Every public page delivers its complete text in the first HTML response,
      including FAQ answers and all review text. Evidence: a plain HTTP fetch
      with JavaScript off, compared with the rendered page.
      Evidence 2026-12-20, commit db478f4: `e2e/fulltext.spec.ts` green, he and en, for
      /, /reviews, /privacy, /terms, /accessibility, /callback/thanks: every visible
      text node of the rendered page (FAQ opened) is in the plain HTTP response, no
      text at opacity 0, all FAQ answers and all 8 reviews present.
- [x] JSON-LD on the homepage: business and founder, the three services, FAQ,
      generated from the same strings as the visible text. Validate it.
      Evidence 2026-12-20, commit bbed578: `src/lib/jsonld.ts`; `e2e/jsonld.spec.ts` green
      (every service, question and answer equals visible text; no rating, review or
      price); validator.schema.org on the he and en output: 0 errors, 0 warnings.
      Google Rich Results Test needs a public URL: run it on production after G1.
- [x] Canonical business description from `content/ai-search/` (task 13) used
      on the homepage, in the metadata and in the JSON-LD.
      Progress 2026-12-20, commit bbed578: the one-sentence version is visible in the footer
      (`data-canonical="business-description"`) and is the JSON-LD description. Still
      open: page metadata (with the metadata task). The fact sheet is `draft`: it needs
      `reviewed` before production (H23).
- [x] Call-back form and auth forms pass the agent checks in QA.md.
      Evidence 2026-12-20, commit ab35ebe: `e2e/agent-forms.spec.ts` green (he, en, JS off;
      labels, autocomplete, named buttons, POST, no CAPTCHA, result page URL). Fixed: the
      spam-trap label was untranslated "Website"; it now says to leave it empty. The
      fresh-agent walkthrough runs in milestone QA on the preview URL (needs H17).
      Done ff3a4bf: page descriptions come from content/seo (task 10), as the fact sheet
      itself directs ("keep those for the <meta> tags"); the two do not contradict.

Accessibility and SEO
- [x] Accessibility fixes: contrast, alt text, labels, keyboard path through every
      interactive element, visible focus, reduced-motion respected.
      Evidence 2026-12-20, commit ff3a4bf: `e2e/a11y.spec.ts` (axe, WCAG 2.2 A/AA, every page
      he+en incl. 404, auth, client area view: 0 serious/critical; fixed label-in-name on
      logo and language links, missing page titles); `e2e/keyboard.spec.ts` (Tab order from
      the skip link through every control, visible focus ring on each; reduced motion
      turns off transitions and smooth scroll). Manual screen-reader pass not done.
- [x] Per-locale metadata, Open Graph image, favicon and app icons, `sitemap.xml`,
      `robots.txt`, `hreflang` alternates, canonical URLs.
      Evidence 2026-12-20, commit ff3a4bf: `e2e/metadata.spec.ts` green (title, description,
      canonical, hreflang, og:*, icon per page and locale; sitemap lists /he, /en,
      /he/reviews, /en/reviews with alternates, nothing private; robots points to it).
      Texts from content/seo (draft: needs `reviewed` before production, H24). Legal
      pages stay out of the sitemap and noindex until approved (H8).

Handoff 2026-12-21 (Roee's planning chat, `~/Downloads/claude-code-handoff.md`)
- [x] Supabase access for the agent (H1): CLI login, then the G0 database baseline.
      Done 2026-12-21 (Roee logged in); see `evidence/m1/db-2026-12-21.md`.
- [x] Roy's photo in the About section (public/images/roy-meroz.jpg, next/image).
      Evidence 2026-12-21, 3361a0f: evidence/m1/about-photo-he-*.png; no EXIF/GPS.
- [x] Favicon set B (M monogram, cream on burgundy) and the web manifest; old
      logo-crop icons removed. Evidence 2026-12-21, 3361a0f: `e2e/metadata.spec.ts`
      (ico + svg + apple icon + manifest, no logo icon; manifest icons 200, theme
      #7A2D35). Tab check in dark/light browser themes on a preview: not done (H17).
- [x] Legal research in content/legal; terms and privacy drafts rewritten
      (cancellation per research s.5, GDPR + Italian Privacy Code, 18+, no
      "package"); open questions in terms-notes. Status "draft - for lawyer review".
      Evidence 2026-12-21, cf437e6: grep (no package/חבילה/EUR/יורו), parser reads
      all four (23 / 22 placeholders), `e2e/legal.spec.ts` green.
- [x] Separate unticked marketing checkbox at signup and on the Google consent
      screen; time stored. Evidence 3361a0f: `e2e/auth.spec.ts`, `e2e/consent.spec.ts`.
- [x] `profiles.privacy_accepted_at`; incomplete accounts (no privacy consent, or
      email not verified) listed and deleted automatically after 7 days.
      BUG found 2026-12-24: the live site (main) records no consent, so the job would
      delete every live signup after 7 days. Nobody affected so far. Fix written and
      tested, not applied: 20261224120000 (H29).
      Progress 2026-12-21: columns, consent sync trigger, list view and delete
      function applied and tested. Daily schedule applied 2026-12-21 after Roee
      approved the list; re-signup with a deleted email tested (rolled back).
- [x] Verify what an email signup writes (auth.users, profiles, leads) before the
      email is verified; fix if rows are missing. Evidence 2026-12-21: rows exist
      before verification (live data + simulated signup). No fix needed.
- [x] Call-back table with RLS as a migration (with preferred time to call),
      form wired. Applied 2026-12-21 on Roee's instruction (before the merge). Progress 2026-12-21: migration and form
      done (`e2e/callback.spec.ts`). Applied; 4 RLS tests and one real
      submission pass (`evidence/m1/db-2026-12-21.md`).
- [x] No tracking cookies, so no cookie banner (privacy policy says so).
      Evidence 2026-12-21: no analytics or ad script in src or package.json; fonts
      self-hosted by next/font; privacy s. on cookies (cf437e6).

Exit
- [ ] Milestone QA (QA.md section 2) green, evidence recorded.
      Progress 2026-12-20: run on a local production build (H17); record in
      `evidence/m1/qa-m1.md`. Not green yet: RLS and the Supabase advisor need H1;
      Roy's photo and the legal approval are open blockers. Gate report:
      `docs/agent/reports/G1.md`.
- [ ] G1 report sent. Approval received. Merged. Production smoke suite green.

Decision 2026-12-23 (Roee): publish with the professional review still pending. The
placeholder rule below stands (H11).

G1 cannot publish with: any placeholder, an unanswered refund policy, or legal
text that no professional has approved. The agent's own review of the legal texts
is part of the G1 report and does not replace that approval. If Roee decides to
publish with the professional review still pending, record the decision with its
date.

## M3 - Money and booking (branch `ms/3-money`) - GATE G3

Purpose: first revenue. Runs before M2 because it does not depend on Roy's
content and it is what "launch" means.

Design first (one document, `docs/agent/M3-design.md`, agent decides)
- [ ] Read the current official API docs of Grow, morning and Cal.com. Record
      what each can do today, with links. Decide: Grow API plus morning API, or
      morning payment links alone (see BRIEF). Bring it to Roee only if the choice
      changes cost or which accounts Roy must open.
- [ ] Decide the entry flow: pay then schedule, per service, with a free
      discovery call alongside that cannot be used as a free consultation.
      Evaluate whether registration must come before payment, or whether the
      account is created from the payment details. Cold mobile traffic drops at
      every extra form. Default: the fewest steps that still give Roy a name, a
      phone number and an email. Log the decision.
- [x] Decide currency handling: DECIDED by Roee 2026-12-21: all amounts and
      charges in ILS, no EUR anywhere in checkout (Consumer Protection Law s.17ד).
      Checkout charges only Roy's own fee (advance, full payment, balance);
      supplier payments never go through the site.

Build
- [ ] Migrations: `leads.service_type`, the `handle_new_user()` update, a
      payments table (provider reference, service, amount, currency, status,
      receipt reference), status history on leads. Additive only.
- [ ] Service intent survives email signup and the Google OAuth round trip.
- [ ] Checkout for the three fixed amounts, created on the server only.
- [ ] Payment confirmation endpoint: verifies authenticity, idempotent, updates
      payment and lead status, never trusts the browser redirect alone.
- [ ] קבלה issued automatically on confirmed payment. Document type driven by a
      `business_config` so a later move to עוסק מורשה is configuration.
- [ ] Cal.com embed, unlocked after payment: first planning meeting, consultation,
      advisory review. Free discovery call event available without payment.
      Booking page and confirmation say the call is recorded for a transcript and
      notes only, video deleted within a week (Roee, 2026-12-21).
- [ ] Emails through Resend (needs H10): payment confirmation and booking
      confirmation to the client, in the client's language. Notification to Roy
      on new registration, payment and booking.
- [ ] Checkout summary and scheduling screens to their artboards.
- [ ] Client area completed to its artboard: progress steps, next meeting with
      add-to-calendar and reschedule, payments with receipt link, questionnaire
      status, files empty state.
- [x] (2026-12-23, `e2e/cancel.spec.ts`, evidence/m1/legal-2026-12-23.md; migration not applied) "ביטול עסקה" link, prominent on the homepage and every page, once deals can
      be made on the site (Consumer Protection Law s.14ט(ב); legal review T-list).
      Added 2026-12-20 by the agent.
- [ ] Cancellation consent, first time (handoff 2026-12-21): in checkout a required,
      unticked checkbox, no payment without it: "קראתי את תנאי הביטול. ידוע לי שאפשר
      לבטל ולקבל החזר בניכוי דמי ביטול עד מועד שיחת האפיון ובתוך 14 יום מהתשלום,
      ושלאחר שיחת האפיון המקדמה אינה מוחזרת." Store timestamp, IP, terms version.
- [ ] Cancellation consent, second time: the same checkbox when booking the
      discovery call, showing the actual call date. Store the same fields.
- [ ] Payment-received email doubles as the disclosure document (s.14ג(א)): the
      accepted cancellation text and a link to cancel.
- [ ] Client area: "ביטול עסקה" button on each paid order. Shows the refund the
      policy allows (5% or 100 ILS, the lower, deducted; nothing after the call or
      after 14 days, subject to the law), records the request in the database,
      emails Roy, confirms to the client by email. Refunds paid by Roy manually at
      launch.
- [ ] Failure paths: declined card, abandoned checkout, confirmation that arrives
      twice, confirmation that never arrives, booking without payment attempt.

Exit
- [ ] Full audit of code and database (QA.md section 2, including the RLS tests).
- [ ] End-to-end test in the provider's test mode on the preview URL.
- [ ] G3 report. Approval. Merge. Then one real payment on production made by
      Roee or Roy with a real card, a real קבלה received, a real meeting booked,
      and the payment refunded. Launch is declared only after this.

## M2 - Content (branch `ms/2-content`) - GATE G2

Entry: Roy delivers the raw content (H9). Can run in parallel with M3 if the
content arrives. If it has not arrived by launch, M2 happens in January.

- [ ] Service detail pages: full planning, consultation, advisory.
- [ ] Partner sections: hotels, villas, guides, attractions, wineries, restaurants.
- [ ] Real testimonials with consent, real photo of Roy.
- [ ] Per-page SEO: headings, metadata, JSON-LD per service page, each page
      answering the questions in `content/ai-search/questions.md`.

## After launch (do not start before G3 is approved)

- M4 - Manual admin and client portal: pipeline board, pre-meeting questionnaire,
  notes, manual itinerary builder, final quote and remainder payment link, partner
  database, booking tracking, revenue against the עוסק פטור ceiling, client
  dashboard, messaging, manual file sending. Exit: Roy runs three real clients
  through it.
- M5 - Plan deliverable: the trip plan format (Roy specifies it first), client
  approval action, delivery by portal, email and WhatsApp link.
- M6 - Automation: only for bottlenecks that M4 and M5 demonstrated. Candidates:
  meeting transcript summaries, AI plan drafting, email sequences, review
  collection, admin notifications, analytics.

## After launch, standing task: is the site found and cited

- [ ] Search Console and Bing Webmaster Tools verified, sitemap submitted (H14).
- [ ] Two weeks after launch: check server logs or Vercel analytics for visits
      by search and AI crawlers. No visits means something blocks them.
- [ ] Monthly: run the question list from `content/ai-search/questions.md` in
      the main assistants and in Google, record whether the site is cited and
      what is said about the business. Wrong facts are fixed at the source.

## Later (requests that arrived outside the current milestone)

- WebMCP tools for the call-back form and the booking flow, once the standard
  ships outside an origin trial. Asked for on 17 Dec 2026 as part of "usable by
  AI agents".
- `llms.txt`, only if a major assistant documents that it reads it.
