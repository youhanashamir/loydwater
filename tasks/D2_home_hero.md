# D2: Home hero

Branch `lydrawaterwebsite`. Before starting read `WEBSITE_BUILD_NOTES.md` §1 (rules), the RESUME line and `TEMPORARY_VALUES.md` §1k (the design assumptions).
Write only inside this folder. Design rules for the whole phase: Meta's reviewers must read the real content quickly, so nothing hides text, nothing says
"coming soon", the pages stay fast (no big images or libraries unless the task needs them), `prefers-reduced-motion` and `prefers-reduced-transparency` are
respected, Urdu text keeps neutral letter-spacing and tall lines, both languages and light + dark are checked, and the blur is written only in `glass.css`.
Status: **done** (2026-12-14). The stand-ins are in `TEMPORARY_VALUES.md` §1l.

## Goal
a first screen that explains the product and feels premium.

## Do
1. A wordmark (the owner's logo if given, else a simple one) and the hero: a display headline, the intro, the two buttons.
2. A drawn product visual in CSS / SVG: a phone showing a WhatsApp order message becoming an order card (no screenshots unless the owner supplies them; the words must match the product).
3. A calm water / glass background (CSS gradients, one or two slow blobs, transform and opacity only), paused under reduced motion; no video, no big images.
4. The four points restyled under the hero.

## Done when
The hero reads in one second; the visual is accurate to the product; the first paint is fast (check Lighthouse performance on the home page); nothing animates under reduced motion.

## Last steps (every task)
`node scripts/check-contrast.mjs`, `pnpm exec tsc --noEmit`, `pnpm exec eslint`, `pnpm build`; look at every page in the browser at 320, 390 and 1280 px, light and dark,
English and Urdu. Set this file's Status to **done**, add a row to the notes' §5 log, move the RESUME line to the next task. Commit `D2: <what changed>`
only when the owner asks.
