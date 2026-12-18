# W6: Terms of service `/terms`

Branch `lydrawaterwebsite`. Before starting read `WEBSITE_BUILD_NOTES.md` §1 (rules) and the RESUME line. Write only inside this folder.
Status: **done as a draft with temporary values** (2026-12-14). Open points are in `TEMPORARY_VALUES.md` §1d; not final until a lawyer has reviewed it.

## Goal
the terms Meta needs in the App Settings.

## Needs from the owner (ask first; do not publish a placeholder)
Legal name; governing law and courts (Pakistan?); anything on fees, suspension or liability the owner wants.

## Do
1. Draft: the platform and its vendors; vendors own their WhatsApp Business numbers, manage their own Meta billing and payment methods, and follow Meta's WhatsApp Business Messaging Policies; acceptable use; account suspension; subscription terms (link to pricing once it exists); liability; changes; contact.
2. Public page, footer link, sitemap entry.

## Done when
Public; footer link; the Meta-related clauses are present; tell the owner it needs a lawyer's review.

## Last steps (every task)
Add this page's menu tab or footer link and its `sitemap` entry **only now that the page exists** (no dead links), texts in English and
(if the owner chose it) Urdu. Run `pnpm exec tsc --noEmit`, `pnpm exec eslint`, `pnpm build`, and look at it in a browser at 390 and
1280 px, light and dark. Then: set this file's Status to **done**, add a row to the notes' §5 log, move the RESUME line to the next task.
Commit `W6: <what changed>` on `lydrawaterwebsite` only when the owner asks.
