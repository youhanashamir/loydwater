# D4: Features and Pricing

Branch `lydrawaterwebsite`. Before starting read `WEBSITE_BUILD_NOTES.md` §1 (rules), the RESUME line and `TEMPORARY_VALUES.md` §1k (the design assumptions).
Write only inside this folder. Design rules for the whole phase: Meta's reviewers must read the real content quickly, so nothing hides text, nothing says
"coming soon", the pages stay fast (no big images or libraries unless the task needs them), `prefers-reduced-motion` and `prefers-reduced-transparency` are
respected, Urdu text keeps neutral letter-spacing and tall lines, both languages and light + dark are checked, and the blur is written only in `glass.css`.
Status: **done** (2026-12-14).

## Goal
the two selling pages in the new style.

## Do
1. Features: a wider grid, an icon for each card (Phosphor paths, like the bar), a closing call to action.
2. Pricing: the plan card made the centrepiece, the Meta cost section calm and readable.
3. Keep every word the owner has to approve exactly as it is (they are listed in `TEMPORARY_VALUES.md`).

## Done when
Both pages look finished in light, dark, English and Urdu; no claim changed.

## Last steps (every task)
`node scripts/check-contrast.mjs`, `pnpm exec tsc --noEmit`, `pnpm exec eslint`, `pnpm build`; look at every page in the browser at 320, 390 and 1280 px, light and dark,
English and Urdu. Set this file's Status to **done**, add a row to the notes' §5 log, move the RESUME line to the next task. Commit `D4: <what changed>`
only when the owner asks.
