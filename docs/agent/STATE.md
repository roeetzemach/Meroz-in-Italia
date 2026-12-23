# STATE - where the project is right now

The only live file. Update it at the end of every loop iteration.
A session that remembers nothing must be able to continue from this file alone.

Last updated: 2026-12-23 (seventeenth run, from a claude.ai chat)

## Position

- 2026-12-23 (Roee, claude.ai chat): "build the site without waiting for a lawyer's
  approval, fill in what you can". H8 no longer blocks. Done on this branch: legal
  texts completed (he, en), homepage moved to the free-call-first payment flow,
  `/[locale]/cancel`, call-back form no longer wider than a phone screen.
- URGENT, before 27 Dec 03:17 UTC: H29 (deletion job fix, migration 20261224120000,
  needs Roee's OK to apply). At the G1 merge add a migration that replaces
  'infinity' in public.incomplete_accounts with the go-live time.
- 2026-12-24: commit 0804992 (claude.ai chat, via bundle) reviewed and retested on
  this Mac: 486 passed, 44 skipped. `Claude outputs/` holds Roee's copy of the
  bundle: untracked, do not commit or delete.
- What still blocks the G1 merge: H11 (three business details, one file:
  `content/legal/business.json`) and Roee's go-ahead for the push. At the merge,
  apply migration 20261223120000 (cancellation_requests) first.
- The lines below about H8 and "lawyer approval" are history.

- Current milestone: M1 - Trust. Branch `ms/1-trust` (from `ms/0-baseline`), pushed.
- Done in M1: homepage rebuilt to the mockup (c8a5397), all amounts removed.
- Also done: call-back form (built, waits for its migration to be applied: H1),
  reviews page `/[locale]/reviews`, hydration fix (public pages read no cookies).
- Also done: legal pages (privacy, terms, accessibility; drafts with banner,
  noindex) and footer legal links. Sign-in rescue for codes landing on the homepage.
- Also done: forgot-password and reset pages (real-email run waits for H22);
  callback open-redirect fixed.
- Also done (4d13407): email links that work in any browser (`/auth/confirm`),
  Supabase email templates ready (H21, paste after G1 merge).
- Also done (05320ec): login and register rebuilt, distinct auth errors, autofill bug.
- Done (e042e3b): one-time consent screen for first Google sign-ins. Still open in
  auth: a service chosen before "continue with Google" is not kept (M3 task).
- Also done (57669af): translated 404 and error pages.
- Also done (e699848): client area shell (name, service, help, sign out without JS).
- Also done (db478f4): full-text-in-HTML test for all public pages.
- Also done (bbed578): homepage JSON-LD, canonical description in footer.
- Also done (ab35ebe): forms pass the agent checks.
- Also done (d74f284): robots.txt; live check that no crawler is blocked upstream.
- Also done (ff3a4bf): metadata, OG image, icons, sitemap, accessibility pass.
- 2026-12-21: G1 APPROVED AS A DRAFT by Roee ("G1 מאושר כטיוטה"). Not merged:
  merge to main still needs H8 (lawyer) and H11 (business details), then Roee's
  go-ahead for the push. Handoff items done; see ROADMAP M1 "Handoff 2026-12-21".
- 2026-12-21: DATABASE ACCESS WORKS (H1). Supabase CLI in the session scratchpad
  (`npm i --prefix <dir> supabase@3.7.0 @supabase/cli-darwin-arm64@3.7.0`), login
  in the macOS keychain. SQL via the management API with that token (helper
  script in the scratchpad; if gone, rebuild: POST
  https://api.supabase.com/v1/projects/tgeifsoklwgphfmjhqdu/database/query).
  Reading the token from the keychain shows Roee a macOS prompt.
- Applied to production 2026-12-21 (Roee's instruction): call-back table,
  consent columns + sync trigger + incomplete_accounts view + delete function,
  profiles role lock (security fix), function hardening, and (after Roee's OK)
  the daily deletion schedule 20261221130000.
- Merge is still blocked on: H8 (lawyer approval of legal texts), H11 (business
  details), H1 (DB access, migrations applied at the merge). Photo (H9 photo part),
  H4, H12, H23, H24 closed by Roee on 2026-12-21.
- Vercel preview: c8a5397 failed to build once (cause unknown, logs need a
  login); the next push, 8db9739, built fine. Treated as transient. Latest
  preview: https://meroz-in-italia-4q2xllfgv-meroz-in-italia.vercel.app (behind Vercel login, H17).
- G0: done except the database baseline (H1) and preview QA (H17). Production
  auth check passed 2026-12-20 (sign-in link, client area, sign out). Report: `docs/agent/reports/G0.md`.
- Gate GD: homepage approved. Other screens wait for H12.
- Next gate: G1. Launch target: 2026-12-31.
- Production auth: restored on 2026-12-20 (see H16).

## Verified facts

Checked on 2026-12-17 by reading the local repo and fetching the live site.
Re-verify anything you build on.

Assets (2026-12-21)
- Roy's photo: `public/images/roy-meroz.jpg`, 1200x1600 JPEG, no EXIF/GPS (checked
  with sips/mdls), from Roee's handoff. Alt "רועי מרוז בפירנצה" / "Roy Meroz in Florence".
- Favicon set B: `src/app/favicon.ico`, `src/app/icon.svg`, `src/app/apple-icon.png`,
  `public/icons/icon-192.png`, `icon-512.png`, `icon-maskable-512.png`; manifest
  `src/app/manifest.ts`, theme #7A2D35.

Repo
- Local path `~/Desktop/meroz-in-italia`. Branch `main`, working tree clean, level
  with `origin/main` as of the last fetch (no fetch was run on 17 Dec).
- Last commit `b92acf3`, 2026-05-03, "Wire homepage CTAs to register, add
  auth-aware navbar and dashboard placeholder". Nothing has shipped since.
- Next 16.1.6, React 19.2.3, next-intl `^4.8.3` (lockfile resolves 4.8.3),
  `@supabase/ssr` `^0.10.0`, Tailwind 4, TypeScript 5.
- Routes that exist: `/[locale]` (homepage), `/[locale]/auth/login`,
  `/[locale]/auth/register`, `/[locale]/auth/callback`, `/[locale]/dashboard`.
- Components: About, CTASection, FadeObserver, Footer, Hero, Navbar, Services,
  SignOutButton, Testimonials, WAFloat, WhyUs.
- `he.json` and `en.json`: 100 keys each, same key set.
- `he.json` still holds the old prices (195, 165, 15 EUR) and "© 2025".
- `.env.local` holds only the Supabase URL and anon key. `.env*` is git-ignored.

Does not exist
- No tests, no test tooling, no `qa` script.
- No `supabase/` folder, no migrations. The schema lives only in the dashboard.
- No forgot-password page, privacy page, terms page, accessibility statement,
  admin area, 404 or error page.
- No favicon or app icons (`public/` has the create-next-app SVGs, `hero.jpg`,
  `logo.png`).
- No `CLAUDE.md` or `.claude/` before this setup.

Live site
- https://merozinitalia.com responds and serves the Hebrew homepage.

Accounts and billing
- Google Workspace: paid billing started around 2026-03-20 (billing email seen).
  Two mailboxes per the owner.
- Cloudflare: domain registered 2026-03-06.
- Vercel and Supabase: no payment receipt was found in the owner's Gmail. Which
  plan each is on is NOT verified.
- Grow, morning, Cal.com, Resend: no accounts yet, per the owner's checklist.

## G0 audit results (2026-12-20)

Evidence: `docs/agent/evidence/g0/`, produced by `node scripts/audit-live.mjs`.

- CONFIRMED, severe: Supabase project `tgeifs…` (the URL in `.env.local` and in
  the production bundle) returns NXDOMAIN. Every auth call on production fails
  with ERR_NAME_NOT_RESOLVED and the page shows "Incorrect email or password",
  which hides the real cause. Fix in M1: a distinct network-error message.
- CONFIRMED, severe: with JavaScript off the homepage is blank except the
  navbar, reviews and footer (`live-he-nojs.png`). 22-23 text elements stay at
  opacity 0. With JS on, the h1 shows (opacity 1 after 4s in headless Chromium,
  dismissing the 17 Dec h1 observation) but 21 elements below the fold stay at
  opacity 0 until scrolled into view.
- CONFIRMED: reviews render twice in the HTML (`Testimonials.tsx` doubles the
  array for a marquee loop). 8 reviews, 16 cards; crawlers see duplicates.
- CONFIRMED, partly: Hebrew reviews spell Roy as רועי, רוי and "Roy" inside
  customer quotes; English is consistently "Roy". These are quotes: normalise
  only with Roy's OK, or keep as quoted.
- DISMISSED: "broken sentence" in the hero. It is two buttons with "או" between
  them ("לראות את החבילות" / "עדיין לא בטוח — בואו נדבר"). Note the second
  button is masculine singular.
- CONFIRMED: "why us" label reads "למה מרוז באיטליה", a literal translation of
  the brand name.
- CONFIRMED: final CTA says "בלי טפסים, בלי בירוקרטיה" while the flow has a
  registration form.
- CONFIRMED: footer has no email, no legal links, and "© 2025".
- DISMISSED: the EN toggle is visible ("EN" / "עב") at both widths.
- CONFIRMED: h1 renders in Cormorant Garamond 300, no Hebrew glyphs.
- CONFIRMED: amounts on the live page in both locales: 195, 165, 15, 80, 95,
  30, 5 EUR.
- NEW: the login page links to `/auth/forgot-password`, which is a 404.
- NEW: a browser with an English language preference is sent from `/` to `/en`
  (next-intl locale detection). A Hebrew browser goes to `/he`. Kept.

- The eight reviews appear twice in the page. May be a deliberate carousel loop.
- Roy's name is spelled several ways in the reviews (Roy, Roi, רוי, רועי).
- A broken sentence fragment in the hero near "לראות את החבילות או".
- A "why us" heading that reads like a mistranslation.
- The final CTA says "no forms, no bureaucracy" while the real flow has a
  registration form and a questionnaire.
- No email address or business details in the footer.
- The EN toggle target was not visible to the reader. Likely fine, check it.
- In a desktop browser pane on 2026-12-17, at desktop and at phone width, the
  hero headline never appeared: the `h1` stayed at `opacity: 0` four seconds
  after load and 18 elements on the page were hidden the same way. The reveal
  animation (FadeObserver) did not fire. Check on a real phone. Whatever the
  result, the redesign must not hide text behind an observer.
- The hero `h1` is set in Cormorant Garamond weight 300, a font with no Hebrew
  letters, so Hebrew headlines fall back to another face.

## Old checklist - claimed, never verified

Checked 2026-12-24 against the evidence named on each line.
- 14 tables with RLS: TRUE (`evidence/m1/db-2026-12-21.md`). But the rules let any
  user make themselves admin; fixed 2026-12-21.
- `handle_new_user()` creates profile and lead: TRUE. `is_admin()` exists: TRUE.
- Email+password, magic link, Google enabled: TRUE (public auth settings,
  2026-12-24). A real Google sign-in is still untested.
- Supabase Site URL and allow-list: was FALSE, corrected by Roee 2026-12-20 (H20).
- Vercel env vars and "Next.js" preset: no Vercel access; production builds, serves
  and reaches Supabase, so they work in practice.
- Service intent saved on email signup: TRUE in code. For Google: FALSE in effect,
  `pending_service` is never read back (M3 task).
- "A July 2026 audit passed": no record exists. Treat as not done.

## Human queue

Each item: who, what, the default the agent assumes meanwhile, what it blocks.
Report the whole queue at G0 and the open part at every gate.

| ID | Who | What | Default until answered | Blocks |
|---|---|---|---|---|
| H0 | Roee | Permission prompts in Claude Code. Either answer "always allow" for routine npm and git commands as they appear, or copy `docs/agent/suggested-claude-settings.json` to `.claude/settings.json`. Granting permissions is the owner's act, not the agent's: do not write that file yourself | Ask per command | Speed only |
| H1 | Roee | RESOLVED 2026-12-21: Roee logged in the Supabase CLI; the agent has full database access through it | - | - |
| H2 | Roee | Confirm the Vercel plan and the Supabase plan (billing page, 2 minutes each) | Assume Supabase can pause when idle | Cost decisions |
| H3 | Roy | Fixed advance amount for Full Planning. Not shown on the site any more (decision 17 Dec), still required for checkout. Open since August 2026 | Checkout built with a test amount | Publishing M3 |
| H4 | Roy | RESOLVED 2026-12-21 (Roee, confirmed with Roy): the advance is not refunded once the discovery call took place, subject to the law; full wording in legal-research.he.md s.5 | - | - |
| H5 | Roy | Currency part RESOLVED 2026-12-21: ILS only. Still open: confirm the payment-method wording per service (BRIEF) and the checkout amounts for Consultation, Advisory and the add-ons | Mockup wording, old amounts as test values | M3 checkout |
| H6 | Roy | Open the payment account under his עוסק פטור. In progress as of 17 Dec, per Roee | Build against the provider's test mode | Publishing M3 |
| H7 | Roy | Cal.com account connected to his Google Calendar, weekly availability, Zoom or Meet. In progress as of 17 Dec, per Roee | Build with a test calendar | Publishing M3 |
| H8 | Roee | NOT A BLOCKER since 2026-12-23: Roee decided to build and publish without waiting for a lawyer. No professional has reviewed the texts. Two questions stay worth asking one: does Roy need cover for client money (Tourism Services Law s.12A) and a travel agency filing in Tuscany (L.R. 61/2024) | Texts are `owner-approved` | Nothing |
| H9 | Roy | Photo DONE 2026-12-21 (public/images/roy-meroz.jpg). Still open for M2: service details, partner info, testimonials with consent | M2 waits | M2 |
| H10 | Roee | Resend account and its DNS records in Cloudflare (the agent supplies the exact records). NOTE 2026-12-23: until it exists Roy gets no notice of a call-back request or a cancellation notice; they only sit in the database | Emails built and tested, not sending | Publishing M3 emails; Roy knowing about a request |
| H12 | Roee | RESOLVED 2026-12-21: signup, login and client-area screens approved as designed. Checkout and scheduling screens come in M3 | - | - |
| H13 | Roee | Is the call-back form in the mockup in scope for M1? It needs a server action and a database change | Yes, build it | One M1 task |
| H14 | Roee | Google Search Console: DONE 17 Dec 2026. `merozinitalia.com` is a verified Domain property (auto-verified through the DNS provider) under Roee's personal Google account. Do not remove the Google TXT record from Cloudflare DNS. Still open: add the site to Bing Webmaster Tools by importing it from Search Console, and add the business account as a second owner | Sitemap is published but not submitted to Bing | Bing and assistants that rely on it |
| H15 | Roy | Public presence outside the site: reviews on a public platform (the existing ones sit in closed Facebook groups), a business profile where he is eligible, consistent name and description on Instagram and Facebook | Site launches without it | Being cited by AI search |
| H16 | Roee | RESOLVED 2026-12-20 (project restored, auth answers again). Was: URGENT. Production login and sign-up are dead: the Supabase project address no longer exists. Open supabase.com/dashboard, find the project for this site and report its state: "paused" (press Restore), "not found" or "deleted". Paused free projects can only be restored for a limited time | Agent builds and tests against code only | Production auth today, H1, all DB work, G1 |
| H17 | Roee | Vercel preview links ask for a Vercel login, so the agent cannot test them. Either switch off Vercel Authentication for previews (Project Settings, Deployment Protection), or create a "Protection Bypass for Automation" secret there and put it in `.env.local` as `VERCEL_AUTOMATION_BYPASS_SECRET` (do not paste it in chat) | Milestone QA runs on a local production build; Roee opens previews while logged in to Vercel | Milestone QA on previews |
| H18 | Roy | RESOLVED 2026-12-20 by Roee: WhatsApp uses the Italian number +39 351 723 1156 (`src/lib/contact.ts`). | - | - |
| H19 | Roee | RESOLVED 2026-12-20. A sign-in link for r.tzemach@albyan.de, opened straight from that inbox in the same Chrome within minutes, lands on the production client area (evidence/g0/prod-magic-link-dashboard.png). Confirms the earlier failure was the forwarding/delay (PKCE), fixed for G1 by /auth/confirm + H21. Log out verified the same day (lands on /en, signed out) | none | done |
| H20 | Roee | RESOLVED 2026-12-20. Roee changed the Supabase URL settings. Verified: Supabase now returns to `https://www.merozinitalia.com/he/auth/callback` instead of falling back to the homepage. End-to-end retest of a sign-in link on production: H19 | none | done |
| H21 | Roee | Paste the three Supabase auth email templates from `docs/agent/supabase-email-templates.md` (Hebrew/English, built from `content/emails/`). ONLY after the code with `/[locale]/auth/confirm` is on production, else every auth email breaks. Auth-provider setting, so Roee does it | Default English templates stay until then | Right after the G1 merge |
| H22 | Roee | CLOSED 2026-12-20. Roee consented, but the agent's own safety rules forbid it to create an account with a password or type a password into the live auth system, even with consent. Instead the real-email runs (sign-up confirm, password reset to new password) go into the G1 report's "מה לבדוק" list for Roee to click; automated tests keep the email step as a dry run | none | G1 report |
| H23 | Roee + Roy | RESOLVED 2026-12-21: fact sheet approved by Roee, status approved, used as written | - | - |
| H24 | Roee | RESOLVED 2026-12-21: content/seo approved by Roee, status approved, used as written | - | - |
| H25 | Roy | Default set 2026-12-23: transcript and notes kept 3 years after the service ends, with the client file; recording only with the client's consent. Still open: which tool makes the transcript | The default stands | Nothing |
| H26 | Roee | Supabase "leaked password protection" (Authentication settings, checks new passwords against known leaks). It is an auth setting and may need a paid plan; Roee decides | Off | Nothing; hardening only |
| H27 | Roee | RESOLVED 2026-12-21: Roee approved after a test showed a deleted email can sign up again. Daily job `delete-incomplete-accounts` (03:17 UTC) is active. First run deletes the unverified May signup; Roee's test account goes on 27 Dec unless he gives consent on the new site | - | - |
| H29 | Roee | OK to apply 20261224120000 to production. The daily deletion treats every signup on today's live site as incomplete, because the old site records no consent. The fix: missing consent counts only after the new site is live | Not applied; first wrong deletion possible 27 Dec 03:17 UTC (Roee's test account) | Real clients who sign up on the live site |
| H11 | Roy | Three details for the legal pages, required by Consumer Protection Law s.14ג(א): עוסק number, address in Israel, address in Italy (each address in Hebrew and Latin letters). They go into `content/legal/business.json`; the pages then stop being drafts by themselves | Marked placeholders, pages noindex | G1 merge |
| H28 | Roy | Confirm or correct the ten defaults Claude wrote into the terms on 2026-12-23 (list at the end of `content/legal/terms.he.md`) | The defaults stand | Nothing; must be right before the first payment |

## Decisions

One line each: date, decision, reason. Roee can veto at the next gate.

- 2026-12-17 (setup): The August 2026 milestone plan replaces the March "Phase
  1-5" plan. The claude.ai project instructions were never updated and are stale.
- 2026-12-17 (setup): M3 runs before M2. M2 waits for Roy's content, M3 does not,
  and launch is defined by M3.
- 2026-12-17 (setup): Launch scope is G0 + M1 + M3. Admin and client portal (M4)
  move to after launch.
- 2026-12-17 (setup): Old rule "present 2-3 options and get confirmation before
  touching any file" is cancelled. Replaced by the decision rights in CLAUDE.md.

- 2026-12-17 (Roee): The homepage is redesigned. Style references plannit.co.il
  and tripplanner.co.il, with the existing brand colors, logo and content. Nothing
  visual is built before he approves the mockup.
- 2026-12-17 (Roee): No amounts on the site. Each service states how payment
  works. Amounts live in checkout only.
- 2026-12-17 (Roee): Launch means a visitor can trust, pay and book. The admin
  area moves to January.
- 2026-12-17 (Roee): Legal texts: agent drafts and reviews strictly, then a
  qualified professional approves.

- 2026-12-17 (Roee): Homepage mockup approved.
- 2026-12-17 (setup): Texts are written in parallel chats and delivered to
  `content/`. Rules in CLAUDE.md, task list in BRIEF.

- 2026-12-17 (Roee): The site must work for AI crawlers and AI agents and be
  easy for AI search to find. Rules in BRIEF, tasks in M1, checks in QA.
- 2026-12-17 (setup): Crawler policy default is allow all reputable search and
  AI crawlers, training crawlers included, on public pages. No `llms.txt` and
  no WebMCP at launch, reasons in BRIEF.

- 2026-12-20 (agent): `react-hooks/set-state-in-effect` silenced on one line of
  the register page instead of refactoring it, because M1 rebuilds that page.
- 2026-12-20 (agent): `en:hero.headlineAccent` is allowed to be empty in the
  i18n check (English grammar). Allow-list lives in `scripts/i18n-check.mjs`.
- 2026-12-20 (agent): the smoke suite settles 1s after `load` instead of
  waiting for network idle, which never arrives on the auth pages.
- 2026-12-20 (agent): `ms/0-baseline` is not merged alone. It carries into
  `ms/1-trust`, so G0 needs no production push.
- 2026-12-20 (agent): G0 audit runs against production, because previews are
  behind Vercel login (H17).

- 2026-12-20 (agent): homepage copy follows the `content/` rules over the
  mockup where they conflict: no "three years", no "travel agent", no "can't
  find on Google", no star ratings, "Meroz in Italia" in Latin letters in the
  eyebrow, "studies medicine" left out of the about text until Roy decides.
- 2026-12-20 (agent): reviews keep the clients' original Hebrew, including the
  "רוי"/"Roy" spellings and the two typos in review 1. Changing a quote is Roy's call.
- 2026-12-20 (agent): "how it works" says it describes Full Trip Planning,
  because "pay an advance" is only true there.
- 2026-12-20 (agent): all reviews are on the homepage inside a `<details>`
  ("לכל ההמלצות"), so the text is in the HTML without a separate page.
- 2026-12-20 (agent): service buttons go to registration with the service (the
  working flow) instead of `#contact` as drawn. M3 replaces this with checkout.
- 2026-12-20 (agent): fonts self-hosted with `next/font` (Heebo, Cormorant
  Garamond), replacing the Google Fonts `@import`.

- 2026-12-20 (Roee): WhatsApp links use the Italian number (H18).

- 2026-12-20 (agent): all reviews moved from a `<details>` on the homepage to
  their own page `/[locale]/reviews` (the mockup's "לכל ההמלצות" link); gives
  the reviews a URL of their own.
- 2026-12-20 (agent): public pages do not read the auth cookie. The header always
  shows "כניסה"; a signed-in visitor who taps it is sent to the client area by
  middleware. Reason: the server auth read made React hydrate a half-loaded page
  (error #418 in about 1 of 12 concurrent loads, also on c8a5397); without it 0
  of 105, and the homepage is prerendered.
- 2026-12-20 (agent): call-back form validates on the server only (`noValidate`),
  so the translated messages show with or without JavaScript. Spam control is a
  honeypot field plus a database rate limit (one request per phone per 10
  minutes, 30 per minute overall). No CAPTCHA (BRIEF).
- 2026-12-20 (agent): e2e runs set `CALLBACK_DRY_RUN=1`; the server action skips
  the insert then, and ignores the flag on Vercel. Tests never write rows.
- 2026-12-20 (agent): the Desktop folder appears to be synced by iCloud: copies
  named "* 2.*" appear in `.next/` and `test-results/` (ignored folders). Harmless
  so far; if one ever appears in `src/`, delete it before building.

- 2026-12-20 (agent): legal pages read `content/legal/*.md` directly at build
  time, so a new version from the parallel chat appears without code changes.
  The page drops the status lines, the notes blockquote, a bold "טיוטה/Draft"
  line and everything from "## שאלות פתוחות"/"## Open questions" on, and shows
  its own draft banner while `status` is not `approved`. No Markdown library.

- 2026-12-20 (agent): every email link lands on `/[locale]/auth/confirm` and
  signs in only on a button press (token hash + verifyOtp). Reason: the code
  flow fails when the link is opened in another browser or after 5 minutes,
  which is what happened to Roee (H19), and business mail scanners can use up
  a GET link. One extra tap for the visitor.
- 2026-12-20 (agent): Supabase email templates hold both languages and pick
  by `user_metadata.locale`, stored at sign-up from now on; default Hebrew.
  Subject lines carry both languages (one subject field per template).

- 2026-12-20 (agent): sign-in by email link no longer creates accounts
  (`shouldCreateUser: false`). Accounts open only through registration, where the
  privacy notice and checkbox are shown. An unknown address gets the same
  "link sent" answer.
- 2026-12-20 (agent): register in M1 has no step indicator and says "create
  account", not "continue to payment": payment arrives in M3. Phone is required
  (microcopy lists phoneRequired for registration; Roy works by WhatsApp).

- 2026-12-20 (agent): no test account on production (H22). Real-email
  end-to-end checks of sign-up and password reset are done by Roee as part of
  the G1 gate checklist.

- 2026-12-20 (agent): the client area greets by first name only; with no
  name it says "שלום" and never shows the email. Local-only test routes
  (`/qa-error`, `/qa-dashboard`) run only when E2E_ERROR_ROUTE=1 and not on
  Vercel; everywhere else they are 404.

- 2026-12-20 (agent): customer review quotes stay word for word, including
  two that spell Roy "רוי". Site copy always says רועי / Roy.

- 2026-12-20 (agent): JSON-LD `url` is https://www.merozinitalia.com (the fact
  sheet says the bare domain, but production serves www and the bare domain
  redirects to it). JSON-LD telephone is the Italian number, as decided in H18.
  The canonical one-sentence description is shown in the footer of every page.

- 2026-12-20 (agent): page metadata is read from content/seo through a generated
  `src/lib/seo-data.json` (`node scripts/seo-data.mjs`; `npm run qa` fails if it is
  stale). Share image is a crop of the hero photo. Register has no meta
  description in M1 because the content/seo text promises payment. Legal pages
  moved from one dynamic route to three fixed routes so every unknown address
  gets the same 404. The 404 title arrives with the page stream, not in the
  first HTML; browsers get it, crawlers get the 404 status.
- 2026-12-20 (agent): header language link spoken name now starts with its
  visible text ("EN, English version"), and the logo link reads "Meroz In
  Italia": WCAG label-in-name. Differs from content/microcopy langSwitchLabel.
- 2026-12-20 (agent): added @axe-core/playwright (dev only) for the axe checks.

- 2026-12-20 (agent): legal review findings that need code became tasks: the
  first-time Google consent screen (M1) and the "ביטול עסקה" link (M3). BRIEF's
  contact line updated to the Italian WhatsApp number (H18).

- 2026-12-20 (agent): consent screen texts (auth.consent.title/intro/continue/
  decline/required) are agent-written, not reviewed; notice and checkbox reuse
  the register texts. Parallel task: microcopy (task list in BRIEF).
- 2026-12-20 (agent): independent review fixes: open redirect, framing headers,
  call-back table grants and trigger (SQL untested: no database access, H1),
  e-mail link, dead CSS. The real-Supabase login test runs only with LIVE_AUTH=1.
  404 without JavaScript stays a known gap (Next 16 error shell).
- 2026-12-21 (Roee, G1 feedback): call-back phone gets a country picker, Israel
  (default), Italy, USA. A number typed with + or 00 is taken as is, so other
  countries still work. Stored as +972..., +39..., +1... (no schema change).
- 2026-12-21 (agent): country picker texts (label, help, error) are agent-written,
  not reviewed; they depart from content/microcopy forms.phone.help/invalid,
  which still say "add a country code". Registration keeps its single field.
- 2026-12-21 (Roee, G1 feedback): service cards on wide screens: full planning in
  the middle, consultation on the left (Hebrew). English mirrors it (consultation
  on the right). Phones, screen readers and crawlers keep the page order: full
  planning first, then consultation, then existing trip.
- 2026-12-21 (agent): fixed in passing: the "what interests you" choice reset to
  "not sure" after a field error; it is now kept, like the name.

- 2026-12-21 (Roee): Prices and charges in ILS only. Closes the currency part of H5.
- 2026-12-21 (Roee, confirmed with Roy): Full Planning cancellation: refund minus
  5% or 100 ILS (lower) from payment until the discovery call and within 14 days.
  No refund after the call or after 14 days. Client confirms twice (checkout and
  call booking). Wording in content/legal/legal-research.he.md section 5. Closes H4.
- 2026-12-21 (Roee): Signup, login and client-area screens in the mockup are
  approved as designed. Closes H12.
- 2026-12-21 (Roee): Google titles and descriptions (content/seo/meta.*) and the
  business description (content/ai-search/fact-sheet.*) are approved; status
  lines set to approved, used as written. Closes H23 and H24.
- 2026-12-21 (Roee): The site offers online cancellation of a transaction from
  the client area.
- 2026-12-21 (Roee): Incomplete accounts (no privacy consent, or email not
  verified) are deleted automatically after 7 days.
- 2026-12-21 (Roee): Roy is an Israeli tax resident (per his accountant). The
  business stays עוסק פטור; receipts only.
- 2026-12-21 (Roee): Privacy is built to GDPR plus the Italian Privacy Code.
- 2026-12-21 (Roee): The service includes bookings with suppliers and remote
  support during the trip. Roy pays some suppliers and clients pay others
  directly; his lawyer reviewed this model earlier and it has run for 2+ years.
  Site checkout charges only Roy's own fee. Never call the service a "package".
- 2026-12-21 (Roee): Favicon option B (M monogram, cream on burgundy).
- 2026-12-21 (Claude for Roee, reversible): No tracking cookies at launch, so no
  cookie banner.
- 2026-12-21 (Claude for Roee, reversible): Separate unticked marketing-consent
  checkbox at signup. Terms state 18+.
- 2026-12-21 (Roee): content/ files edited by the agent on Roee's direct
  instruction (handoff): legal-research copied, terms/privacy drafts rewritten,
  terms-notes extended, four status lines set. The "never rewrite content/" rule
  stands for everything else.
- 2026-12-21 (agent): call-back form asks a preferred time to call (any, morning,
  afternoon, evening; default any), from the handoff's example columns.
- 2026-12-21 (agent): the marketing checkbox is also on the Google consent screen,
  since a Google first sign-in is a signup. Its text is agent-written, not reviewed.
- 2026-12-21 (agent): Supabase CLI kept outside the repo (no new dependency).

- 2026-12-21 (agent): fixed a security hole found in the live database: any
  signed-in user could make themselves admin (profiles role column was
  user-writable). Migration 20261221140000, applied with the G1 batch.
- 2026-12-21 (agent): function hardening per the Supabase security advisor
  (20261221150000). is_admin() stays callable because RLS needs it.
- 2026-12-21 (agent): schema baseline reconstructed from the catalog (no pg_dump
  or Docker on this Mac) and recorded as applied in a new migration history table.
- 2026-12-21 (agent): one real call-back submitted to production through the site
  to test the full path; the test row was deleted by its id right after.

- 2026-12-21 (Roee, recorded late, from the claude.ai project memory): the first phone
  call is free; for every service the client pays only after it, through Roy's personal
  offer; full planning is an advance and then the balance after the plan is approved;
  consultation and advisory have no advance.
- 2026-12-23 (Roee): build without waiting for a lawyer's approval; the agent fills in
  every missing detail it reasonably can. New status `owner-approved` in content/legal:
  released by Roee, not reviewed by a professional. A legal page is final only when
  released AND no business detail is missing (`final` in src/lib/legal.ts).
- 2026-12-23 (agent): content/legal rewritten on Roee's direct instruction. Defaults
  that commit Roy are listed at the end of terms.he.md (H28).
- 2026-12-23 (agent): service buttons open the call-back form with the service chosen,
  instead of registration: a visitor talks to Roy before there is anything to pay.
  Registration stays reachable from the sign-in page.
- 2026-12-23 (agent): "ביטול עסקה" is a public page linked from every footer, not only a
  client-area button: clients pay through a personal offer and may have no account.
  Built now, not in M3, because Roy already sells by hand. No spam trap on it.
- 2026-12-23 (agent): cancel page and new homepage texts are agent-written, not reviewed.

- 2026-12-24 (agent): my error: the deletion schedule went live on 21 Dec before the
  site that records consent. Fix waits for Roee (H29).

## Content problems for the parallel chats

- content/seo, content/emails, content/questionnaire, content/pages/services and
  content/ai-search/fact-sheet still describe the old flow (pay first, then a call).
  Update them before M2/M3 use them. content/emails also has the Israeli WhatsApp number.

## Content problems, older: the parallel chats and Roy

- Fact for the legal texts (privacy processors table): the Supabase project is in
  eu-west-1 (Ireland), verified 2026-12-21. The placeholder "[to confirm]" for
  Supabase can be filled.

- NEW BUSINESS FACT from Roee, 2026-12-21, for the legal chat: Zoom calls are
  recorded only to make a transcript and notes; the video file is deleted within
  a week at most. This answers `content/legal/privacy-notes.md` question 3 and
  replaces the bracketed placeholder in `content/legal/privacy.{he,en}.md`
  ("When you book a meeting"), plus the Zoom row of the data table and the
  retention list. The texts should say: clients are told before recording, what
  is kept (transcript and notes) and for how long (H25). Not changed by the agent
  (content/ is input only); the privacy page shows the old placeholder until the
  legal chat updates the file.

- `content/emails/*` end every client email with `https://wa.me/972544614060`
  (Israeli number); the site uses the Italian number (H18). Same question as
  the legal texts below.
- `content/emails/password-reset.*` tells the reader to tap "שכחת סיסמה?" /
  "Forgot password?"; the site link now reads "שכחתם סיסמה?" / "Forgot your
  password?" (from `content/microcopy`). Small mismatch for the emails chat.

- `content/legal/privacy.*` and `terms.*` list WhatsApp as the Israeli number
  +972 544614060, while every WhatsApp button on the site uses the Italian
  number (H18). Roy/the legal chat should confirm which number the legal texts
  name. Not changed by the agent (content/ is input only).
- `content/legal/terms-notes.md` asks for a "ביטול עסקה / Cancel a transaction"
  link reachable from every page (Consumer Protection Law 14ט). Not in the
  ROADMAP yet; planned with the M3 checkout, flagged for G1.

## Session log

Newest first. Two or three lines per session: what was done, what is next.

- 2026-12-23, seventeenth run (claude.ai chat, built in a clone, brought in as a branch):
  legal texts completed, free-call-first copy, cancel page plus migration, phone overflow
  fixed. 486 tests green on Chrome for Testing. Next: H11, then the G1 merge, then M3.

- 2026-12-21, sixteenth run: re-signup after deletion verified; deletion
  schedule applied on Roee's approval.
- 2026-12-21, fifteenth run: handoff items, DB access, migrations applied,
  security fix, deletion list for Roee. 428 tests green.
- 2026-12-21, fourteenth run: G1 feedback from Roee: phone country picker,
  service card order, recording fact passed to the legal chat. 426 tests green.
- 2026-12-20, thirteenth run: legal review, independent review and fixes, Google
  consent screen, agent walkthrough, milestone QA, G1 report. 402 tests green.
- 2026-12-20, twelfth run: full-text test, JSON-LD, agent form checks,
  metadata/sitemap/icons, accessibility pass. 390 tests green.
- 2026-12-20, eleventh run: content defects verified gone, robots.txt, upstream
  crawler check. 236 tests green.
- 2026-12-20, tenth run: H22 closed (no agent sign-ins on production). Client
  area shell built. 234 tests green.
- 2026-12-20, ninth run: G0 production auth check passed (sign out verified by
  Roee). 404 and error pages built. 218 tests green.
- 2026-12-20, eighth run: login and register rebuilt with distinct errors and
  the autofill fix. 206 tests green.
- 2026-12-20, seventh run: Roee confirmed production sign-in by link works (H19
  resolved). Next: login/register to their artboards.
- 2026-12-20, sixth run: H20 confirmed fixed. Roee's retest of a sign-in link
  failed at the code exchange (H19). Built `/auth/confirm` token-hash flow and
  generated the Supabase templates (H21). 160 tests green.
- 2026-12-20, fifth run: Roee said he will make the H20 Supabase change.
  Built legal pages + footer links, forgot/reset password pages, fixed an open
  redirect in the sign-in callback. 140 tests green. Asked Roee for H22.
- 2026-12-20, fourth run: read the forwarded sign-in email, found the www vs
  bare-domain allow-list mismatch (H19 root cause, H20, H21). Middleware now
  forwards a stray `?code=` to the callback. 86 tests green. One full run hung
  17 minutes on two form tests and passed on rerun (14.6s, and 32/32 alone);
  probably the Mac sleeping. Watch for it.
- 2026-12-20, third run: Roee closed H18 (Italian WhatsApp) and gave
  r.tzemach@albyan.de for H19; sign-in link sent, waiting for his click. Built the
  call-back form, the reviews page, fixed an intermittent hydration error. 74
  tests green. Next: legal page template and footer links.
- 2026-12-20, second run: Supabase was back (H16 resolved). Opened `ms/1-trust`,
  rebuilt the homepage to the mockup with copy from `content/`, 54 tests green.
  Vercel preview build failed for an unknown reason (logs need login). Next: the
  call-back form.

- 2026-12-20: First loop session. Created `ms/0-baseline`, committed setup docs
  and `content/`, pinned next-intl, added `npm run qa` (lint, typecheck, i18n,
  build, Playwright 34 tests), ran the live audit. Found production auth dead
  (H16) and the no-JS blank homepage. Wrote the G0 report. Next: M1 on
  `ms/1-trust`, homepage rebuild first.

- 2026-12-17, evening: Third setup session (outside Claude Code). Added mockups
  for the remaining launch screens to the canvas, wrote the twelve parallel text
  briefs (link in BRIEF), added the `content/` rules. The `content/` folder does
  not exist yet: the parallel chats create it. Next: G0.
- 2026-12-17, later: Second setup session (outside Claude Code). Compared the
  site with three reference sites, built the redesign mockup (desktop and
  phone), recorded Roee's four decisions above, updated BRIEF, ROADMAP, QA and
  CLAUDE.md. Next: G0, and wait for GD.
- 2026-12-17: Setup session (outside Claude Code). Mapped the repo, the live site
  and the project history. Wrote CLAUDE.md, BRIEF, ROADMAP, QA and STATE.
  No code changed, nothing committed. The five new files are untracked: commit
  them as the first commit on `ms/0-baseline`. Next: start G0.
  Permission settings could not be written by the setup session. A suggested
  allow-list is in `docs/agent/suggested-claude-settings.json` (see H0).
