# QA - what "checked" means here

A check that leaves no written evidence did not happen. Evidence goes next to the
task in ROADMAP (one line) and, for a milestone, into
`docs/agent/evidence/<milestone>/`.

## 1. Task checks - after every task

1. `npm run qa` passes: lint, typecheck, i18n parity, build, Playwright smoke.
2. A test exists for what the task changed. A bug fix gets a test that fails
   before the fix and passes after it.
3. Look at the result, do not only test it: Playwright screenshots of each page
   the task touched, in `he` and `en`, at 390px and 1280px. Open the screenshots.
   Check RTL: alignment, icon direction, number and currency placement, mixed
   Hebrew and Latin text.
4. No new console errors or warnings on the touched pages.
5. No string was hard-coded. Both locale files have it.
6. Nothing outside the task changed in the diff.
7. With JavaScript disabled the page still shows all of its text. No element is
   left at `opacity: 0`.
8. Visual work matches the approved mockup named in BRIEF. Put the mockup and the
   screenshot side by side. List every deliberate difference.
9. No price amount appears on any public page (search both locale files for
   digits next to a currency sign or the words EUR, ILS, shekel).

If the task cannot be checked automatically, write down exactly how you checked
it by hand and what you saw.

## 2. Milestone QA - before every gate report

Run on the Vercel preview URL of the milestone branch, not on localhost.

Function
- Every acceptance line of the milestone has a passing test or a recorded manual
  check. Build a table: acceptance line, evidence, pass or fail.
- Every flow is walked end to end in both locales on a phone-sized viewport,
  including the unhappy paths (wrong input, network failure, expired link,
  back button, double submit).

Accessibility
- axe run on every page: zero serious or critical violations.
- Keyboard-only pass through every flow. Focus always visible, order logical.
- Contrast checked on the green, burgundy and cream combinations actually used.

Performance and SEO
- Lighthouse, mobile profile, on the homepage and one inner page. Targets:
  Performance 85+, Accessibility 95+, Best Practices 95+, SEO 95+.
  A miss is either fixed or listed as a known gap with its number.
- Metadata, Open Graph, `hreflang`, sitemap and robots are correct per locale.

Machines as an audience
- For every public page, in both locales: a plain HTTP fetch with JavaScript off
  returns all the text a visitor sees. Record the comparison.
- The same fetch with each allowed crawler's user agent returns 200, not a
  challenge page or a block.
- `robots.txt` and `sitemap.xml` are reachable, valid, and list every public URL.
- JSON-LD validates, and every value in it appears in the visible text.
- Agent walkthrough: a fresh subagent with a browser gets only the preview URL
  and a goal in plain words ("leave my details so Roy calls me back", and from
  M3 "pay for a consultation and book a time", in the provider's test mode). It
  must finish without help. Record where it hesitated or failed and fix the
  page, not the instructions.
- No public flow depends on hover, drag, a timed animation or a CAPTCHA.

Security (from M1 on, in full from M3 on)
- No secret in the repo or its history. Only the anon key is public.
- Every protected page and server action checks the user on the server.
- RLS, tested for real: as an anonymous client, and as logged-in user A trying to
  read and write user B's rows, for every table. Record each result.
- Payment confirmation rejects a forged or replayed request. Amounts are set on
  the server, never taken from the browser.
- Supabase security advisor: no open error-level finding.

Independent review
- Start a fresh subagent that has not seen the work. Give it only: the milestone's
  section of ROADMAP, BRIEF, and the diff against `main`. Its instruction: "Find
  every reason this should not be published. Verify by reading the code and
  running it. Report only what you confirmed." Fix what it finds, or list it as a
  known gap. Record its report in the evidence folder.

Honesty check before writing the gate report
- Is anything a placeholder? Is any claim based on memory instead of a check made
  in this milestone? Did any check get skipped? If yes, it goes under known gaps.

## 3. After the merge - production

1. Wait for the Vercel production deploy to finish.
2. Run the smoke suite against https://merozinitalia.com in both locales.
3. Open the changed pages on production and look at them.
4. If anything fails: roll back to the previous deployment first (Vercel instant
   rollback, or revert the merge commit), then investigate.
5. Record the result in STATE and tick the gate.
