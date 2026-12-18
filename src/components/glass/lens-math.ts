// Lens geometry, pure and import-free. Physical coordinates: `rect.left` is the track's LEFT edge in
// both directions, so Urdu mirrors only because option 0 sits on the right (`dir = 'rtl'`) (P3-Q10).
// `index` is the option's order in the list, not its screen slot.

export type Dir = 'ltr' | 'rtl';
export type TrackRect = { left: number; width: number };
export type LensRect = { left: number; width: number; scale: number }; // left is relative to the track

export const LENS_INSET = 2; // px, a settled lens sits this far inside its option
export const LENS_OUT = 10; // px, a held lens at either end comes out past the control's border by this (`--glass-bleed` must be at least `pad + this`)
export const LENS_MIN = 90; // px, a settled pill is at least this wide (up to 1.25 options)
export const LENS_SCALE = 1.24; // pressed lens height

const slotOf = (index: number, count: number, dir: Dir) => (dir === 'rtl' ? count - 1 - index : index);

/** `x` held inside the track (a drag past either end). */
export const clampToTrack = (x: number, rect: TrackRect) => Math.min(Math.max(x, rect.left), rect.left + rect.width);

/** The option under the finger at page x; a drag past an end lands on the end option. */
export function tabAtX(x: number, rect: TrackRect, count: number, dir: Dir): number {
  const slot = Math.min(count - 1, Math.floor(((clampToTrack(x, rect) - rect.left) / rect.width) * count));
  return slotOf(slot, count, dir);
}

/**
 * The lens box for an option, always centred on it, so it lines up with the icon at the ends too. `rect` is the row of
 * options; `pad` is the track's room at each end, which a settled pill wider than its option may use. A held lens may
 * pass the track's ends.
 */
export function lensRect(
  index: number,
  count: number,
  rect: TrackRect,
  { pressed = false, grow = true, pad = 0 }: { pressed?: boolean; grow?: boolean; pad?: number } = {},
  dir: Dir = 'ltr',
): LensRect {
  const slotW = rect.width / count;
  const centre = (slotOf(index, count, dir) + 0.5) * slotW;
  const held = pressed && grow;
  // A narrow option (the phone bar) gets a settled pill wider than itself, as far as the end room allows.
  const flush = slotW - 2 * LENS_INSET;
  const width = held ? slotW + 2 * (pad + LENS_OUT) : Math.max(flush, Math.min(slotW * 1.25, LENS_MIN, flush + 2 * pad));
  return { left: centre - width / 2, width, scale: held ? LENS_SCALE : 1 };
}
