# W5: Privacy policy `/privacy-policy`

Branch `lydrawaterwebsite`. Before starting read `WEBSITE_BUILD_NOTES.md` §1 (rules) and the RESUME line. Write only inside this folder.
Status: **done as a draft with temporary values** (2026-12-14). Open points are in `TEMPORARY_VALUES.md` §1c; the page is not final until a lawyer has reviewed it and the Meta URL is chosen.

## Goal
the public privacy policy Meta needs in the App Settings.

## Needs from the owner (ask first; do not publish a placeholder)
Which privacy URL goes in the Meta app (this site's or the app's existing one); legal name and contact come from W3; retention periods; whether Urdu is wanted.

## Do
1. Read (read-only) the app's existing legal page: `docs/features/legal.md`, `.claude/skills/legal/SKILL.md`, and what data the backend really stores, to draft from facts.
2. Write the page: what is collected (vendor phone numbers, customer delivery addresses, order logs, encrypted tokens), why, how stored, no selling of data, how WhatsApp Cloud API messages and metadata are processed (order confirmations, delivery tracking only), retention, rights, contact. Last updated date.
3. Public, no login, one `h1`, footer link, sitemap entry.

## Done when
Every statement is true of the product; it is public; linked from the footer; tell the owner it needs a lawyer's review.

## Last steps (every task)
Add this page's menu tab or footer link and its `sitemap` entry **only now that the page exists** (no dead links), texts in English and
(if the owner chose it) Urdu. Run `pnpm exec tsc --noEmit`, `pnpm exec eslint`, `pnpm build`, and look at it in a browser at 390 and
1280 px, light and dark. Then: set this file's Status to **done**, add a row to the notes' §5 log, move the RESUME line to the next task.
Commit `W5: <what changed>` on `lydrawaterwebsite` only when the owner asks.
