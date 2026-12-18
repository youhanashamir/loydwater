import Link from 'next/link';
import { COMPANY } from '@/lib/company';
import { pathFor, type Lang } from '@/lib/i18n';
import { cn } from '@/lib/utils';

/**
 * The closing banner of a page: a deep-water panel (the `dark` palette, in light mode too) with the heading, a round Get started button (the app) and Contact us.
 * Its words are `cta` in `lib/home-texts.ts`.
 */
export function CtaBand({ lang, heading, primary, secondary, className }: { lang: Lang; heading: string; primary: string; secondary: string; className?: string }) {
  return (
    <section className={cn('dark reveal relative mt-28 overflow-clip rounded-[2rem] bg-[var(--deep)] p-8 text-foreground sm:p-14', className)}>
      <h2 className="relative max-w-3xl text-title">{heading}</h2>
      <div className="relative mt-12 flex flex-wrap items-center gap-8">
        <a
          href={`${COMPANY.appUrl}/signup`}
          className="pulse-ring relative grid size-40 place-items-center rounded-full bg-primary p-4 text-center text-lg font-extrabold leading-tight text-primary-foreground shadow-[0_0_0_14px_oklch(1_0_0/0.08),0_0_0_30px_oklch(1_0_0/0.05)] transition-transform active:scale-95 motion-safe:hover:scale-105"
        >
          <span>
            {primary}
            <svg aria-hidden viewBox="0 0 24 24" className="mx-auto mt-1 size-7 fill-none stroke-current stroke-[2.6] [stroke-linecap:round] [stroke-linejoin:round] rtl:-scale-x-100">
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </span>
        </a>
        <Link href={pathFor(lang, '/contact')} className="link text-lg font-semibold">
          {secondary}
        </Link>
      </div>
    </section>
  );
}
