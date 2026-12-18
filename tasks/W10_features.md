# W10: Features `/features`

Branch `lydrawaterwebsite`. Before starting read `WEBSITE_BUILD_NOTES.md` §1 (rules) and the RESUME line. Write only inside this folder.
Status: **done as a draft** (2026-12-14). The claims to approve are in `TEMPORARY_VALUES.md` §1h.

## Goal
show the vendor workflow truthfully.

## Needs from the owner (ask first; do not publish a placeholder)
Which features to show (default: only what the product does today).

## Do
1. Read (read-only) `docs/features/*.md` and `project_description.md`; list what a vendor can really do: WhatsApp orders, review inbox, deliveries, customers and dues, bottle deposits, receipts, reports.
2. Verify the brief's terms ('Coexistence mode', 'delivery pin routing', '24-hour window confirmations') against the product; use only what is true.
3. Page, Features tab in the bar, sitemap entry. Plain sections, no screenshots unless the owner supplies them.

## Done when
Every claim matches the product; menu tab works.

## Last steps (every task)
Add this page's menu tab or footer link and its `sitemap` entry **only now that the page exists** (no dead links), texts in English and
(if the owner chose it) Urdu. Run `pnpm exec tsc --noEmit`, `pnpm exec eslint`, `pnpm build`, and look at it in a browser at 390 and
1280 px, light and dark. Then: set this file's Status to **done**, add a row to the notes' §5 log, move the RESUME line to the next task.
Commit `W10: <what changed>` on `lydrawaterwebsite` only when the owner asks.
