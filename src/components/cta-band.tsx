import Link from 'next/link';
import { buttonVariants } from '@/components/ui/button';
import { pathFor, type Lang } from '@/lib/i18n';
import { cn } from '@/lib/utils';

/**
 * The closing banner of a page: the heading, a Get started button and a Contact us link, both to the website's Contact page.
 * Its words are `cta` in `lib/home-texts.ts`.
 */
export function CtaBand({ lang, heading, primary, secondary, className }: { lang: Lang; heading: string; primary: string; secondary: string; className?: string }) {
  return (
    <section className={cn('reveal mt-24 rounded-3xl bg-secondary px-6 py-14 text-center sm:px-14', className)}>
      <h2 className="mx-auto max-w-2xl text-balance text-title">{heading}</h2>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <Link href={pathFor(lang, '/contact')} className={buttonVariants({ size: 'xl' })}>
          {primary}
        </Link>
        <Link href={pathFor(lang, '/contact')} className={buttonVariants({ variant: 'outline', size: 'xl' })}>
          {secondary}
        </Link>
      </div>
    </section>
  );
}
