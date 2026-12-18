# W11: Pricing `/pricing`

Branch `lydrawaterwebsite`. Before starting read `WEBSITE_BUILD_NOTES.md` §1 (rules) and the RESUME line. Write only inside this folder.
Status: **done as a draft with a temporary price** (2026-12-14). The price, trial and the Meta re-check are in `TEMPORARY_VALUES.md` §1i.

## Goal
the subscription tiers and the Meta billing note.

## Needs from the owner (ask first; do not publish a placeholder)
The tiers and prices; trial or billing terms.

## Do
0. **The bar is full:** it has four tabs now (Home, Features, Contact, language) and no room for a fifth at 320 px. Either give Pricing a footer link (the footer's link row: add `pricing` to the texts and a link, like the legal pages but bilingual, so a `Link`), or replace a tab; do not squeeze a fifth tab in. Ask the owner which if it matters to them.
1. Check Meta's current WhatsApp Business pricing page on the web; write the note on Meta's own billing from it (do not copy the brief's '1,000 free conversations' unless it is still true).
2. Tiers as a simple table or cards; a Get started button to the app.
3. Page, Pricing tab in the bar, sitemap entry.

## Done when
Prices equal what the owner gave; the Meta note is current and links its source; menu tab works.

## Last steps (every task)
Add this page's menu tab or footer link and its `sitemap` entry **only now that the page exists** (no dead links), texts in English and
(if the owner chose it) Urdu. Run `pnpm exec tsc --noEmit`, `pnpm exec eslint`, `pnpm build`, and look at it in a browser at 390 and
1280 px, light and dark. Then: set this file's Status to **done**, add a row to the notes' §5 log, move the RESUME line to the next task.
Commit `W11: <what changed>` on `lydrawaterwebsite` only when the owner asks.
