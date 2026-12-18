# Deploying the Lydra Water website

**Draft, not tested on any host.** Fill in what is marked `TEMP` / unchecked in `TEMPORARY_VALUES.md` §1j first.

## What it needs

- **A Node server, not a static-file host.** Most pages are built ahead of time, but the contact form is a server action that sends mail, so something must run Node 24 (`pnpm start`).
  Vercel runs this without setup; any Node 24 host works. Cloudflare Pages / Workers would need an adapter: not tried.
- Node 24 (`.nvmrc`, `engines`) and pnpm 11 (`packageManager`).
- `pnpm build` downloads Google Fonts (Geist and Noto Nastaliq Urdu), so the build machine must reach `fonts.googleapis.com`. A failed download
  fails the build: run it again. (To avoid the download, the fonts would have to be self-hosted: not done.)

## Commands

```
pnpm install --frozen-lockfile
pnpm build
pnpm start            # port 3000; set PORT to change it
```

## Environment variables

Copy `.env.example`; set them in the host's settings (never commit `.env.local`).

| Variable | When it is read | Value |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | **build** | `https://lydrawater.com` (canonical links, sitemap, Open Graph, `robots.txt`) |
| `NEXT_PUBLIC_APP_URL` | **build** | `https://app.lydrawater.com` (Login / Get started links) |
| `NEXT_PUBLIC_META_DOMAIN_VERIFICATION` | **build** | the `content` value of Meta's verification tag; empty = no tag |
| `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_USER`, `SMTP_PASS`, `CONTACT_TO`, `CONTACT_FROM` | run time | the mail server for the contact form (see `.env.example`) |

**Change a build-time variable = build again** (redeploy). Changing it on a running server does nothing.

## Meta domain verification

1. In Meta Business Suite / Business Settings, find **Domains** (under Brand Safety), add `lydrawater.com`, and choose the **Meta-tag** method. (Menu names change; look for "Domains".)
2. Copy the `content` value of the tag Meta shows. Set `NEXT_PUBLIC_META_DOMAIN_VERIFICATION` to it and build and deploy again.
3. Check the live site has it: `curl -s https://lydrawater.com/ | grep facebook-domain-verification`. Then press **Verify** in Meta.
4. The same tag is in the head of every page (it comes from the root layout), so Meta finds it on any URL.
   Alternative: Meta's DNS **TXT** record in Cloudflare; then leave the variable empty.

## Cloudflare and the domain

- DNS: `lydrawater.com` (and `www`) to the host, as the host says.
- SSL/TLS mode **Full (strict)** (the host must have a valid certificate). Not **Flexible**: it can cause redirect loops and mixed-content warnings.
- Redirect `www.lydrawater.com` to `lydrawater.com` (a Cloudflare redirect rule, or the host's domain settings), and `http://` to `https://` ("Always Use HTTPS").
- The site uses only `https://` links (the app, Meta's pricing page) and relative ones, so there should be no mixed content. Check anyway: open each page with the browser console open.

## After the first deploy: check

```
curl -sI https://lydrawater.com/ | head -1                 # 200
curl -sI http://lydrawater.com/ | head -3                  # redirects to https
curl -sI https://www.lydrawater.com/ | head -3             # redirects to https://lydrawater.com
curl -s https://lydrawater.com/robots.txt                  # Sitemap: https://lydrawater.com/sitemap.xml
curl -s https://lydrawater.com/sitemap.xml | grep -c "<loc>"   # 11, all starting https://lydrawater.com
curl -s https://lydrawater.com/ | grep facebook-domain-verification
```

Then in a browser: both languages of every page, the contact form with **one real message** (it must arrive, and Reply must go to the visitor), the footer
details against the SECP/FBR certificate, and no `TEMP` anywhere (`grep -rn "TEMP" src` before you build).
