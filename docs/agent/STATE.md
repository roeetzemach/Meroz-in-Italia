# STATE - where the project is right now

The only live file. Update it at the end of every loop iteration.
A session that remembers nothing must be able to continue from this file alone.

Last updated: 2026-12-17 (written by the setup session, before the first loop run)

## Position

- Current milestone: G0 - Baseline
- Current task: first task of G0
- Branch to work on: `ms/0-baseline` (does not exist yet, create it from `main`)
- Gate GD: the homepage design is approved (Roee, 17 Dec 2026). Homepage work
  may start as soon as G0 is done. The other screens in the mockup (auth,
  checkout, scheduling, client area, legal template, not found) still wait for
  his look: build them last in M1 and check H12 first.
- Next gate after that: G1 (end of M1 - Trust)
- Launch target: 2026-12-31 (see ROADMAP)

## Verified facts

Checked on 2026-12-17 by reading the local repo and fetching the live site.
Re-verify anything you build on.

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

## Observed, unverified

From one automated read of the live homepage on 2026-12-17. Confirm or dismiss
each in the G0 audit before acting on it.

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

From the claude.ai project instructions, last edited March 2026. Verify in G0.

- 14 tables with RLS policies in Supabase
- `handle_new_user()` trigger creates a profile row and a lead row on signup
- `is_admin()` function exists
- Auth: email+password, magic link, Google OAuth, published to production
- Supabase Site URL set to https://merozinitalia.com, redirect allow-list has
  production and localhost
- Environment variables set in Vercel
- Service intent (`full_planning`, `consultation`, `existing_trip`) saved in
  `raw_user_meta_data` on email signup, and in sessionStorage `pending_service`
  for Google sign-in
- Vercel Framework Preset is "Next.js"
- A July 2026 audit "passed". Its findings were never recorded. Treat as not done.

## Human queue

Each item: who, what, the default the agent assumes meanwhile, what it blocks.
Report the whole queue at G0 and the open part at every gate.

| ID | Who | What | Default until answered | Blocks |
|---|---|---|---|---|
| H0 | Roee | Permission prompts in Claude Code. Either answer "always allow" for routine npm and git commands as they appear, or copy `docs/agent/suggested-claude-settings.json` to `.claude/settings.json`. Granting permissions is the owner's act, not the agent's: do not write that file yourself | Ask per command | Speed only |
| H1 | Roee | One-time Supabase access for the agent (CLI login or read-only connection). Roee said on 17 Dec he will arrange it | Work only from code, no DB tasks | G0 database baseline, all of M3 |
| H2 | Roee | Confirm the Vercel plan and the Supabase plan (billing page, 2 minutes each) | Assume Supabase can pause when idle | Cost decisions |
| H3 | Roy | Fixed advance amount for Full Planning. Not shown on the site any more (decision 17 Dec), still required for checkout. Open since August 2026 | Checkout built with a test amount | Publishing M3 |
| H4 | Roy | What happens to the advance if the client rejects the quote | Draft terms with the clause marked open | Publishing terms |
| H5 | Roy | Confirm the payment-method wording per service (BRIEF), the checkout amounts for Consultation, Advisory and the add-ons, and whether clients are charged in ILS or EUR | Mockup wording, old amounts as test values | Publishing M1 copy, M3 checkout |
| H6 | Roy | Open the payment account under his עוסק פטור. In progress as of 17 Dec, per Roee | Build against the provider's test mode | Publishing M3 |
| H7 | Roy | Cal.com account connected to his Google Calendar, weekly availability, Zoom or Meet. In progress as of 17 Dec, per Roee | Build with a test calendar | Publishing M3 |
| H8 | Roee | A qualified professional to approve the privacy policy and terms. Roee arranges it after the agent's own strict review of the drafts | Drafts plus the agent's review ready by M1 preview | Publishing legal pages |
| H9 | Roy | Content for M2: service details, partner info, testimonials with consent, his photo | M2 waits | M2 |
| H10 | Roee | Resend account and its DNS records in Cloudflare (the agent supplies the exact records) | Emails built and tested, not sending | Publishing M3 emails |
| H12 | Roee | Homepage mockup approved 17 Dec. Still open: look at the other screens (auth, checkout, scheduling, client area, legal template, not found) and approve or change them | Build the homepage first. Build the other screens to the mockup if no answer by the time the homepage is done, and flag it in the G1 report | Auth, legal template and client area in M1 |
| H13 | Roee | Is the call-back form in the mockup in scope for M1? It needs a server action and a database change | Yes, build it | One M1 task |
| H14 | Roee | Google Search Console: DONE 17 Dec 2026. `merozinitalia.com` is a verified Domain property (auto-verified through the DNS provider) under Roee's personal Google account. Do not remove the Google TXT record from Cloudflare DNS. Still open: add the site to Bing Webmaster Tools by importing it from Search Console, and add the business account as a second owner | Sitemap is published but not submitted to Bing | Bing and assistants that rely on it |
| H15 | Roy | Public presence outside the site: reviews on a public platform (the existing ones sit in closed Facebook groups), a business profile where he is eligible, consistent name and description on Instagram and Facebook | Site launches without it | Being cited by AI search |
| H11 | Roy | Business details for the legal pages: registered business name, עוסק number, address, contact email | Marked placeholders | Publishing terms |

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

## Session log

Newest first. Two or three lines per session: what was done, what is next.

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
