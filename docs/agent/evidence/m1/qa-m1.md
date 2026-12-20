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
