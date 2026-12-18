import { cn } from '@/lib/utils';

/** The wrapper of every page: one `<main>`, a readable column, the one `h1`. The footer sits below it and holds the room the menu bar needs. */
export function Page({ title, hideTitle, wide, children }: { title: string; hideTitle?: boolean; wide?: boolean; children?: React.ReactNode }) {
  return (
    <main className={cn('mx-auto w-full flex-1 px-5 pb-12 pt-12 md:px-10 xl:px-16', wide ? 'max-w-[120rem]' : 'max-w-3xl')}>
      <h1 className={cn('text-title', hideTitle && 'sr-only')}>{title}</h1>
      {children && <div className="mt-6 space-y-4 text-base leading-7">{children}</div>}
    </main>
  );
}
