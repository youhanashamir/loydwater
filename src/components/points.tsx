import { AppIcon, type IconPath } from '@/components/icons/app-icon';
import { cn } from '@/lib/utils';
import type { Lang } from '@/lib/i18n';

type Point = { title: string; body: string; icon?: IconPath };

/** The home page's points and the Features page, as a grid of plain cards: an optional icon, a title (an `h2`) and a sentence. */
export function Points({ items, className }: { items: readonly Point[]; lang?: Lang; className?: string }) {
  return (
    <ul className={cn('grid gap-5 sm:grid-cols-2', className)}>
      {items.map((point) => (
        <li key={point.title} className="reveal rounded-2xl border bg-card p-6 transition-shadow hover:shadow-[0_8px_30px_-12px_oklch(0.3_0.06_240/0.2)] sm:p-8">
          {point.icon && (
            <span aria-hidden className="mb-5 grid size-11 place-items-center rounded-xl bg-accent text-primary">
              <AppIcon name={point.icon} size={24} />
            </span>
          )}
          <h2 className="text-heading">{point.title}</h2>
          <p className="mt-3 leading-relaxed text-muted-foreground">{point.body}</p>
        </li>
      ))}
    </ul>
  );
}
