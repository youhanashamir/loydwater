import Link from 'next/link';
import { CompanyDetails } from '@/components/company-details';
import { Wordmark } from '@/components/wordmark';
import { pathFor, TEXTS, type Lang } from '@/lib/i18n';

const LINK = 'inline-block py-1.5 transition-colors hover:text-foreground hover:underline hover:underline-offset-4';

/** The footer of every page, as wide as the header: the brand and the company details, then two link groups. Its bottom padding is the room the menu bar needs. */
export function Footer({ lang }: { lang: Lang }) {
  const t = TEXTS[lang];
  const group = (label: string, links: React.ReactNode) => (
    <nav aria-label={label}>
      <p className="font-semibold text-foreground">{label}</p>
      <ul className="mt-2">{links}</ul>
    </nav>
  );
  return (
    <footer className="dark relative overflow-clip bg-background pb-0 pt-14 text-sm text-muted-foreground">
      <div className="relative mx-auto grid w-full max-w-[120rem] gap-10 px-5 md:px-10 xl:px-16 md:grid-cols-[1.6fr_1fr_1fr]">
        <div>
          <Link href={pathFor(lang)} aria-label={t.siteName} className="inline-block rounded-md text-foreground">
            <Wordmark />
          </Link>
          <div className="mt-5">
            <CompanyDetails lang={lang} />
          </div>
        </div>
        {group(
          t.pages,
          <>
            {(['features', 'pricing', 'contact'] as const).map((page) => (
              <li key={page}>
                <Link href={pathFor(lang, `/${page}`)} className={LINK}>
                  {t[page]}
                </Link>
              </li>
            ))}
          </>,
        )}
        {group(
          t.legal,
          // Plain links: the legal pages are English only, so they sit in the other `<html lang>`: a full page load, as the language tab.
          <>
            {([['privacy-policy', t.privacy], ['terms', t.terms], ['data-deletion', t.deletion]] as const).map(([path, label]) => (
              <li key={path}>
                <a href={pathFor('en', `/${path}`)} className={LINK}>
                  {label}
                </a>
              </li>
            ))}
          </>,
        )}
      </div>
      {/* the giant outlined brand name: decoration only, in the flow with room under it, so the menu bar floats below it and never covers it */}
      <div
        aria-hidden
        dir="ltr"
        className="reveal select-none px-5 pb-32 pt-16 text-center text-[clamp(7rem,30vw,21rem)] font-bold uppercase leading-[0.8] text-transparent [-webkit-text-stroke:2px_color-mix(in_oklch,var(--primary)_45%,transparent)]"
        style={{ fontFamily: 'var(--font-barlow), sans-serif' }}
      >
        Lydra
      </div>
    </footer>
  );
}
