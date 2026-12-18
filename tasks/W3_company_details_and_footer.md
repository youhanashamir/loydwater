# W3: Company details and footer

Branch `lydrawaterwebsite`. Before starting read `WEBSITE_BUILD_NOTES.md` §1 (rules) and the RESUME line. Write only inside this folder.
Status: **done with temporary values** (2026-12-13). The real values are listed in `TEMPORARY_VALUES.md` §1; until the owner enters them this task is not finished for Meta.

## Goal
one place holding the legal details Meta compares, and a global footer that shows them.

## Needs from the owner (ask first; do not publish a placeholder)
Exact registered legal name, full Lahore address, business phone, `support@lydrawater.com` confirmed, support hours, registration number if it should be shown. Letter for letter as on the SECP/FBR certificate and in Meta Business Suite.

## Do
1. `src/lib/company.ts`: legal name, address, phone, support email, hours, app URL (`NEXT_PUBLIC_APP_URL`), in English and Urdu where the owner wants Urdu.
2. `src/components/footer.tsx`: shows them on every page (below the content, above the bar's reserved space), plus links to the legal pages that exist.
3. Mount it in `[lang]/layout.tsx`. Email and phone are real `mailto:` / `tel:` links; the address is plain text.

## Done when
The footer shows the exact details on `/` and `/ur`; no placeholder text; the bar still does not cover it.

## Last steps (every task)
Add this page's menu tab or footer link and its `sitemap` entry **only now that the page exists** (no dead links), texts in English and
(if the owner chose it) Urdu. Run `pnpm exec tsc --noEmit`, `pnpm exec eslint`, `pnpm build`, and look at it in a browser at 390 and
1280 px, light and dark. Then: set this file's Status to **done**, add a row to the notes' §5 log, move the RESUME line to the next task.
Commit `W3: <what changed>` on `lydrawaterwebsite` only when the owner asks.
