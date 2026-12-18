import { AppIcon, type IconPath } from '@/components/icons/app-icon';
import { cn } from '@/lib/utils';
import type { Lang } from '@/lib/i18n';

type Point = { title: string; body: string; icon?: IconPath };

/** The home page's points and the Features page, as a grid of cards: an optional icon, a title (an `h2`) and a sentence. */
export function Points({ items, className }: { items: readonly Point[]; lang?: Lang; className?: string }) {
  return (
    <ul className={cn('grid gap-5 sm:grid-cols-2', className)}>
      {items.map((point) => (
        <li key={point.title} className="surface reveal p-6 transition-[border-color,box-shadow] duration-200 hover:border-primary/40 sm:p-7">
          {point.icon && (
            <span aria-hidden className="mb-4 grid size-10 place-items-center rounded-lg bg-accent text-primary ring-1 ring-primary/15">
              <AppIcon name={point.icon} size={22} />
            </span>
          )}
          <h2 className="text-xl font-bold tracking-tight">{point.title}</h2>
          <p className="mt-2 text-[0.95rem] leading-7 text-muted-foreground">{point.body}</p>
        </li>
      ))}
    </ul>
  );
}
