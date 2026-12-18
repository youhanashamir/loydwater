import type { SVGProps } from 'react';

import { ICON_PATHS, type IconName } from './icon-paths';

export type IconPath = { regular: string; fill?: string };

type Props = Omit<SVGProps<SVGSVGElement>, 'name'> & {
  /** A name from `ICON_PATHS`, or an icon from a page's own path file (`CUSTOMER_ICONS`). */
  name: IconName | IconPath;
  size?: number;
  /** `fill` exists only for the bar icons; any other icon draws regular. */
  weight?: 'regular' | 'fill';
};

/** Decorative by default (`aria-hidden`); colour is `currentColor`. Pass `aria-label` + `aria-hidden={false}` for a standalone icon. */
export function AppIcon({ name, size = 24, weight = 'regular', ...rest }: Props) {
  const paths: IconPath = typeof name === 'string' ? ICON_PATHS[name] : name;
  return (
    <svg width={size} height={size} viewBox="0 0 256 256" fill="currentColor" aria-hidden="true" {...rest}>
      <path d={paths[weight] ?? paths.regular} />
    </svg>
  );
}
