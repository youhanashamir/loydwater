# W14: Owner review and merge

Branch `lydrawaterwebsite`. Before starting read `WEBSITE_BUILD_NOTES.md` §1 (rules) and the RESUME line. Write only inside this folder.
Status: **todo**

## Goal
the design is final and merged.

## Needs from the owner (ask first; do not publish a placeholder)
The owner's review and OK.

## Do
1. Fix the owner's review points one by one (each its own commit when asked).
2. With the owner's OK: merge `lydrawaterwebsite` into `ui-redesign`; later, with a second OK, `ui-redesign` into `main`. Never force-push; no history rewrite.

## Done when
Branches merged as the owner approved; notes updated.

## Last steps (every task)
Add this page's menu tab or footer link and its `sitemap` entry **only now that the page exists** (no dead links), texts in English and
(if the owner chose it) Urdu. Run `pnpm exec tsc --noEmit`, `pnpm exec eslint`, `pnpm build`, and look at it in a browser at 390 and
1280 px, light and dark. Then: set this file's Status to **done**, add a row to the notes' §5 log, move the RESUME line to the next task.
Commit `W14: <what changed>` on `lydrawaterwebsite` only when the owner asks.
