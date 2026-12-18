# D1: The look: palette, type, base components

Branch `lydrawaterwebsite`. Before starting read `WEBSITE_BUILD_NOTES.md` §1 (rules), the RESUME line and `TEMPORARY_VALUES.md` §1k (the design assumptions).
Write only inside this folder. Design rules for the whole phase: Meta's reviewers must read the real content quickly, so nothing hides text, nothing says
"coming soon", the pages stay fast (no big images or libraries unless the task needs them), `prefers-reduced-motion` and `prefers-reduced-transparency` are
respected, Urdu text keeps neutral letter-spacing and tall lines, both languages and light + dark are checked, and the blur is written only in `glass.css`.
Status: **done** (2026-12-14). The assumptions are in `TEMPORARY_VALUES.md` §1k.

## Goal
one design language for the whole site, set once in tokens and base components so every page picks it up.

## Do
1. `src/app/globals.css`: the water-blue palette for light and dark (all shadcn tokens, the glass tokens, `--lens-tint`, brand extras `aqua` / `sky` / `deep`), the type scale (`display`, `title`, `heading`, `lead`) with size-specific tracking and leading, Urdu with neutral tracking and tall lines, a soft sky glow at the top of the page, selection and focus colours.
2. `components/ui/button.tsx`, `input.tsx`, `textarea.tsx`: pill buttons with a soft brand shadow, 44 px fields with 16 px text; callers drop their size overrides.
3. Cards (`points.tsx`, the pricing card) and the page wrapper pick up the new type and surfaces.
4. `scripts/check-contrast.mjs`: reads the tokens, converts OKLCH to sRGB and fails below WCAG AA (4.5 text, 3 interface), light and dark.

## Done when
All pages look like one product in both modes; the contrast script passes; nothing shifted or broke at 320 px; the bar's glass is tinted water blue and still reads.

## Last steps (every task)
`node scripts/check-contrast.mjs`, `pnpm exec tsc --noEmit`, `pnpm exec eslint`, `pnpm build`; look at every page in the browser at 320, 390 and 1280 px, light and dark,
English and Urdu. Set this file's Status to **done**, add a row to the notes' §5 log, move the RESUME line to the next task. Commit `D1: <what changed>`
only when the owner asks.
