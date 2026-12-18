# W9: Contact form

Branch `lydrawaterwebsite`. Before starting read `WEBSITE_BUILD_NOTES.md` §1 (rules) and the RESUME line. Write only inside this folder.
Status: **done and tested with a local mail catcher** (2026-12-14). It sends real mail once the owner sets the variables in `TEMPORARY_VALUES.md` §1g.

## Goal
a working form on `/contact`.

## Needs from the owner (ask first; do not publish a placeholder)
The email service that sends the message (SMTP or a provider) and its credentials (kept in `.env.local`, never committed); the address that receives it.

## Do
0. The form goes on `/contact` (`src/app/[lang]/contact/page.tsx`), between the contact details and the "Already use Lydra?" line; its labels and messages go in `lib/contact-texts.ts` in English and Urdu. Do not add a 'coming soon' before it exists.
1. A form (shadcn on Base UI: input, textarea, button) with name, email, message; a server action validates with Zod, rate-limits, rejects bots (honeypot field), sends the email, returns field-level errors shown under each field.
2. `.env.example` lists the variables; the form shows a clear success and failure state.
3. Test: empty, bad email, too long, honeypot filled, success (use a test mailbox).

## Done when
A real message arrives in the mailbox; bad input shows errors under the field; no secret in git.

## Last steps (every task)
Add this page's menu tab or footer link and its `sitemap` entry **only now that the page exists** (no dead links), texts in English and
(if the owner chose it) Urdu. Run `pnpm exec tsc --noEmit`, `pnpm exec eslint`, `pnpm build`, and look at it in a browser at 390 and
1280 px, light and dark. Then: set this file's Status to **done**, add a row to the notes' §5 log, move the RESUME line to the next task.
Commit `W9: <what changed>` on `lydrawaterwebsite` only when the owner asks.
