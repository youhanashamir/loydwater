'use client';

import type { RefObject } from 'react';
import Link from 'next/link';
import { useRouter, usePathname } from 'next/navigation';
import { COLLAPSE_FADE as FADE, COLLAPSE_MOVE as MOVE, useScrollCollapse } from '@/hooks/use-scroll-collapse';
import { LensIcon } from '@/components/glass/lens-icon';
import { useLens } from '@/components/glass/use-lens';
import type { IconName } from '@/components/icons/icon-paths';
import { isRtl, pathFor, TEXTS, type Lang } from '@/lib/i18n';
import { cn } from '@/lib/utils';

// The collapsed pill is the 70 px bar scaled by 40 / 70 = 0.5714 (`scale-[0.5714]`, and the overlay button's width): transform only, never width / bottom.
// The client's bar spans a phone; here it stays at most 20rem (`max-w-80`, also in the pill's width below) and centred.

/**
 * The website's menu: the client app's glass bottom bar (shared lens, collapse on scroll), same on phone and desktop.
 * Tabs are real links; a touch slides the lens and the page changes on lift, a key press goes through the link itself.
 * The lens rests on the tab of the page the visitor is on (Home for a page that has no tab, such as the legal pages). The language switch is in the header.
 */
export function BottomBar({ lang }: { lang: Lang }) {
  const t = TEXTS[lang];
  const router = useRouter();
  const pathname = usePathname();
  const rtl = isRtl(lang);
  // The page without its language: '' is Home. On first load `pathname` is the internal `/en/...`, after a navigation it is the plain one.
  const page = pathname.replace(/^\/(ur|en)(?=\/|$)/, '').replace(/\/$/, '');
  const tabs: { id: string; icon: IconName; label: string; href: string; page: string }[] = [
    { id: 'home', icon: 'house-line', label: t.home, href: pathFor(lang), page: '' },
    { id: 'features', icon: 'squares-four', label: t.features, href: pathFor(lang, '/features'), page: '/features' },
    { id: 'contact', icon: 'envelope-simple', label: t.contact, href: pathFor(lang, '/contact'), page: '/contact' },
  ];
  const current = tabs.findIndex((x) => x.page === page); // -1: a page with no tab
  const { trackRef, lensRef, active, trackProps } = useLens({
    count: tabs.length,
    pad: 12, // matches `px-3` on the nav
    value: Math.max(current, 0),
    dir: rtl ? 'rtl' : 'ltr',
    onCommit: (i) => router.push(tabs[i].href),
    timed: true, // the most used lens: it decides whether this phone is too slow
  });
  const { expand } = useScrollCollapse({ resetKey: pathname, targetRef: trackRef });

  return (
    <>
      <nav
        ref={trackRef}
        aria-label={t.menuLabel}
        data-bottom-bar
        dir={rtl ? 'rtl' : 'ltr'}
        {...trackProps}
        onFocusCapture={(e) => e.target.matches(':focus-visible') && expand()} // keyboard focus brings the full bar back
        // A pointer tap was already handled on lift by the lens: stop the link from acting twice. Keyboard clicks (detail 0) pass.
        onClickCapture={(e) => {
          if (e.detail === 0) return;
          e.preventDefault();
          e.stopPropagation();
        }}
        className={cn(
          'glass group peer fixed inset-x-3.5 bottom-[calc(25px+env(safe-area-inset-bottom))] z-40 mx-auto flex h-[70px] max-w-80 select-none rounded-full px-3 [--glass-bleed:22px] [-webkit-touch-callout:none]',
          `origin-bottom ${MOVE}`,
          'data-[collapsed]:scale-[0.5714]',
        )}
      >
        <div ref={lensRef as RefObject<HTMLDivElement>} aria-hidden className={cn('glass-flat-lens absolute bottom-1 left-0 top-1 rounded-full', FADE, 'group-data-[collapsed]:opacity-0')} />
        <div className="glass-content">
          {tabs.map(({ id, icon, label, href }, i) => {
            const props = {
              href,
              draggable: false,
              'data-under': i === active || undefined, // the tab under the lens, live while sliding
              'aria-current': i === current ? ('page' as const) : undefined,
              onKeyDown: (e: React.KeyboardEvent<HTMLAnchorElement>) => e.key === ' ' && (e.preventDefault(), e.currentTarget.click()), // Space on a link, as on a button
              className: 'relative z-10 flex min-w-0 flex-1 flex-col items-center justify-center gap-0.5 rounded-full px-0.5 text-[11px] font-medium leading-tight text-foreground outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring',
            };
            const body = (
              <>
                {/* 20 px on screen when collapsed (the pill is 0.5714 scale), nudged down: the label is gone, so the icon is centred */}
                <LensIcon icon={icon} size={24} under={i === active} className={cn(MOVE, 'group-data-[collapsed]:translate-y-[7px] group-data-[collapsed]:scale-[1.46]')} />
                <span className={cn('max-w-full whitespace-nowrap', FADE, 'group-data-[collapsed]:opacity-0')}>{label}</span>
              </>
            );
            return (
              <Link key={id} {...props}>
                {body}
              </Link>
            );
          })}
        </div>
      </nav>
      <button
        type="button"
        aria-expanded={false}
        aria-label={t.showMenu}
        data-bar-pill
        onClick={(e) => {
          expand(); // a tap only expands, it never opens a page
          if (e.detail === 0) trackRef.current?.querySelector<HTMLElement>('[aria-current]')?.focus(); // keep a keyboard user's place (the button hides)
        }}
        className="fixed hidden peer-data-[collapsed]:block bottom-[calc(25px+env(safe-area-inset-bottom))] left-1/2 z-[41] h-10 w-[calc(min(100%_-_28px,20rem)*0.5714)] -translate-x-1/2 rounded-full outline-none focus-visible:ring-2 focus-visible:ring-ring"
      />
    </>
  );
}
