'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { pathFor, TEXTS, type Lang } from '@/lib/i18n';
import { cn } from '@/lib/utils';

/** The menu: Home, Features, Contact. The link of the page the visitor is on is marked (`aria-current`). */
export function NavLinks({ lang }: { lang: Lang }) {
  const t = TEXTS[lang];
  // the page without its language: '' is Home (on first load `pathname` is the internal `/en/...`, after a navigation the plain one)
  const page = usePathname().replace(/^\/(ur|en)(?=\/|$)/, '').replace(/\/$/, '');
  const links = [
    ['', t.home],
    ['/features', t.features],
    ['/contact', t.contact],
  ] as const;
  return (
    <>
      {links.map(([path, label]) => {
        const current = page === path;
        return (
          <Link
            key={path}
            href={pathFor(lang, path)}
            aria-current={current ? 'page' : undefined}
            className={cn(
              'rounded-lg px-3 py-2 transition-colors hover:bg-secondary hover:text-foreground',
              current ? 'bg-secondary text-foreground' : 'text-muted-foreground',
            )}
          >
            {label}
          </Link>
        );
      })}
    </>
  );
}
