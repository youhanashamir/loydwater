import { useCallback, useLayoutEffect, useRef, useState } from 'react';
import { readLiteMode } from '@/lib/device-profile';
import { perfGuard } from '@/lib/perf-guard';
import { createLens } from './lens-controller';
import type { Dir } from './lens-math';
import { createFollow } from './lens-follow';
import type { createCopy } from './lens-copy';

export interface UseLensOptions {
  /** Options in the track, in list order (in `rtl` option 0 is the rightmost). */
  count: number;
  /** The committed option: the lens settles on it. */
  value: number;
  dir?: Dir;
  /** Off for a flat picker: no 1.2x lens following the finger. */
  grow?: boolean;
  /** px of inline padding on the track, so end options keep a centred pill. */
  pad?: number;
  /** False for a disabled option: the lens never lands on it. */
  canSelect?: (index: number) => boolean;
  /** Off = a plain 150 ms ease instead of the spring. */
  spring?: boolean;
  /** Fires once per lift (a tap is the same path), never on cancel, also when the option did not change. */
  onCommit?: (index: number) => void;
  /** Time this lens's drags and turn its own effects off on a slow phone. Nothing else on the page changes. */
  timed?: boolean;
}

/**
 * The lens: put `trackRef` + `trackProps` on the track and `lensRef` on a lens child laid out
 * `position:absolute; left:0; top:2px; bottom:2px` (its width and `transform` are written here, only while
 * moving, inside requestAnimationFrame). `active` is the option under the finger (or `value` when idle): the
 * only React state, it changes only when the option under the finger does. The first mount sets `html.lite`
 * from `readLiteMode()` (the solid fallback of `glass.css`).
 */
export function useLens({ count, value, dir = 'ltr', grow = true, pad = 0, spring = true, canSelect, onCommit, timed = false }: UseLensOptions) {
  const trackRef = useRef<HTMLElement>(null);
  const lensRef = useRef<HTMLElement>(null);
  const controller = useRef<ReturnType<typeof createLens>>(null);
  const latest = useRef({ onCommit, canSelect });
  const [active, setActive] = useState(value);
  const [seen, setSeen] = useState(value);
  if (seen !== value) {
    setSeen(value); // the caller moved the value (a route change, a keyboard choice): follow it
    setActive(value);
  }

  useLayoutEffect(() => {
    latest.current = { onCommit, canSelect };
  });

  // The icon follower outlives a change of value: a tap moves the value while the lens is still on its way.
  const follower = useRef<ReturnType<typeof createFollow>>(null);
  const copier = useRef<ReturnType<typeof createCopy>>(null); // GLASSFX 2c way 2: runs after the follower each frame
  const attachCopy = useRef<(() => void) | null>(null); // the copy's chunk came during a hold: attach it on the drop
  useLayoutEffect(() => {
    const track = trackRef.current;
    const lens = lensRef.current;
    if (!track || !lens) return undefined;
    let live = true;
    follower.current = createFollow(track, lens);
    // The soft copy runs only while a lens is held: its own chunk, fetched after the first screen (GLS9). Not loaded = no copy;
    // never started mid-hold (a copy popping in halfway through a slide, and its first build, cost a long task).
    import('./lens-copy')
      .then((m) => {
        if (!live) return;
        attachCopy.current = () => ((copier.current = m.createCopy(track, lens)), (attachCopy.current = null));
        if (!lens.hasAttribute('data-pressed')) attachCopy.current();
      })
      .catch(() => undefined);
    return () => {
      live = false;
      attachCopy.current = null;
      follower.current?.destroy();
      copier.current?.destroy();
      copier.current = null;
    };
  }, []);

  useLayoutEffect(() => {
    const track = trackRef.current;
    const lens = lensRef.current;
    if (!track || !lens) return undefined;
    document.documentElement.classList.toggle('lite', readLiteMode());
    /** This lens's speed level; always 0 for a lens that is not timed. */
    const level = () => (timed ? perfGuard.level() : 0);
    const mark = () => track.toggleAttribute('data-lite', level() >= 2); // glass.css: this control only
    mark();
    const ctl = createLens(track, lens, {
      pad,
      count,
      dir,
      grow,
      spring,
      canSelect: (index) => latest.current.canSelect?.(index) ?? true,
      lite: () => readLiteMode() || level() >= 2,
      reducedMotion: () => matchMedia('(prefers-reduced-motion: reduce)').matches,
      onPreview: setActive,
      onLift: () => {
        follower.current?.run();
        if (!level()) copier.current?.run(); // level 1 (slow phone): no soft copy, the lens still lifts
        if (timed) perfGuard.move();
      },
      onDrop: () => {
        follower.current?.run();
        attachCopy.current?.();
        if (!timed) return;
        perfGuard.end();
        mark(); // only now, so nothing jumps mid-drag
      },
      onCommit: (index) => latest.current.onCommit?.(index),
    });
    ctl.sync(value);
    controller.current = ctl;
    const resize = new ResizeObserver(() => ctl.sync(value)); // rotation, a language swap that changes the width
    resize.observe(track);
    return () => {
      resize.disconnect();
      if (timed) perfGuard.cancel();
      ctl.destroy();
      controller.current = null;
    };
  }, [count, dir, grow, pad, spring, value, timed]);

  const trackProps = {
    onPointerDown: (e: React.PointerEvent) => controller.current?.down(e),
    onPointerMove: (e: React.PointerEvent) => controller.current?.move(e),
    onPointerUp: (e: React.PointerEvent) => controller.current?.up(e),
    onPointerCancel: (e: React.PointerEvent) => controller.current?.cancel(e),
    style: { touchAction: 'none' } as const,
  };
  /** A swipe moves the lens (`follow` in lens-controller.ts); the icons follow it, the soft copy never runs from a swipe. */
  const follow = useCallback((position: number) => {
    controller.current?.follow(position);
    follower.current?.run();
  }, []);
  return { trackRef, lensRef, active, trackProps, follow };
}
