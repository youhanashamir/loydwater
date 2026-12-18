# D6: Urdu / RTL, speed and accessibility pass

Branch `lydrawaterwebsite`. Before starting read `WEBSITE_BUILD_NOTES.md` §1 (rules), the RESUME line and `TEMPORARY_VALUES.md` §1k (the design assumptions).
Write only inside this folder. Design rules for the whole phase: Meta's reviewers must read the real content quickly, so nothing hides text, nothing says
"coming soon", the pages stay fast (no big images or libraries unless the task needs them), `prefers-reduced-motion` and `prefers-reduced-transparency` are
respected, Urdu text keeps neutral letter-spacing and tall lines, both languages and light + dark are checked, and the blur is written only in `glass.css`.
Status: **done** (2026-12-14). Accessibility, best practices and SEO are 100 on every run; performance is 82 to 96 (medians), below the 90 target on four pages for one explained reason: see the notes' D6 row.

## Goal
the design holds up in Urdu and on slow phones.

## Do
0. Re-run the rendered-text contrast audit (`scripts/rendered-contrast-audit.js`, method in its header) on every page in light and dark, English and Urdu, at 390 and 1280 px: it must report nothing below WCAG AA. Text over a gradient is measured against the plain colour under it, so look at the hero by eye.
1. Every page in Urdu at 320 / 390 / 1280 px: overlaps, wrapping, tall lines, mirrored layout, the bar.
2. Lighthouse performance, accessibility and SEO on Home, Features, Pricing, Contact and one legal page; fix what it finds.
3. Keyboard-only pass over the bar, the form and the links; focus is always visible.

## Done when
Lighthouse accessibility and SEO at least 95 and performance at least 90 on a phone profile, or each shortfall explained; no text overlaps in Urdu.

## Last steps (every task)
`node scripts/check-contrast.mjs`, `pnpm exec tsc --noEmit`, `pnpm exec eslint`, `pnpm build`; look at every page in the browser at 320, 390 and 1280 px, light and dark,
English and Urdu. Set this file's Status to **done**, add a row to the notes' §5 log, move the RESUME line to the next task. Commit `D6: <what changed>`
only when the owner asks.
