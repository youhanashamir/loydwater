# D5: Contact, form and legal pages

Branch `lydrawaterwebsite`. Before starting read `WEBSITE_BUILD_NOTES.md` §1 (rules), the RESUME line and `TEMPORARY_VALUES.md` §1k (the design assumptions).
Write only inside this folder. Design rules for the whole phase: Meta's reviewers must read the real content quickly, so nothing hides text, nothing says
"coming soon", the pages stay fast (no big images or libraries unless the task needs them), `prefers-reduced-motion` and `prefers-reduced-transparency` are
respected, Urdu text keeps neutral letter-spacing and tall lines, both languages and light + dark are checked, and the blur is written only in `glass.css`.
Status: **done** (2026-12-14).

## Goal
calm, readable pages for the reviewers.

## Do
1. Contact: details and form as clear cards; the form's states (error, sending, sent) restyled.
2. Legal pages: a comfortable reading width, clear headings, a short table of contents only if it helps; keep them plain.
3. The footer: the final layout with the wordmark and the link groups.

## Done when
Legal text is easy to read on a phone; the form is clear and accessible; footer details unchanged.

## Last steps (every task)
`node scripts/check-contrast.mjs`, `pnpm exec tsc --noEmit`, `pnpm exec eslint`, `pnpm build`; look at every page in the browser at 320, 390 and 1280 px, light and dark,
English and Urdu. Set this file's Status to **done**, add a row to the notes' §5 log, move the RESUME line to the next task. Commit `D5: <what changed>`
only when the owner asks.
