# W2: Page foundation

Branch `lydrawaterwebsite`. Before starting read `WEBSITE_BUILD_NOTES.md` §1 (rules) and the RESUME line. Write only inside this folder.
Status: **done** (2026-12-13)

## Goal
so every later page is a small file: any English path works without a prefix, one metadata helper, one page wrapper, one list of pages for the sitemap.

## Needs from the owner (ask first; do not publish a placeholder)
Nothing. This task can start now.

## Do
1. `next.config.ts`: rewrite every English path to `/en/...` (a generic rule that leaves `ur`, `en`, `sitemap.xml`, `robots.txt` alone) and redirect `/en/...` to the unprefixed path. Check `/sitemap.xml` and `/robots.txt` still answer.
2. `src/lib/metadata.ts`: `pageMetadata(lang, path, title, description)` returns title, description, canonical, hreflang (`en`, `ur`, `x-default`), Open Graph, Twitter. Make Home use it.
3. `src/components/page.tsx`: the wrapper every page uses: `<main>`, a readable column, bottom padding so the bar never covers the last line, the `h1`.
4. `src/lib/pages.ts`: the list of page paths; `sitemap.ts` reads it (Home is the only entry for now).
5. Prove it with a throwaway page (for example `src/app/[lang]/zz-test/page.tsx`) at `/zz-test` and `/ur/zz-test`; delete it before finishing.

## Done when
`/` and `/ur` unchanged; the throwaway page works in both languages with the right canonical and hreflang; `/en/zz-test` redirects; sitemap and robots still work; throwaway page deleted.

## Last steps (every task)
Add this page's menu tab or footer link and its `sitemap` entry **only now that the page exists** (no dead links), texts in English and
(if the owner chose it) Urdu. Run `pnpm exec tsc --noEmit`, `pnpm exec eslint`, `pnpm build`, and look at it in a browser at 390 and
1280 px, light and dark. Then: set this file's Status to **done**, add a row to the notes' §5 log, move the RESUME line to the next task.
Commit `W2: <what changed>` on `lydrawaterwebsite` only when the owner asks.
