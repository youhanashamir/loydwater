import Link from 'next/link';
import { LanguageToggle } from '@/components/language-toggle';
import { ThemeToggle } from '@/components/theme-toggle';
import { Wordmark } from '@/components/wordmark';
import { pathFor, TEXTS, type Lang } from '@/lib/i18n';

/** A slim header on every page: the wordmark, linking Home, and the light / dark and language switches. The menu itself is the glass bar at the bottom. */
export function SiteHeader({ lang }: { lang: Lang }) {
  return (
    <header className="relative mx-auto flex w-full items-center justify-between max-w-[120rem] px-5 pt-6 md:px-10 xl:px-16">
      <Link href={pathFor(lang)} aria-label={TEXTS[lang].siteName} className="rounded-md">
        <Wordmark />
      </Link>
      <div className="flex items-center gap-3">
        <ThemeToggle label={TEXTS[lang].theme} />
        <LanguageToggle lang={lang} />
      </div>
    </header>
  );
}
