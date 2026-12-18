# Temporary values: what the owner still has to enter

Everything below is a stand-in so the site could be built. **Replace each one before the site goes live or Meta sees it.**
Meta compares the company details with the SECP/FBR certificate and Meta Business Suite letter for letter.

Find every leftover marker: `grep -rn "TEMP" src` (run in this folder). Task W13's check fails the build while any `TEMP` remains.
Tick a row when it is done, and write the date.

## 1. Company details: edit `src/lib/company.ts` (shown in the footer on every page)

| Done | Field | Now (temporary) | Enter |
|---|---|---|---|
| [ ] | `legalName` | `TEMP Lydra Water legal business name` | The registered legal business name, exactly as on the SECP/FBR certificate and in Meta Business Suite |
| [ ] | `address` | `TEMP street address, Lahore, Pakistan` | The full physical address in Lahore, same wording as the certificate |
| [ ] | `phone` | `TEMP +92 000 0000000` | The business phone with country code, for example `+92 300 1234567` (the call link is made from it automatically) |
| [ ] | `hours` | `TEMP Mon to Sat, 9:00 am to 6:00 pm (PKT)` | The real support hours |
| [ ] | `email` | `support@lydrawater.com` (from your brief, not marked TEMP) | Confirm this mailbox exists, or enter the right one |
| [ ] | `appUrl` | `https://app.lydrawater.com` (default) | Confirm, or set `NEXT_PUBLIC_APP_URL` |

Delete the word `TEMP ` from the start of a value when you replace it.

## 1b. Home page: edit `src/lib/home-texts.ts`

| Done | Field | Now (temporary) | Enter |
|---|---|---|---|
| [ ] | `en.intro` (the paragraph under the headline) | `TEMP Lydra Water is software for drinking water and gas suppliers. Customers order on WhatsApp, and you manage ...` | **The app description you submitted to Meta, word for word** (Meta compares it with this page). Remove `TEMP` |
| [ ] | `ur.intro` | `TEMP` + my Urdu translation of the above | The Urdu version of the final description, checked by a native Urdu reader. Remove `TEMP` |
| [ ] | `en.headline`, `ur.headline` | Same as the page title (my wording) | Keep, or change to your own headline |
| [ ] | The four points (`en.points`, `ur.points`): Orders from WhatsApp, Orders and deliveries, Customers and payments, Bottles and deposits | Written by me from what the product does today (not marked TEMP) | Read them and approve or change. Do not keep a claim that is not true of the product |
| [ ] | Button links: **Get started** goes to `<app URL>/signup`, **Login** to `<app URL>/login` | Both exist in the app | Confirm that public sign-up is open; if vendors are onboarded only by you, change Get started to the contact page or remove it |

## 1c. Privacy policy `/privacy-policy`: edit `src/app/[lang]/privacy-policy/page.tsx`

The text is a **draft** written from the app's own privacy page (`backend/src/modules/legal/pages/privacy-policy.html`, last updated 13 Oct 2026)
and `docs/features/whatsapp.md`. It is English only.

| Done | What | Now | Enter / decide |
|---|---|---|---|
| [ ] | Draft notice at the top of the page (`TEMP Draft: ...`, in `src/components/legal.tsx`) | shown on the page | Have the text reviewed by a lawyer, then delete the notice line |
| [ ] | **Which privacy URL goes in the Meta app** | not decided | Either this site's `https://lydrawater.com/privacy-policy` or the app's existing one. Meta needs **one**; the two texts must then say the same. The app's page is in `backend/` and I may not edit it |
| [ ] | **Deletion / contact email** | this page uses `support@lydrawater.com` (`COMPANY.email`) | The app's current page says `nexisbuild@gmail.com`. Make both agree before Meta reviews them |
| [ ] | **What messages the product sends** | this page says the only message sent to customers is the monthly bill (as the app's page says, and the code does) | The Meta brief mentions "automated order confirmations". The product does not send them today. If you add them, this page and the Meta description must be updated first |
| [ ] | Retention periods (28 days; bill record 13 months; deletion within 30 days) and "token and PIN stored encrypted" | copied from the app's page and docs of Oct 2026 | Confirm they are still true in the code before publishing |
| [ ] | Company name and address inside the text | come from `lib/company.ts` (still `TEMP`) | Fixed once §1 is done |
| [ ] | "Last updated" date | 14 December 2026 | Change the date whenever the text changes |
| [ ] | Language | English only: `/ur/privacy-policy` is a 404; the Urdu footer link opens the English page | Say if you want an Urdu translation too (it would need a lawyer's check as well) |

## 1d. Terms of service `/terms`: edit `src/app/[lang]/terms/page.tsx`

A **draft**, English only, written from what the product does (trial then paid, the app closes when unpaid, WhatsApp number owned by the vendor).
It carries the same `TEMP Draft` notice as the privacy policy.

| Done | What | Now | Enter / decide |
|---|---|---|---|
| [ ] | Draft notice (in `src/components/legal.tsx`, shared with the privacy policy) | shown on the page | Have both legal pages reviewed by a lawyer, then delete the notice line |
| [ ] | §11 Governing law (marked `TEMP`) | "laws of Pakistan, courts of Lahore have jurisdiction" | Confirm the law and the courts with your lawyer |
| [ ] | §6 Refund line (marked `TEMP`) | "Fees already paid are not refunded unless we agree otherwise in writing" | Your real refund policy |
| [ ] | §6 Fees and billing period | "the ones agreed with you when you sign up", paid to Lydra directly | Confirm this is how you charge. When the pricing page (W11) exists, link it here |
| [ ] | §3 "Meta's charges are between the vendor and Meta; the vendor manages their own Meta payment method" | From your brief | Confirm this is how your vendors' WhatsApp accounts are billed |
| [ ] | §6 "trial of the length we give you"; "account closed, messages kept but not turned into orders while closed" | From the product's billing rules (Oct 2026) | Confirm they are still how the product behaves |
| [ ] | §8 "we may stop the service with reasonable notice"; §10 no liability for indirect loss | Standard wording | A lawyer decides the real limits |
| [ ] | Company name, address, phone inside the text | come from `lib/company.ts` (still `TEMP`) | Fixed once §1 is done |
| [ ] | "Last updated" date | 14 December 2026 | Change it whenever the text changes |

## 1e. Data deletion `/data-deletion`: edit `src/app/[lang]/data-deletion/page.tsx`

A **draft**, English only, written from the code (`docs/features/whatsapp.md`, `customers.md`) and the privacy policy. It is linked from the footer,
the privacy policy (§7) and the terms (§9). It carries the shared `TEMP Draft` notice.

| Done | What | Now | Enter / decide |
|---|---|---|---|
| [ ] | Draft notice (in `src/components/legal.tsx`) | shown on the page | Lawyer's review of all three legal pages, then delete the notice line |
| [ ] | "What we may keep" (marked `TEMP`) | "records the law requires us to keep, such as the payment records of a Vendor's subscription" | Say what you really have to keep, and for how long |
| [ ] | **Deletion by email**: confirm the person, delete within 30 days, confirm by email | Matches the privacy policy. The product has no self-service "delete my account" button; I found none in the docs | Decide who does it and how (an admin in the Admin Panel?), and make sure it really is done within 30 days. If you build a button later, change this page |
| [ ] | "We may ask a detail only the account owner would know" | My wording | Say how you will check identity |
| [ ] | **Disconnect = unsubscribe + delete the stored token** (the page does *not* say "revoke") | Matches the code: it unsubscribes the app and deletes our copy of the token; it does not revoke the token at Meta. The PIN is kept until the account is deleted | The Meta brief says "revokes tokens". If Meta must see that wording, the product would have to revoke the token too |
| [ ] | Where the Disconnect button is: "Settings, then WhatsApp, then Disconnect" | From the docs | Check the words on the live app screen |
| [ ] | "Remove Lydra in your Meta Business settings; Lydra notices and disconnects" | From the code (it handles Meta's `PARTNER_REMOVED` event) | Test it once with a real account |
| [ ] | What is deleted when an account is deleted (list in "What is deleted", including the stored PIN) | Follows the privacy policy's "all related data" | Confirm that the admin deletion really removes all of it |
| [ ] | Customers can ask their Vendor to delete them (the Vendor can delete a customer in Lydra) | True in the product (Trash, then permanent delete) | Keep |
| [ ] | Company name, address, phone inside the text; "Last updated" date | company details still `TEMP`; 14 December 2026 | Fixed once §1 is done; change the date when the text changes |

## 1f. Contact page `/contact`: edit `src/lib/contact-texts.ts`

The address, phone, email and hours on this page are the same ones as the footer (from `src/lib/company.ts`, §1). Only the words below are specific to this page.

| Done | What | Now | Enter / decide |
|---|---|---|---|
| [ ] | `en.about` ("About us" paragraph, marked `TEMP`) | "Lydra Water is software for drinking water and gas suppliers in Pakistan, made in Lahore. We help delivery businesses run their orders, bottles and payments from WhatsApp." | Your real company background (two or three sentences). Remove `TEMP` |
| [ ] | `ur.about` (marked `TEMP`) | my Urdu translation | The Urdu version, checked by a native reader. Remove `TEMP` |
| [ ] | "Made in Lahore" | my guess from your Lahore address | Keep only if true |
| [ ] | Page titles and descriptions (`title`, `description`, both languages), headings, "Already use Lydra? Log in" | my wording | Read and approve; check the Urdu |
| [ ] | The menu tab words: Contact / رابطہ | my wording | Approve |
| [ ] | The "Log in" link goes to `<app URL>/login` | Exists in the app | Confirm |
| [ ] | **No contact form yet** | task W9 | Needs the email service (see §5) |

## 1g. Contact form on `/contact`: environment variables (nothing to edit in the code)

The form is built and tested (a throwaway local mail catcher: messages arrive with the visitor as Reply-To; a bot's hidden-field message sends nothing; a
6th message in 10 minutes is refused; line breaks in the name cannot add mail headers). **It cannot send real mail until you set these on the host**
(copy `.env.example` to `.env.local` to try it on your own computer; never commit `.env.local`). Until then the visitor sees "The message could not be
sent right now" and the server log says why.

| Done | Variable | What to enter |
|---|---|---|
| [ ] | `SMTP_HOST`, `SMTP_PORT` (587), `SMTP_SECURE` (`true` only for port 465) | The outgoing mail server of your email provider (for example the one that hosts `support@lydrawater.com`) |
| [ ] | `SMTP_USER`, `SMTP_PASS` | The mailbox login for sending (an app password, not your personal one) |
| [ ] | `CONTACT_TO` | The mailbox that receives the messages, for example `support@lydrawater.com` |
| [ ] | `CONTACT_FROM` | The sender your mail server allows, for example `Lydra Water website <no-reply@lydrawater.com>` |
| [ ] | Send **one real test message** through the live form after you set them | Check it arrives and that Reply goes to the visitor |
| [ ] | Decide how long you keep contact messages in the support mailbox | The privacy policy says only that the website does not keep a copy |
| [ ] | Rate limit (5 messages per 10 minutes per visitor) is counted in the server's memory | Fine for one server. If the host runs several copies, or the form is abused, move it to a shared store or a Cloudflare rule |
| [ ] | The form's words (labels, messages, Urdu) | `src/lib/contact-texts.ts`; approve them and have a native reader check the Urdu |

## 1h. Features page `/features`: edit `src/lib/features-texts.ts`

Eight cards, written from the product's own docs (`project_description.md`, `docs/features/*.md`). **Read each one and approve it: a claim that is not true of the
product must not stay.** Left out on purpose: "automated order confirmations" to customers (the only message Lydra sends is the monthly bill) and
"Coexistence mode".

| Done | Card | What it claims | Where it comes from / what to check |
|---|---|---|---|
| [ ] | Orders from WhatsApp | Connect your own WhatsApp Business number through Meta's sign-up window; text and voice-note orders; unclear ones wait in a Review inbox; a customer's change request needs your approval | whatsapp-connect, parsing, review docs. Built; a live test with a real number is still on your checklist |
| [ ] | Orders and deliveries | To-send list, mark as sent, the bill opens in WhatsApp ready to send (you press Send), walk-in counter sales | orders, home docs. Note: Lydra does not send the bill itself |
| [ ] | Customers and areas | Profile with order history, area, delivery location (shared pin or address) opening in Maps, Excel import | customers docs |
| [ ] | Payments and dues | Record payments, dues month by month, customer statement as a PDF | collections, documents docs |
| [ ] | Bottles and deposits | Bottles / cylinders held per product, deposit (zamanat) register | bottle-ledger docs |
| [ ] | Products and prices | Catalog with prices, special prices per customer (% off, amount off, extra, fixed) | products, deals docs |
| [ ] | Receipts and reports | Receipts for 58 mm / 80 mm rolls and A4, bill as a picture, sales report with charts, PDF | documents, reports docs. Printing on real printers is a phone/printer check not done here |
| [ ] | Made for your phone | Installable app, English / Roman Urdu / Urdu, orders saved offline and sent later | pwa, language docs. **Real-phone checks of the offline mode are still on your checklist**: remove this card's offline sentence if you have not tested it |
| [ ] | "Coexistence" (keep using the WhatsApp Business app on the same number) | Not on the page | The code supports it; the docs say one live test with a real number is still needed. Add a card only after you have tried it |
| [ ] | Urdu text of every card, the intro, title and description | my translation | Have a native reader check it |
| [ ] | Home page point "Orders and deliveries" | changed to "open the customer's bill in WhatsApp, ready to send" (it said "send the bill") | Matches the product; approve as part of §1b |

## 1i. Pricing page `/pricing`: edit `src/lib/pricing-texts.ts`

One plan, because the product has no tiers (it has a trial, then a paid subscription). It is linked from the footer, not the menu bar (the bar is full).

| Done | What | Now | Enter / decide |
|---|---|---|---|
| [ ] | **The price** (`price`, marked `TEMP`, both languages) | "TEMP Rs 0,000 per month" | Your real price and period. Delete `TEMP` |
| [ ] | **One plan or several tiers?** | One plan | If you want tiers (for example by number of customers or orders), tell me what separates them; the product itself does not limit anything by tier today |
| [ ] | The free trial sentence (`trial`, marked `TEMP`) | "Start with a free trial. We tell you how long it is when you sign up." | The real trial offer. The product can give 7, 14 or 30 days. Delete `TEMP` |
| [ ] | "You pay Lydra directly, and we record your payment. There is no online payment on this website." | From the product's manual, cash-first billing | Confirm; update if you add online payment |
| [ ] | The three "included" lines (every feature, three languages, support by email) | My wording | Approve |
| [ ] | Terms §6 now says the fee is "agreed when you sign up (see the Pricing page)" | My wording | Make the Terms and this page say the same thing |
| [ ] | **The WhatsApp cost part**, written from Meta's own pricing page (read 14 December 2026) | Customer messages free; 1,000 free service messages per phone number per month; then a per-message charge and a payment method needed; templates charged per message by country; Lydra's only message is the monthly bill, a plain message inside the 24-hour window | **Re-check Meta's page the day you publish and update the "Checked on" date.** Meta's two pages disagreed in places (one says the 1 October 2026 changes are in effect, another still says "upcoming"), and it announced rate changes from 1 January 2027. I could not confirm who is billed in every set-up; the page says Meta bills the business that owns the number, which matches how your vendors connect their own number |
| [ ] | Your brief said "1,000 free service **conversations** per month" | That was Meta's older model. The page says 1,000 service **messages**, per phone number, as Meta states it now | Nothing to do unless you want other wording |
| [ ] | Urdu text of the whole page | my translation | Have a native reader check it |

## 1j. Meta tag and hosting: see `DEPLOY.md`

The tag and the deploy notes are written and tested (the tag appears on every page when `NEXT_PUBLIC_META_DOMAIN_VERIFICATION` is set **when the site is built**, once, inside
`<head>`; nothing appears when it is empty). Nothing here has been tried on a real host or with Meta.

| Done | What | Enter / decide |
|---|---|---|
| [ ] | **The Meta tag value** | In Meta Business Settings, Domains, add `lydrawater.com`, choose the Meta-tag method, copy the `content` value, set `NEXT_PUBLIC_META_DOMAIN_VERIFICATION` on the host, **build / deploy again**, then press Verify. (Or use the DNS TXT record in Cloudflare and leave the variable empty) |
| [ ] | **Where the site runs** | It needs a Node 24 server (the contact form is a server action). Vercel is the easiest; any Node 24 host works. Cloudflare Pages / Workers would need an adapter I have not tried. Tell me your choice and I will write the exact steps |
| [ ] | `NEXT_PUBLIC_SITE_URL=https://lydrawater.com` and `NEXT_PUBLIC_APP_URL=https://app.lydrawater.com` | Set both on the host (both are read at build time) |
| [ ] | The mail settings from §1g | Set them on the host (read at run time) |
| [ ] | Cloudflare: SSL/TLS mode **Full (strict)**, `www` redirected to the bare domain, "Always Use HTTPS" | Set in Cloudflare; the checks are at the bottom of `DEPLOY.md` |
| [ ] | The build machine must reach Google Fonts | If your host blocks it, tell me and I will self-host the two fonts |
| [ ] | Run the "After the first deploy: check" list in `DEPLOY.md` | One real contact message, the footer against your certificate, no `TEMP` left |

## 1k. Design: assumptions I made for D1 (you did not answer the four questions)

Change any of these and tell me; the palette lives in `src/app/globals.css` and `node scripts/check-contrast.mjs` checks it after a change.

| Done | Question | What I assumed | Enter / decide |
|---|---|---|---|
| [ ] | Brand colours | A water-blue palette: deep navy ink, azure primary, a soft sky wash at the top of the page, aqua highlights, tinted glass (bar and lens) | Your real brand colours, if you have them (hex or a logo to take them from) |
| [ ] | The feel | Premium and calm: tight bold headings, lots of white space, soft shadows, pill buttons | "Bold and modern" or "friendly and local" would change the type, the shapes and the motion; send one or two sites you like |
| [ ] | Logo | **None.** The site shows no logo anywhere yet (there is no header). D2 adds a simple wordmark | Your logo (SVG or PNG), or approve a wordmark |
| [ ] | Favicon and social-share image | Next's default favicon, no share image | Needs the logo; I will make both from it |
| [ ] | Product pictures for the hero | D2 draws a phone showing a WhatsApp order becoming an order card in CSS / SVG | Real app screenshots are more credible for Meta; send them if you want them used |
| [ ] | Urdu look | Same palette; Nastaliq with neutral letter-spacing and tall lines | A native reader's opinion on the Urdu pages |

## 1l. Home hero (D2): stand-ins to replace or approve

| Done | What | Now | Enter / decide |
|---|---|---|---|
| [ ] | **The wordmark** (a water drop and "Lydra Water", in the header of every page) | A stand-in I drew: `src/components/wordmark.tsx` | Your logo: replace the body of that one component (and the favicon / share image, §1k). If you like the drop, say so and I keep it |
| [ ] | The drawn phone: sample customer "Ahmed Khan", the message "Assalam o alaikum, 2 bottle 19 litre bhej do", "Gulberg, Block C", and the order card "New order / From WhatsApp / 19 Litre Bottle x 2 / Refill, Gulberg / To send" (`visual` in `src/lib/home-texts.ts`, both languages) | Invented sample text, shaped like the product's real order card (customer, product and count, area, status, "from WhatsApp") | Approve it as an example, change the sample, or send a real screenshot to use instead |
| [ ] | The small label above the headline: "For water and LPG sellers" (`eyebrow`) | my wording | Approve; check the Urdu |
| [ ] | The four points under the hero | unchanged from W4 (see §1b) | as in §1b |
| [ ] | **New in D3: "How it works"** (three steps: a customer messages you, Lydra makes the order, you deliver and get paid) and the closing banner ("Ready to put your orders in one place?", Get started, Contact us); `how` and `cta` in `src/lib/home-texts.ts`, both languages | Written from what the product does; the steps follow the real flow (WhatsApp message, order list with unclear ones held for checking, mark sent, record payment, dues and bottles out) | Read and approve; check the Urdu |

## 2. Site address: environment variable `NEXT_PUBLIC_SITE_URL`

| Done | What | Now | Enter |
|---|---|---|---|
| [ ] | `NEXT_PUBLIC_SITE_URL` | not set, so canonical links, the sitemap and Open Graph use `http://localhost:3000` | `https://lydrawater.com` in the host's environment settings (and in `.env.local` to test) |

## 3. Wording to approve: edit `TEXTS` in `src/lib/i18n.ts`

| Done | What | Note |
|---|---|---|
| [ ] | English `title` and `description` | Written by me from the project description. Replace with the app description you submitted to Meta (task W4 needs it word for word) |
| [ ] | Urdu `title`, `description` and the footer labels | My translation. Have a native Urdu reader check it |

## 4. Decisions still open

| Done | Question | Current choice |
|---|---|---|
| [ ] | Footer details in Urdu | The company details stay in English on both language versions; only the labels (Address, Phone, Email, Support hours) are translated, so they match the registration documents |
| [ ] | Show the SECP / NTN registration number in the footer | Not shown |
| [ ] | Legal pages in Urdu as well as English | Not decided (English only is safer) |

## 5. Not made yet

| Done | What | Where it comes in |
|---|---|---|
| [ ] | Favicon (Next's default now) and a social-share image | Needs a logo from you |
| [ ] | Meta domain-verification tag value | built in W12: see §1j |
| [x] | Email service for the contact form | built in W9: see §1g (the owner only sets the mail variables) |
| [ ] | Pricing tiers and prices | `tasks/W11_pricing.md` |
