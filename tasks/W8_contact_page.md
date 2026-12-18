# W8: Contact page `/contact` (information)

Branch `lydrawaterwebsite`. Before starting read `WEBSITE_BUILD_NOTES.md` §1 (rules) and the RESUME line. Write only inside this folder.
Status: **done with temporary text** (2026-12-14). The company background and the details are listed in `TEMPORARY_VALUES.md` §1f and §1; the form is W9.

## Goal
the company page a human reviewer reads: who we are and how to reach us.

## Needs from the owner (ask first; do not publish a placeholder)
Company background (two or three sentences), support hours; address, phone, email come from W3.

## Do
1. Page with company background, address, phone, email, support hours, a link to the app. A static map is not needed.
2. Menu tab Contact (bar), sitemap entry. The form comes in W9; until then do not show a form or a 'coming soon'.

## Done when
All details come from `company.ts`; nothing is typed twice; menu tab works.

## Last steps (every task)
Add this page's menu tab or footer link and its `sitemap` entry **only now that the page exists** (no dead links), texts in English and
(if the owner chose it) Urdu. Run `pnpm exec tsc --noEmit`, `pnpm exec eslint`, `pnpm build`, and look at it in a browser at 390 and
1280 px, light and dark. Then: set this file's Status to **done**, add a row to the notes' §5 log, move the RESUME line to the next task.
Commit `W8: <what changed>` on `lydrawaterwebsite` only when the owner asks.
