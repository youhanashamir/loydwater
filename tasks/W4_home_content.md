# W4: Home content

Branch `lydrawaterwebsite`. Before starting read `WEBSITE_BUILD_NOTES.md` §1 (rules) and the RESUME line. Write only inside this folder.
Status: **done with temporary text** (2026-12-13). The Meta description and the Urdu text are listed in `TEMPORARY_VALUES.md` §1b; until they are entered this task is not finished for Meta.

## Goal
the home page explains Lydra Water in plain language and sends visitors to the app.

## Needs from the owner (ask first; do not publish a placeholder)
The app description submitted to Meta (the home text must match it word for word); the app URL (`app.lydrawater.com`).

## Do
1. Replace the empty page body with the product description (hero, 3 or 4 short points, a Get started / Login button to the app URL). Keep the single `h1`.
2. Update the page's title and description to the same wording; update the JSON-LD.
3. Texts in `TEXTS` (English, and Urdu if chosen).

## Done when
The wording equals the Meta app description; the buttons open the app URL; no placeholder; looks right at 390 and 1280 px.

## Last steps (every task)
Add this page's menu tab or footer link and its `sitemap` entry **only now that the page exists** (no dead links), texts in English and
(if the owner chose it) Urdu. Run `pnpm exec tsc --noEmit`, `pnpm exec eslint`, `pnpm build`, and look at it in a browser at 390 and
1280 px, light and dark. Then: set this file's Status to **done**, add a row to the notes' §5 log, move the RESUME line to the next task.
Commit `W4: <what changed>` on `lydrawaterwebsite` only when the owner asks.
