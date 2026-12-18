# W7: Data deletion `/data-deletion`

Branch `lydrawaterwebsite`. Before starting read `WEBSITE_BUILD_NOTES.md` §1 (rules) and the RESUME line. Write only inside this folder.
Status: **done as a draft with temporary values** (2026-12-14). Open points are in `TEMPORARY_VALUES.md` §1e; not final until a lawyer has reviewed it and the deletion process is confirmed.

## Goal
the public instructions Meta needs for App Review.

## Needs from the owner (ask first; do not publish a placeholder)
The real deletion steps and how long they take (check against the backend, read-only: what disconnecting a WABA does, what a purge removes).

## Do
0. Section 7 of `/privacy-policy` describes the deletion request in short; add a link from it to this page when this page exists, and keep the email, steps and 30 days the same in both.
1. Write step by step: how disconnecting a WABA revokes the tokens, how a vendor or customer emails `support@lydrawater.com` to have records purged, what is deleted, what is kept by law and for how long, the timeline, how identity is confirmed.
2. Public page, footer link, sitemap entry, link from the privacy policy.

## Done when
Each step matches how the product works; public; linked from the footer and the privacy policy.

## Last steps (every task)
Add this page's menu tab or footer link and its `sitemap` entry **only now that the page exists** (no dead links), texts in English and
(if the owner chose it) Urdu. Run `pnpm exec tsc --noEmit`, `pnpm exec eslint`, `pnpm build`, and look at it in a browser at 390 and
1280 px, light and dark. Then: set this file's Status to **done**, add a row to the notes' §5 log, move the RESUME line to the next task.
Commit `W7: <what changed>` on `lydrawaterwebsite` only when the owner asks.
