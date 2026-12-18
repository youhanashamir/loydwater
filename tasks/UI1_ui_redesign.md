# UI1: the UI redesign (poster type, water motifs, theme switch, motion)

Done in one pass on top of D1 to D6, on the owner's request: "make the good and better UI of this website and no other changes, only the UI changes".
Status: **done** (2026-12-14), **not committed** (the owner said not to push). Git branch at the time: `main` (the notes' rule 11 says `lydrawaterwebsite`: check before committing).
Design sources: `design/` (mockup HTML in `design/src/`, images in `design/v2/` and `design/impl/`). It is **excluded locally** via `.git/info/exclude` (not `.gitignore`, so no tracked file changed), so it is never pushed.

## Rules this task kept
UI only: no words changed (the single new text field is `accent`, which names which headline words fill with water; one new UI label `theme`), no routes, form logic, SEO or metadata changed,
no new package (the new fonts come through `next/font/google`, which is part of Next). `check-contrast.mjs` passes after the new palette. Reduced motion and `html.lite` switch every animation off.

## The idea
Water as the whole identity, not a template: capital condensed "poster" headings, a headline whose key words are letters **filled with water** up to a moving wave line,
a drawn 19 L bottle with a paper **receipt** for the order, ripple lines in the background, a depth-gauge feel, and a deep-water closing banner and footer.
No glow blobs, no gradient text, no card grid.

## What changed

| Area | Change |
|---|---|
| Fonts (`app/[lang]/layout.tsx`) | Added **Barlow Condensed** 600/700/800 (`--font-barlow`, the headings) and **Geist Mono** (`--font-geist-mono`, small labels). Geist and Noto Nastaliq Urdu unchanged. Set on `<body>`. `<html>` got `data-scroll-behavior="smooth"` (Next asks for it when `scroll-behavior: smooth` is on) |
| Palette (`globals.css`) | New light + dark tokens (paper-white water and ink navy / abyss navy and mint). `--primary` is cobalt (light) and mint (dark); `--aqua` is the water colour; new `--wave` (a data-URI wave tile in the water colour, one per theme). All plain `oklch()` so `scripts/check-contrast.mjs` still reads them: **all pairs pass WCAG AA**. The sky-wash body gradient and the hero blobs (`.hero-bg`) are gone |
| Type | `text-display` / `text-title` / `text-heading` are now larger, set in the display face in **capitals** (`.text-display, .text-title, .text-heading, .font-display`). `text-display` scales up to 7rem on wide screens. **Urdu** overrides: no capitals, the Nastaliq font, smaller sizes (`html[lang='ur']` rules) |
| Liquid letters (`.liq`) | Outline text with a two-layer fill (a wave tile on a block); `box-decoration-break: clone` so every wrapped line fills on its own. Used for the headline words named by `home-texts.ts` `accent` (`water and LPG` / the Urdu phrase). Urdu has no outline (a stroke breaks joined letters) and a faint full-letter layer under the water so the dots and marks stay visible |
| `components/contours.tsx` (new) | The hero's ripple lines: 34 wavy lines bending around the bottle, computed at build time (plain maths, no script). Mirrors in RTL (`rtl` prop) |
| `components/hero-art.tsx` (new; **replaces `hero-phone.tsx`, deleted**) | The bottle (SVG: water, wave, caustics filter, bubbles, "19 L"), the customer's chat bubbles and the order **receipt** (torn edge, "TO SEND" stamp), joined by a dotted line. Words from `HOME_TEXTS.visual`. It is drawn on a 560 x 720 board and **every size is a share of the board's width (`cqw`, container query units)**, so it scales as one piece from a phone to a wide screen. Bubbles and receipt keep fixed paper / ink colours in both themes |
| `components/points.tsx` | Now a **numbered editorial list** (a number, a poster title, a sentence, hairlines) for both Home and Features. **It needs a `lang` prop** (the numbers use `Intl.NumberFormat`: Urdu digits in Urdu). A row with an `icon` (Features) shows it in a ring at the end |
| Home (`app/[lang]/page.tsx`) | New hero (label, headline with liquid words, intro, round-arrow Get started + Login, `HeroArt`), the points list, a giant "How it works" heading and three numbered steps joined by a **wavy dotted flow line**, then the closing banner |
| `components/cta-band.tsx` | A deep-water panel. It carries the **`dark` class, so it always uses the dark palette**, in light mode too (see the gotcha). A big round Get started button with a pulsing ring, and Contact us. A blotchy "caustics" pattern was tried and **removed on the owner's request**: the panel is plain deep blue |
| `components/footer.tsx` | Also always dark (`dark` class). The giant outlined **LYDRA** is now in the flow with `pb-32` under it, so the floating menu bar sits below it and never covers it (it used to be absolutely positioned and half hidden) |
| `components/wordmark.tsx` | A solid drop in `--primary` (no gradient), same API |
| `components/site-header.tsx`, `components/theme-toggle.tsx` (new) | The header has the wordmark and, at the end, the **light / dark switch** |
| Pricing, Contact pages | The key cards have a 2px ink border and a hard offset shadow (`shadow-[6px_6px_0_var(--foreground)]`); the Pricing glow blob was removed; the Meta-costs panel has a dashed border |
| Container | Wide pages use `max-w-[120rem]` (was `max-w-6xl`) with `px-5 md:px-10 xl:px-16`, in `page.tsx` (Home), `components/page.tsx` (`wide`), the header and the footer. The owner did not want the empty bands left and right. Narrow reading pages (Pricing, the legal pages) keep `max-w-3xl` on purpose |
| `lib/i18n.ts` | New text `theme` (the switch's label): English "Switch between light and dark mode", Urdu "روشن اور تاریک موڈ بدلیں" (my translation: have it checked) |
| `lib/home-texts.ts` | New field `accent` (type updated) |

## The theme switch
- The root layout's script now reads `localStorage['theme']` (`'light'` / `'dark'`); with nothing saved it follows the system setting as before. Set before first paint, wrapped in try/catch (private mode).
- `ThemeToggle` (client) flips `html.dark` and saves the choice. **Which icon shows is CSS (`dark:`), not state**, so the server and client HTML always match (no hydration mismatch).
- It adds `theme-anim` to `<html>` for 500 ms: a global colour-transition rule fades the change.
- It lives in the header, **not in the glass bar**, because owner rule 3 fixes the bar's tabs. Say so if it should be a bar tab.

## The language switch (added 2026-12-15)
In the header after the theme switch (`components/language-toggle.tsx`), labelled with the other language's name. A plain `<a>` (full page load). The glass bar's language tab was **removed** on the owner's request (the bar is Home, Features, Contact), so this is the only switch; its target is `otherLangHref` (`lib/pages.ts`): same page if it has a copy in the other language, else that language's Home. In Urdu the header mirrors, so it sits left of the theme switch.

## Motion (all in the last blocks of `globals.css`)
Smooth scrolling; the page-load rise on the hero text (`hero-rise` with staggered `--d`); the bottle floats (`bottle-float`) and its bubbles rise (`bubble`); the wave inside the bottle slides (`wave-move`); the liquid letters flow (`liq-flow`, `liq-flow-ur` for Urdu); the ripple lines drift (`contour-drift`); the CTA button pulses (`pulse-ring`); feature row titles slide on hover (`group-hover`); the footer word reveals on scroll (`reveal`).
**The "How it works" line draws itself on scroll**: the dotted path is masked by the same path drawn thick and solid (`#flow-mask`, `pathLength=1`); a scroll-driven animation (`view-timeline: --flow` on `.flow-wrap`, `animation-timeline: --flow` on `.flow-mask`) moves its `stroke-dashoffset` from 1 to 0. Verified: the offset read 0.92, 0.59 and 0.15 at three scroll positions. Without scroll-driven animation, with reduced motion or on `html.lite`, the whole line just shows.
Everything sits in `@media (prefers-reduced-motion: no-preference)` and `:root:not(.lite)` (and `@supports (animation-timeline: view())` for the scroll one).

## Gotchas learned
- **A `dark` class on any element re-themes everything inside it** (the tokens are redefined in `.dark {}`), so the footer and the closing banner are dark in both modes with no extra colours. Do not put a theme-dependent switch inside them.
- **`:root:not(.lite) html[...] .x` can never match** (`html` is the root, not a descendant). The Urdu liquid rule is `:root:not(.lite)[lang='ur'] .liq`. This was a real bug here.
- **`hero-rise` owns `transform`**, so nothing else that animates `transform` may sit on the same element (the receipt has `rotate-3`, which is the separate `rotate` property, and no float animation for that reason).
- The `Points` heading hover uses `translate-x-2` and, in RTL, `rtl:group-hover:-translate-x-2`.
- Dead CSS left in `globals.css`: `.hero-rings` and its keyframes are no longer used by any component. Delete when convenient.
- Headings are capitals now, **including the legal pages' section titles** ("1. INFORMATION WE COLLECT"): intended, but easy to be surprised by.
- A browser extension (Chrome's `cz-shortcut-listen` on `<body>`) triggers a React "hydration mismatch" warning and the dev overlay's "1 Issue" badge. It is not from the code.
- **Testing**: headless Chrome will not go narrower than about 500 px, so a `--window-size=390` screenshot is really a 500 px layout cropped. Use **iframes of the real width** on a local test page instead (`design/src/phones*.html`). Headless Chrome's virtual time also leaves the one-time `hero-rise` pieces (second bubble, receipt) unplayed in screenshots: check them in a real browser. Headless Chrome follows the OS theme; to see light mode in a real tab, remove the `dark` class by script (or use the new switch).
- The mockups use **Bahnschrift** and **Cascadia Mono** (Windows fonts) and exist only in `design/`; the site uses Barlow Condensed and Geist Mono.

## Checked
`pnpm exec tsc --noEmit` and `pnpm exec eslint src` clean after every step; `node scripts/check-contrast.mjs` all pass. In a real browser (dev server): Home in English dark, English light and Urdu light; Features, Pricing and Contact in English dark; phone widths 390 and 320 through iframes for Home (English and Urdu), Features, Pricing, Contact, Privacy, Terms and Urdu Features (no sideways overflow, headline wraps, rows stack); the legal pages read well; the switch toggles, survives navigation and toggles back; every animation reports running (`getComputedStyle(...).animationName`, including `liq-flow-ur` on `/ur`); the scroll-drawn line progresses with scroll; the footer wordmark is fully visible with the bar below it.

## Not checked (do these before relying on it)
`pnpm build` (production build); Lighthouse (the D6 scores were measured on the old look: re-run them, the new fonts, the SVG filter in the bottle and the animations can move performance); `scripts/layout-audit.js` and `scripts/rendered-contrast-audit.js` on the new look (the text contrast of the fixed ink-on-paper bubbles and receipt in particular); Urdu on Pricing, Contact and the legal pages; the theme fade and the motion on a real phone; light mode at phone width; the Urdu theme label's wording; Safari / Firefox (container query units, `animation-timeline`, `rtl:` variants).

## Open for the owner
- The closing banner is a rounded panel inside the column, not full-width as in the mockup (full width needs a layout change).
- Pricing and the legal pages are still a narrow column (kept for reading).
- `image.png` in the repo root is a stray screenshot (untracked) and `AGENTS.md` is Next's generated file (untracked): neither should be committed.
- Nothing is committed. The owner said not to push anything.
