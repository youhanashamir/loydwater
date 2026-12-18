# W12: Meta domain verification and hosting

Branch `lydrawaterwebsite`. Before starting read `WEBSITE_BUILD_NOTES.md` §1 (rules) and the RESUME line. Write only inside this folder.
Status: **done as a draft** (2026-12-14). The tag is tested; the value, the host and the Cloudflare set-up are the owner's: `TEMPORARY_VALUES.md` §1j and `DEPLOY.md`.

## Goal
the site can be verified by Meta and is ready to deploy.

## Needs from the owner (ask first; do not publish a placeholder)
The Meta domain-verification tag value; the host (Vercel or other); Cloudflare setup.

## Do
1. Root layout adds `<meta name="facebook-domain-verification" content={NEXT_PUBLIC_META_DOMAIN_VERIFICATION}>` only when the variable is set.
2. `.env.example` with `NEXT_PUBLIC_SITE_URL=https://lydrawater.com`, `NEXT_PUBLIC_APP_URL`, `NEXT_PUBLIC_META_DOMAIN_VERIFICATION`, the mail variables.
3. `DEPLOY.md` in this folder: build command, env variables, Cloudflare SSL mode, redirect www to the bare domain, how to test for mixed content.

## Done when
The tag is in the served HTML when the variable is set; canonical, sitemap and Open Graph use `https://lydrawater.com`.

## Last steps (every task)
Add this page's menu tab or footer link and its `sitemap` entry **only now that the page exists** (no dead links), texts in English and
(if the owner chose it) Urdu. Run `pnpm exec tsc --noEmit`, `pnpm exec eslint`, `pnpm build`, and look at it in a browser at 390 and
1280 px, light and dark. Then: set this file's Status to **done**, add a row to the notes' §5 log, move the RESUME line to the next task.
Commit `W12: <what changed>` on `lydrawaterwebsite` only when the owner asks.
