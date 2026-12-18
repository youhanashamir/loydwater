'use client';

import { usePathname } from 'next/navigation';
import { otherLang, TEXTS, type Lang } from '@/lib/i18n';
import { otherLangHref } from '@/lib/pages';

/** English / Urdu switch in the header, labelled with the other language's own name. A plain `<a>` (a full page load): `<html lang dir>` and the font change. */
export function LanguageToggle({ lang }: { lang: Lang }) {
  const other = otherLang(lang);
  return (
    <a
      href={otherLangHref(lang, usePathname())}
      hrefLang={other}
      lang={other}
      className="inline-flex h-11 min-w-11 items-center justify-center rounded-full border-2 border-foreground px-4 text-sm font-semibold text-foreground transition-colors hover:bg-foreground hover:text-background focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring active:scale-95"
    >
      {TEXTS[lang].language}
    </a>
  );
}
