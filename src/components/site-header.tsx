import Link from 'next/link';
import { LanguageToggle } from '@/components/language-toggle';
import { ThemeToggle } from '@/components/theme-toggle';
import { Wordmark } from '@/components/wordmark';
import { pathFor, TEXTS, type Lang } from '@/lib/i18n';

/** A slim header on every page: the wordmark, linking Home, and the light / dark and language switches. The menu itself is the glass bar at the bottom. */
export function SiteHeader({ lang }: { lang: Lang }) {
  return (
    <header className="border-b">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-5 py-3 md:px-8">
        <Link href={pathFor(lang)} aria-label={TEXTS[lang].siteName} className="rounded-md">
          <Wordmark />
        </Link>
        <div className="flex items-center gap-2">
          <ThemeToggle label={TEXTS[lang].theme} />
          <LanguageToggle lang={lang} />
        </div>
      </div>
    </header>
  );
}
