import { cn } from '@/lib/utils';
import { AppIcon, type IconPath } from '@/components/icons/app-icon';
import { ICON_PATHS, type IconName } from '@/components/icons/icon-paths';

/** True when the icon has a filled drawing. */
export const hasFill = (icon: IconName | IconPath) => 'fill' in (typeof icon === 'string' ? ICON_PATHS[icon] : icon);

/**
 * The one icon of every lens control (bottom bar, segmented control): an outline icon and, when it has a filled drawing, a filled
 * one on top. Which shows is `under` (the option under the lens); while the lens moves, lens-follow.ts clips the two to the lens's
 * shape (the FIRST svg is the outline, the SECOND the filled: keep that order). `fill={false}` = outline only, one svg, nothing
 * changes under the lens. An icon with no filled drawing also stays outline only. Never write this markup in a component again.
 */
export function LensIcon({ icon, size, under, fill = true, className }: { icon: IconName | IconPath; size: number; under: boolean; fill?: boolean; className?: string }) {
  const filled = fill && hasFill(icon);
  return (
    <span className={cn('relative inline-flex shrink-0', className)}>
      <AppIcon name={icon} size={size} className={cn(filled && under && 'opacity-0')} />
      {filled && <AppIcon name={icon} size={size} weight="fill" className={cn('absolute inset-0', !under && 'opacity-0')} />}
    </span>
  );
}
