export type CollapseMode = 'expanded' | 'collapsed';

export const COLLAPSE_DELTA = 28; // px down, in one go, before it collapses (a calm start: a small flick does nothing)
export const EXPAND_DELTA = 16; // px up before it comes back (coming back is quicker than going away)
export const COLLAPSE_FROM_TOP = 80; // px the page must be scrolled before it may collapse
export const TOP_ZONE = 20; // px from the top that always shows the full bar
export const BOTTOM_ZONE = 96; // px from the end: no new collapse here, so it never collapses just to open again
export const FLIP_LOCK_MS = 200; // ignores overscroll bounce right after a flip
export const SETTLE_MS = 140; // at the very end it opens only after the scroll has stopped

export type CollapseInput = {
  scrollY: number;
  lastY: number;
  atTop: boolean;
  atBottom: boolean;
  nearBottom: boolean;
  /** No scroll for SETTLE_MS: a fling that is still arriving at the end is not "reached" yet. */
  settled: boolean;
  canScroll: boolean;
  mode: CollapseMode;
  lastFlipAt: number;
  now: number;
};

/** Collapse rules. Pure: the caller stores `lastY`, and `lastFlipAt` when the result differs from `mode`. */
export function collapseMode(i: CollapseInput): CollapseMode {
  if (!i.canScroll || i.atTop) return 'expanded';
  if (i.atBottom) return i.settled ? 'expanded' : i.mode; // wait until the user has fully arrived
  if (i.scrollY < 0 || i.lastY < 0) return i.mode; // iOS rubber-band: ignore
  if (i.scrollY <= TOP_ZONE) return 'expanded';
  if (i.now - i.lastFlipAt < FLIP_LOCK_MS) return i.mode;
  const delta = i.scrollY - i.lastY;
  if (delta > COLLAPSE_DELTA && i.scrollY > COLLAPSE_FROM_TOP && !i.nearBottom) return 'collapsed';
  if (delta < -EXPAND_DELTA) return 'expanded';
  return i.mode;
}
