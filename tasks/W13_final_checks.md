# W13: Final checks

Branch `lydrawaterwebsite`. Before starting read `WEBSITE_BUILD_NOTES.md` §1 (rules) and the RESUME line. Write only inside this folder.
Status: **todo**

## Goal
prove the site has no placeholders, dead links or mismatches before Meta sees it.

## Needs from the owner (ask first; do not publish a placeholder)
The SECP/FBR certificate details to compare against the footer.

## Do
0. The check also fails while any `TEMP` marker remains in `src/` (see `TEMPORARY_VALUES.md`), and while any row there is unticked.
1. The legal pages have in-page `#section` links (the "On this page" list): the link check must accept a `#id` whose target exists on that page and fail one that does not (a bare `href="#"` still fails).
1. `scripts/check-site.mjs` (inside this folder): builds, then crawls every page in the sitemap in both languages and fails on 'Lorem', 'coming soon', 'TODO', `href="#"`, an empty link, a broken internal link, a missing `h1`, canonical or hreflang.
2. Compare the footer text with the certificate details, letter for letter.
3. Repeat the D6 measurements on the final content: Lighthouse (method in the notes' D6 row) and the two audit snippets in `scripts/` (`rendered-contrast-audit.js`, `layout-audit.js`).
3. `tsc`, eslint, build; browser pass at 390 and 1280 px, light and dark, English and Urdu; keyboard-only pass on the bar and form; basic Lighthouse SEO and accessibility run.

## Done when
The script passes; the owner has seen the footer comparison; findings fixed or listed.

## Last steps (every task)
Add this page's menu tab or footer link and its `sitemap` entry **only now that the page exists** (no dead links), texts in English and
(if the owner chose it) Urdu. Run `pnpm exec tsc --noEmit`, `pnpm exec eslint`, `pnpm build`, and look at it in a browser at 390 and
1280 px, light and dark. Then: set this file's Status to **done**, add a row to the notes' §5 log, move the RESUME line to the next task.
Commit `W13: <what changed>` on `lydrawaterwebsite` only when the owner asks.
