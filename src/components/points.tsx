import { AppIcon, type IconPath } from '@/components/icons/app-icon';
import { cn } from '@/lib/utils';
import type { Lang } from '@/lib/i18n';

type Point = { title: string; body: string; icon?: IconPath };

/** The home page's points and the Features page, as a numbered editorial list: a number, a poster title and a sentence on each row, ruled with hairlines. Each title is an `h2`. A row with an `icon` shows it in a ring at the end. */
export function Points({ items, lang, className }: { items: readonly Point[]; lang: Lang; className?: string }) {
  const number = new Intl.NumberFormat(lang === 'ur' ? 'ur-PK' : 'en', { minimumIntegerDigits: 2, useGrouping: false });
  const withIcon = items.some((p) => p.icon);
  return (
    <ol className={cn('border-t-2 border-foreground', className)}>
      {items.map((point, i) => (
        <li
          key={point.title}
          className={cn(
            'reveal group relative grid items-center gap-x-10 gap-y-3 border-b-2 border-foreground py-8 md:grid-cols-[4rem_1fr_1.05fr]',
            withIcon && 'md:grid-cols-[4rem_1fr_1.05fr_auto]',
            'before:absolute before:inset-y-[-2px] before:-start-4 before:w-1.5 before:bg-primary before:opacity-0 before:transition-opacity group-hover:before:opacity-100',
          )}
        >
          <span aria-hidden className="font-mono text-xs tracking-widest text-muted-foreground">
            {number.format(i + 1)}
          </span>
          <h2 className="font-display text-[clamp(1.9rem,1.2rem+2.4vw,3.1rem)] font-bold leading-[0.98] transition-transform duration-300 motion-safe:group-hover:translate-x-2 motion-safe:rtl:group-hover:-translate-x-2">{point.title}</h2>
          <p className="leading-relaxed text-muted-foreground">{point.body}</p>
          {point.icon && (
            <span aria-hidden className="hidden size-14 place-items-center rounded-full border-2 border-foreground text-foreground transition-colors group-hover:bg-foreground group-hover:text-background md:grid">
              <AppIcon name={point.icon} size={26} />
            </span>
          )}
        </li>
      ))}
    </ol>
  );
}
