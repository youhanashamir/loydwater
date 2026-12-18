import { useCallback, useEffect, useRef } from 'react';
import { collapseMode, COLLAPSE_DELTA, SETTLE_MS, BOTTOM_ZONE, type CollapseMode } from './scroll-collapse-rules';

// Shared motion for whatever collapses: transform and opacity only (cheap on a phone). Put MOVE on the thing that shrinks,
// FADE on the parts that vanish. The fade is quicker than the move, so text is gone before the shape shrinks.
export const COLLAPSE_MOVE = 'transition-transform duration-[320ms] ease-[cubic-bezier(0.32,0.72,0,1)] motion-reduce:transition-none [:root.lite_&]:transition-none';
// Closing: the text is gone in 140 ms, before the shape shrinks. Opening: the text waits 140 ms (the bar is ~96 % grown by then), then fades in slowly (220 ms, ease-in:
// it starts soft, never a pop) while the bar finishes growing, so it never shows up squeezed.
export const COLLAPSE_FADE =
  'transition-opacity duration-[220ms] ease-in delay-[140ms] group-data-[collapsed]:duration-[140ms] group-data-[collapsed]:ease-out group-data-[collapsed]:delay-0 motion-reduce:transition-none [:root.lite_&]:transition-none';

/** A page that scrolls less than this is "short": it stays open (a collapse right before the end would only flicker). */
const MIN_SCROLL = 160;
const AT_BOTTOM_SLACK = 2; // px

/**
 * Collapse on scroll, for any page. Nothing re-renders: the hook only sets `data-collapsed` on `targetRef`, and the look is
 * CSS. Usage:
 *   const ref = useRef<HTMLElement>(null);
 *   const { expand } = useScrollCollapse({ targetRef: ref, resetKey: pathname, locked: sheetOpen });
 *   <nav ref={ref} className={cn('group peer', COLLAPSE_MOVE, 'data-[collapsed]:scale-50')}>   // children: group-data-[collapsed]:opacity-0 + COLLAPSE_FADE
 * A sibling can show only when collapsed with `peer-data-[collapsed]:block`; call `expand()` on a tap. ONE passive `scroll`
 * listener on the window (an inner scroller's scroll never bubbles here), read in `requestAnimationFrame`, decided by the pure
 * `collapseMode`. `resetKey` changing (a new page) and `locked` (a sheet is open) force an expand, as does `expand()`.
 */
export function useScrollCollapse({ resetKey, locked = false, targetRef }: { resetKey?: unknown; locked?: boolean; targetRef: React.RefObject<HTMLElement | null> }) {
  const live = useRef({ mode: 'expanded' as CollapseMode, lastY: 0, prevY: 0, lastFlipAt: 0, locked, idle: 0 });

  const apply = useCallback(
    (why?: 'expand' | 'route' | 'settled') => {
      const s = live.current;
      const now = performance.now();
      const y = window.scrollY;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      // expand (a tap, focus), route (a new page) and a locked page (a sheet is open) always open it; the rest is the pure rules
      const next: CollapseMode =
        why === 'expand' || why === 'route' || s.locked
          ? 'expanded'
          : collapseMode({
              scrollY: y,
              lastY: s.lastY,
              atTop: y <= 0,
              atBottom: y >= max - AT_BOTTOM_SLACK,
              nearBottom: y >= max - BOTTOM_ZONE,
              settled: why === 'settled',
              canScroll: max > MIN_SCROLL,
              mode: s.mode,
              lastFlipAt: s.lastFlipAt,
              now,
            });
      // A slow drag moves a few px a frame: keep the anchor until the moves add up past the threshold, restart it when the direction reverses.
      const step = y - s.prevY;
      s.prevY = y;
      if (Math.abs(y - s.lastY) > COLLAPSE_DELTA || next !== s.mode || step * (y - s.lastY) < 0) s.lastY = y;
      if (next !== s.mode) {
        s.mode = next;
        s.lastFlipAt = now;
        targetRef.current?.toggleAttribute('data-collapsed', next === 'collapsed');
      } else if (why === 'route') s.lastFlipAt = now; // the page's scroll reset right after a route change is not a gesture
    },
    [targetRef],
  );

  useEffect(() => {
    let frame = 0;
    const s = live.current;
    const onScroll = () => {
      frame ||= requestAnimationFrame(() => {
        frame = 0;
        apply();
      });
      // collapsed and the scroll stops: look once more, so a stop at the very end opens it
      if (s.mode === 'collapsed') {
        clearTimeout(s.idle);
        s.idle = window.setTimeout(() => apply('settled'), SETTLE_MS);
      }
    };
    s.lastY = s.prevY = window.scrollY;
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(frame);
      clearTimeout(s.idle);
    };
  }, [apply]);

  useEffect(() => apply('route'), [resetKey, apply]);
  useEffect(() => {
    live.current.locked = locked;
    if (locked) apply();
  }, [locked, apply]);

  const expand = useCallback(() => apply('expand'), [apply]);
  return { expand };
}
