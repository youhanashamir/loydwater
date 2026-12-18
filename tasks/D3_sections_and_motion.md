# D3: Sections and motion

Branch `lydrawaterwebsite`. Before starting read `WEBSITE_BUILD_NOTES.md` §1 (rules), the RESUME line and `TEMPORARY_VALUES.md` §1k (the design assumptions).
Write only inside this folder. Design rules for the whole phase: Meta's reviewers must read the real content quickly, so nothing hides text, nothing says
"coming soon", the pages stay fast (no big images or libraries unless the task needs them), `prefers-reduced-motion` and `prefers-reduced-transparency` are
respected, Urdu text keeps neutral letter-spacing and tall lines, both languages and light + dark are checked, and the blur is written only in `glass.css`.
Status: **done** (2026-12-14).

## Goal
a small motion language used the same way on every page.

## Do
1. Scroll-in reveals (opacity + translate, once, via CSS or one tiny observer: no animation library unless clearly needed), card hover, button press, link underline.
2. Respect `prefers-reduced-motion` (no movement, fades only) and make sure content is visible without JavaScript.
3. Apply to Home and the shared `Points` and card components.

## Done when
Content never starts hidden for a visitor without JS or with reduced motion; no layout shift; 60 fps in the browser check.

## Last steps (every task)
`node scripts/check-contrast.mjs`, `pnpm exec tsc --noEmit`, `pnpm exec eslint`, `pnpm build`; look at every page in the browser at 320, 390 and 1280 px, light and dark,
English and Urdu. Set this file's Status to **done**, add a row to the notes' §5 log, move the RESUME line to the next task. Commit `D3: <what changed>`
only when the owner asks.
