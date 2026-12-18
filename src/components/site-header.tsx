import Link from 'next/link';
import { LanguageToggle } from '@/components/language-toggle';
import { NavLinks } from '@/components/nav-links';
import { ThemeToggle } from '@/components/theme-toggle';
import { Wordmark } from '@/components/wordmark';
import { pathFor, TEXTS, type Lang } from '@/lib/i18n';

/** The header of every page: the wordmark, the menu (Home, Features, Contact), and the light / dark and language switches. On a phone the menu is a second row. */
export function SiteHeader({ lang }: { lang: Lang }) {
  const t = TEXTS[lang];
  return (
    <header className="sticky top-0 z-40 border-b bg-background/90 backdrop-blur">
      <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-x-6 gap-y-1 px-5 py-3 md:px-8">
        <Link href={pathFor(lang)} aria-label={t.siteName} className="rounded-md">
          <Wordmark />
        </Link>
        <nav aria-label={t.menuLabel} className="order-last flex w-full items-center gap-1 text-sm font-medium md:order-none md:ms-auto md:w-auto md:text-[0.95rem]">
          <NavLinks lang={lang} />
        </nav>
        <div className="flex items-center gap-2">
          <ThemeToggle label={t.theme} />
          <LanguageToggle lang={lang} />
        </div>
      </div>
    </header>
  );
}
