# BRIEF - why this project exists and what is already decided

Stable context. Change it only when a decision changes, and log the change in STATE.

## The business

- Brand: Meroz in Italia. Owner: Roy Meroz (רועי מרוז), lives in Tuscany.
- Builder and operator of the site: Roee Tzemach. Non-technical. Wants to be out of
  the day-to-day.
- Customers: Israeli tourists planning a trip to Tuscany or northern Italy, ages
  roughly 25-55. They arrive on a phone from Israeli Facebook and Instagram travel
  groups. Hebrew first. English is a first-class second language because the plan
  is to expand to English-speaking markets later.
- Legal status: Roy is an עוסק פטור (exempt dealer) in Israel. No VAT is charged.
  A payment is documented with a קבלה (receipt), never a חשבונית מס.
  There is an annual revenue ceiling for an עוסק פטור. The August 2026 plan
  recorded 122,833 ILS for 2026. Verify the current year's figure from an official
  source before building anything that depends on it.
- Contact: phone and WhatsApp (Italy) +39 3517231156 (Roee, 20 Dec 2026, H18;
  the Israeli number +972 544614060 is no longer published),
  Instagram @Meroz_In_Toscana, domain merozinitalia.com,
  mailboxes info@merozinitalia.com and roy@merozinitalia.com.

## What the site is for

Roy sells by hand today: ads in groups, then DMs, then a manually sent summary, a
call, a manual payment request, manually scheduled video meetings, manually sent
files. The site exists to remove that manual work and to look trustworthy enough
that a stranger from a Facebook group pays.

The order of value is therefore:
1. Trust: a stranger believes this is a real, legal, professional business.
2. Money and booking: the stranger can pay and book a meeting without a DM.
3. Operations: Roy runs clients through an admin area instead of WhatsApp threads.
4. Automation: only for steps that proved painful in real use.

WhatsApp stays as an always-visible fallback. Some customers will always prefer it.

## Services and pricing (decided August 2026, display rule changed 17 Dec 2026)

Display rule: the public site shows NO amounts. Each service card states how
payment works. The exact amount is shown to the client in checkout, before they
pay. The amounts below are therefore checkout configuration, not page copy.

| Service | Price model | Status |
|---|---|---|
| Consultation call | Fixed, paid in full. 80 EUR on the live site | Roy to confirm the amount |
| Existing trip advisory | Fixed, paid in full. 95 EUR on the live site | Roy to confirm the amount |
| Full trip planning | Fixed advance, then Roy quotes the final price in a call. Remainder paid after plan approval | Advance amount NOT decided |
| Add-ons | Route map +30 EUR, single attraction booking +5 EUR | On the live site, unconfirmed |

The live site still shows prices (195, 165, 15, 80, 95 EUR, add-ons 30 and 5 EUR).
All of them come off the pages in M1. "10% advance" in old documents is wrong.
The advance is a fixed amount, still needed from Roy for the checkout in M3.

Payment wording used in the mockup (draft, Roy confirms):
- Full planning: advance on booking, final price set in a call with Roy according
  to the trip, remainder paid after the plan is approved.
- Consultation: paid in full up front, then the call is scheduled.
- Existing trip advisory: paid in full up front, the client sends the itinerary,
  then the call is scheduled.

Open policy question: what happens to the advance if the client rejects Roy's
quote. It must be answered before the terms of service are final.

## Locked stack

| Part | Choice | Notes |
|---|---|---|
| Framework | Next.js 16 App Router, TypeScript, React 19 | Installed |
| Hosting | Vercel, auto-deploy from `main`, previews per branch | Live |
| Database, auth, storage | Supabase (Postgres, RLS, Supabase Auth) | Live. Email+password, magic link, Google OAuth |
| i18n | next-intl 4.8.3, locales `he` (default) and `en` | Pinned, see landmines |
| Styling | Custom CSS in `src/styles/globals.css`. Tailwind v4 utilities available | See landmines |
| Payments | Grow (the company formerly called Meshulam) | Account not opened |
| Receipts | morning (the product formerly called Green Invoice / חשבונית ירוקה) | Account not opened |
| Scheduling | Cal.com embedded | Account not opened |
| Email | Resend | Account not opened |
| WhatsApp | Prepared wa.me links that a human taps to send. No API | By design |
| Domain | merozinitalia.com, Cloudflare Registrar and DNS | Live |
| Repo | github.com/roeetzemach/Meroz-In-Italia | `main` only so far |

Swapping any row is a stop-and-ask decision.

One simplification to evaluate at the start of M3, before writing payment code:
morning sells payment links whose clearing is done by Grow, and it issues the
document in the same system. If its API can create a payment request and confirm
payment to our server, one account and one integration replace two. Verify this
against the official API docs. Do not assume it.

## Technical landmines

- next-intl 4.x has an Edge Runtime problem on Vercel. The fix in place is the
  dynamic `import()` of the messages file in `src/i18n/request.ts`. Do not replace
  it with static imports. `package.json` currently says `^4.8.3`, which allows a
  silent upgrade. Pin it to exactly `4.8.3` in the baseline.
- Tailwind v4 is activated with `@import "tailwindcss/utilities"` only. Preflight
  is skipped on purpose because `globals.css` has its own reset. The full import
  breaks the homepage.
- Old documents say "use Tailwind for all styling". Reality: the homepage and the
  auth pages are custom CSS classes. Follow reality. New pages may use either,
  but must look like the existing ones.
- `middleware.ts` runs next-intl first, then refreshes the Supabase session, then
  protects `/dashboard` and `/admin`. It uses `getUser()`, not `getSession()`.
  Keep it that way. Middleware protection is not enough on its own: every
  protected page and every server action must check the user again on the server.
- The Vercel Framework Preset must stay "Next.js".
- The database schema was created by hand in the Supabase SQL editor. It is not in
  this repo. Getting it into `supabase/migrations/` is a baseline task.
- An old checklist item says the OAuth callback route should read `sessionStorage`
  to recover the chosen service. A server route cannot read sessionStorage. Carry
  the service intent through the OAuth round trip in a cookie or in the
  `redirectTo` / `next` query parameter instead.
- Supabase free projects pause after a week without activity. If auth fails on
  production, check whether the project is paused before debugging code.

## Design

Decision, 17 Dec 2026: the March homepage looks dated next to current Israeli
trip-planning sites and is being redesigned. What stays: the brand colors, the
logo, the content and its segments. What changes: layout, typography, components.

- Mockup, the single visual reference:
  https://claude.ai/artifact/VkykBWr8BfdDzGS1LUHz7d
  Artboards: homepage (desktop, phone), register, login, forgot password,
  checkout summary, meeting scheduling, not-found page, client area (desktop,
  phone), legal page template.
  Status: Roee approved the homepage on 17 Dec 2026. The other screens were
  added the same day and wait for his look. Roee may have edited any artboard
  by hand, so the canvas wins over this description.
  If you cannot open it, ask Roee for an export. Do not guess the design.
- Checkout shows the amount (the only place an amount appears). The scheduling
  screen in the mockup is a sketch of the flow: the real picker is the Cal.com
  embed, styled as close to it as the embed allows.
- The client area at launch shows: progress steps, next meeting, the service,
  payments with a receipt link, questionnaire status, files (empty state), and a
  WhatsApp button. Nothing in it is an admin tool.
- Style references Roee chose: plannit.co.il first, tripplanner.co.il second.
  Take structure and feel only. Never copy their text, images or code.
- What the new direction consists of:
  - Full-bleed photo hero, one bold centered headline, one primary button, one
    WhatsApp secondary button, one line of reassurance under them.
  - Numbered section eyebrows (01 / ..., 02 / ...) above a heavy sans headline.
  - White rounded cards (radius 18-24px) with a soft green-tinted shadow, on
    alternating warm-white and cream bands. Pill buttons, 44px minimum height.
  - Headlines in Heebo 800, not Cormorant. Cormorant Garamond italic is kept only
    for the Latin words "In Italia". Body text Heebo 16-18px.
  - Inline stroke icons. No emoji as icons.
  - Section order: header, hero, why us (4 cards), services (3 cards, the full
    planning card highlighted in green), how it works (6 numbered steps), about
    Roy (photo and quote), reviews (3 short excerpts plus a link to all), FAQ,
    contact band (WhatsApp plus a call-back form), footer with legal links.
  - New segments that did not exist before: FAQ and the call-back form.
- The auth pages and every later page follow the same system.

- Mobile first. RTL first. Warm, trustworthy, premium but approachable.
- Colors (CSS variables in `globals.css`): forest green `#1D3D2A`, burgundy
  `#7A2D35`, cream `#F5EFE0`, brown `#4A3728`.
- Fonts: Cormorant Garamond for display, Heebo for Hebrew and body text.
- Logo: `public/logo.png`. Hero photo: `public/hero.jpg`.
- Real Tuscany photography only. No stock photos of people.
- Legal texts: the agent drafts, then reviews its own draft as strictly as a
  practitioner would and reports every weakness it finds. That review is not a
  professional sign-off. Roee arranges a qualified professional to approve the
  texts. Record who approved and when.
- Accessibility is a legal and a trust matter in Israel: contrast, alt text,
  keyboard navigation, visible focus, plus an accessibility statement page.

## Machines as an audience

Decision, 17 Dec 2026 (Roee): the site must be easy for AI tools and agents to
read and use, and easy for AI search to find and cite. Facts below were checked
on 17 Dec 2026. This field changes fast: re-check the vendor documentation
before building, and never rely on this list alone.

What is known to matter
- AI search in Google (AI Overviews, AI Mode) uses the normal Search index.
  Google states that ordinary SEO practice is what counts, that no special file
  or markup is required, that important content must be available as text, and
  that structured data must match the visible text.
- ChatGPT search surfaces sites through the `OAI-SearchBot` crawler. OpenAI
  recommends allowing it in `robots.txt`. `GPTBot` is the separate training
  crawler. `ChatGPT-User` fetches a page when a user asks for it.
- Other assistants run their own crawlers and fetchers (Anthropic, Perplexity,
  Microsoft and others). Take the current names from each vendor's own page.
- Agents that operate a site for a user read the accessibility tree and the
  HTML. What makes a page accessible to a screen reader makes it operable by an
  agent.
- Being cited depends more on what the rest of the web says about the business
  than on the site alone. Roy's reviews live in closed Facebook groups, which
  crawlers cannot read. Public reviews and public mentions are a business task
  (Human queue), not a code task.

What the site does
- Policy: allow all reputable search and AI crawlers, including training
  crawlers, on public pages. Disallow only private areas (`/dashboard`,
  `/admin`, `/auth`, API routes). Roee can narrow this at a gate.
- All public content is in the server-rendered HTML. Nothing important appears
  only after JavaScript runs, a click, or a scroll.
- One topic per URL. Each service, the FAQ and each legal page has its own
  stable address in both languages, with canonical and `hreflang` links.
- JSON-LD on public pages, generated from the same source as the visible text:
  the business and its founder, the three services, the FAQ, breadcrumbs. No
  rating or review markup unless Google's current policy allows it for
  first-party reviews. Check the policy, do not assume.
- Answer-first writing: each section opens with a plain sentence that answers
  the question its heading asks. Questions people really ask are headings.
- One canonical description of the business (who, what, where, for whom, how
  payment works) used word for word on the site and on every profile.
- Forms an agent can complete: labelled fields, `autocomplete` attributes,
  visible text for every state (sending, success, error), no CAPTCHA on first
  contact unless abuse appears, and a result page with its own URL.

What the site deliberately does not do (yet)
- `llms.txt`: Google says it is not needed, and large log studies in 2026 found
  the file is almost never fetched. Not built. Revisit if a major assistant
  documents that it reads it.
- WebMCP (structured tools a page exposes to browser agents): a proposed
  standard in a Chrome origin trial during 2026. Not built for launch. It is the
  natural next step for the call-back form and the booking flow once it is
  stable: see "Later" in ROADMAP.

## Parallel text tasks

Twelve text tasks run in separate chats, outside this repo. Briefs and shared
rules: https://claude.ai/artifact/CQwzg6ZuxKuH8dhYYwivPR

| Task | Output under `content/` | Needed for |
|---|---|---|
| 1 Privacy policy | `legal/privacy.*` | M1 |
| 2 Terms, cancellation and refunds | `legal/terms.*` | M1 |
| 3 Accessibility statement | `legal/accessibility.*` | M1 |
| 4 Decisions and content sheet for Roy | `roy/decisions-needed.he.md` | Human queue |
| 5 Service page content | `pages/services/*` | M2 |
| 6 Automatic emails | `emails/*` | M1 (auth emails), M3 |
| 7 Pre-meeting questionnaire | `questionnaire/*` | M3 (sent by hand), M4 |
| 8 Microcopy and error messages | `microcopy/*` | M1, M3 |
| 9 English version review | `i18n/en-review.md` | M1 |
| 10 SEO titles and descriptions | `seo/*` | M1 |
| 11 WhatsApp messages for Roy | `whatsapp/*` | Launch |
| 12 Launch posts | `marketing/*` | After launch |
| 13 AI search content and off-site presence | `ai-search/*` | M1 (fact sheet, questions), then ongoing |

Task 3 produces a checklist (`legal/accessibility-checklist.md`) that the site
must satisfy before the statement is true. Treat it as M1 acceptance criteria.

## Lessons from the first nine months

- March 2026: a redesign nobody asked for was built instead of copying the
  approved design. It was thrown away. Redesign only on the owner's decision, as
  happened on 17 Dec 2026, and only to an approved mockup.
- April-May 2026: every task began with "upload this file" and "choose option A
  or B". The owner became the bottleneck.
- May-August 2026: nothing shipped. The blockers were never code. They were
  missing accounts, missing content and two undecided business questions.
- July 2026: an audit was commissioned and its findings never came back into the
  project. A check that leaves no written evidence did not happen.
- August 2026: the instructions had drifted from reality. Keep these files
  current as part of every task, not as a separate chore.
