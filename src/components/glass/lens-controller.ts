// GL1c: the lens's pointer logic with no React and no DOM types beyond what it touches, so `node --test` can drive it with
// fakes. `use-lens.ts` is the thin hook around it. Moves only write `transform` inside requestAnimationFrame; `onPreview`
// fires only when the option under the finger changes (the one React state write); `onCommit` fires once, on lift.
import { clampToTrack, lensRect, tabAtX, type Dir, type TrackRect } from './lens-math';

/** The spring of the press and the settle (S3.5). */
export const SPRING = 'transform 420ms cubic-bezier(.34,1.56,.64,1)';
/** A move onto the first / last option: the spring would carry the lens past the track's end and off a narrow screen (P3-170). */
export const SETTLE_END = 'transform 420ms cubic-bezier(.22,1,.36,1)';
const FOLLOW = 'transform 80ms linear'; // smooths rAF jitter while a finger drags
const PLAIN = 'transform 150ms ease'; // lite mode
const STICK = 6; // px past a border before the next option takes over, so a trembling finger does not flicker

export interface LensTrack {
  getBoundingClientRect(): TrackRect;
  /** Layout px: unlike the rect, not shrunk while a popover's entrance scales the track (OL5). */
  offsetWidth?: number;
  setPointerCapture?(id: number): void;
  releasePointerCapture?(id: number): void;
}
export interface LensBox {
  style: { transform: string; transition: string; willChange: string; width: string; borderRadius: string };
  offsetHeight: number;
  toggleAttribute(name: string, force: boolean): void;
}
export interface LensPointer {
  pointerId: number;
  clientX: number;
  button?: number;
}
export interface LensOptions {
  count: number;
  dir?: Dir;
  /** The pressed lens grows to about 1.2 options and follows the finger (off for a flat picker). */
  grow?: boolean;
  /** Lite mode (S3.7): no grow, a plain 150 ms ease. Read on every press. */
  lite?: () => boolean;
  /** `prefers-reduced-motion`: no spring, no scale, instant moves. Read on every press. */
  reducedMotion?: () => boolean;
  /** False for a disabled option: the lens never lands on it (it keeps the last allowed option). */
  canSelect?: (index: number) => boolean;
  /** Off = the plain 150 ms ease instead of the spring on press and settle (grow stays). */
  spring?: boolean;
  onPreview?: (index: number) => void;
  /** px of room at each end of the track, outside the row of options (the track's inline padding). */
  pad?: number;
  /** The lifted lens's place and shape, for effects (every painted frame while held); `onDrop` when it settles. */
  onLift?: (lift: { centre: number; width: number; scaleX: number; scaleY: number; moving: boolean; index: number }) => void;
  onDrop?: () => void;
  /** True when an effect outside the lens must stay in step: the lens then follows the finger with no easing. */
  instant?: () => boolean;
  onCommit?: (index: number) => void;
  raf?: (cb: () => void) => number;
  caf?: (id: number) => void;
}

export function createLens(track: LensTrack, lens: LensBox, options: LensOptions) {
  const raf = options.raf ?? ((cb) => requestAnimationFrame(cb));
  const caf = options.caf ?? ((id) => cancelAnimationFrame(id));
  let opts = options;
  let committed = 0; // the value the caller shows
  let shown = 0; // the option the lens is on (the committed one, or the one under the finger)
  let rect: TrackRect = { left: 0, width: 0 };
  let tall = 0; // the lens's layout height: read once per measure, never per frame
  let pointerId: number | null = null;
  let x = 0; // the finger's last page x
  let frame = 0;
  let swiping = false; // a swipe is feeding `follow`: the track was measured at its start
  let painted = -1; // the option the lens was last painted on

  const reduced = () => opts.reducedMotion?.() === true;
  const grows = () => opts.grow !== false && !opts.lite?.() && !reduced();
  const isEnd = (index: number) => index === 0 || index === opts.count - 1;
  const transition = (moving: boolean, toEnd = false) => {
    if (reduced() || (moving && opts.instant?.())) return 'none';
    if (opts.lite?.()) return moving ? 'none' : PLAIN;
    if (moving) return FOLLOW;
    return opts.spring === false ? PLAIN : toEnd ? SETTLE_END : SPRING;
  };
  const pick = (index: number) => (opts.canSelect?.(index) === false ? shown : index);
  const at = (px: number) => tabAtX(px, rect, opts.count, opts.dir ?? 'ltr');
  const under = () => pick(at(x));
  /** `under()`, but a finger that is only just over a border stays on the option it came from. */
  const firm = () => (at(x - STICK) === shown || at(x + STICK) === shown ? shown : under());

  /** Writes the lens's box: settled on `shown`, or pressed and under the finger. */
  function paint(moving = false) {
    const count = opts.count;
    const pad = opts.pad ?? 0;
    const settled = lensRect(shown, count, rect, { pad }, opts.dir);
    const lifted = pointerId !== null && grows();
    const box = lifted ? lensRect(shown, count, rect, { pressed: true, pad }, opts.dir) : settled;
    let centre = box.left + box.width / 2;
    if (lifted) {
      // follows the finger, stopping centred on the first / last option
      const half = rect.width / count / 2;
      centre = Math.min(Math.max(clampToTrack(x, rect) - rect.left, half), rect.width - half);
    }
    // The element keeps its settled width (set once, never animated); a wider lens is `scaleX` about its centre.
    const tx = pad + centre - settled.width / 2;
    const sx = box.width / settled.width;
    lens.toggleAttribute('data-pressed', lifted); // glass.css turns the flat pill into the clear lens
    // Unequal scale would turn the round ends into an oval: pre-squash the radius so the result is a true capsule.
    const r = tall / 2;
    lens.style.borderRadius = lifted ? `${(r * box.scale) / sx}px / ${r}px` : '';
    lens.style.transition = transition(moving, shown !== painted && isEnd(shown));
    painted = shown;
    lens.style.transform = `translateX(${tx}px) scale(${sx}, ${box.scale})`;
    if (lifted) opts.onLift?.({ centre: pad + centre, width: settled.width, scaleX: sx, scaleY: box.scale, moving, index: shown });
    else opts.onDrop?.();
  }

  const queue = () => {
    if (!frame) frame = raf(() => ((frame = 0), paint(true)));
  };
  const flush = () => {
    if (frame) caf(frame);
    frame = 0;
  };

  function measure() {
    const box = track.getBoundingClientRect();
    const pad = opts.pad ?? 0;
    rect = { left: box.left + pad, width: (track.offsetWidth || box.width) - 2 * pad };
    lens.style.width = `${lensRect(0, opts.count, rect, { pad }, opts.dir).width}px`;
    tall = lens.offsetHeight;
  }

  function show(index: number) {
    if (index === shown) return;
    shown = index;
    opts.onPreview?.(index);
  }

  function end(commit: boolean) {
    if (pointerId === null) return;
    track.releasePointerCapture?.(pointerId);
    pointerId = null;
    flush();
    lens.style.willChange = '';
    const index = commit ? firm() : committed;
    if (index !== shown) opts.onPreview?.(index);
    shown = index;
    paint();
    if (commit) {
      committed = index;
      opts.onCommit?.(index);
    }
  }

  return {
    /** The caller's value / options changed (or the track was resized): re-measure and settle. Ignored mid-press. */
    sync(value: number, next: LensOptions = opts) {
      opts = next;
      committed = value;
      if (pointerId !== null) return;
      shown = value;
      swiping = false;
      lens.toggleAttribute('data-swiping', false);
      measure();
      paint();
    },
    /**
     * A swipe of the panels under the control feeds a fractional option (1.4 = 40 % from option 1 to 2): the resting lens
     * slides with it, no easing, no press look, nothing for React. A whole number settles there (spring). Ignored mid-press.
     */
    follow(position: number) {
      if (pointerId !== null) return;
      if (!swiping) measure(); // once per swipe: the page cannot scroll sideways while the panels are dragged
      const settle = Number.isInteger(position);
      swiping = !settle;
      lens.toggleAttribute('data-swiping', swiping); // lens-follow.ts keeps the icons drawn while a finger rests mid-swipe
      const p = Math.min(Math.max(position, 0), opts.count - 1); // the lens never leaves the track
      const pad = opts.pad ?? 0;
      const left = (i: number) => lensRect(i, opts.count, rect, { pad }, opts.dir).left;
      const from = Math.floor(p);
      lens.style.transition = settle ? transition(false, isEnd(p)) : 'none';
      if (settle) painted = p;
      lens.style.transform = `translateX(${pad + left(from) + (left(Math.ceil(p)) - left(from)) * (p - from)}px) scale(1, 1)`;
    },
    down(e: LensPointer) {
      if (pointerId !== null || (e.button !== undefined && e.button !== 0)) return; // one finger; the primary mouse button
      pointerId = e.pointerId;
      x = e.clientX;
      track.setPointerCapture?.(e.pointerId);
      measure();
      lens.style.willChange = 'transform';
      show(under());
      paint();
    },
    move(e: LensPointer) {
      if (e.pointerId !== pointerId) return;
      x = e.clientX;
      show(firm());
      queue();
    },
    up(e: LensPointer) {
      if (e.pointerId !== pointerId) return;
      x = e.clientX;
      end(true);
    },
    cancel(e: { pointerId: number }) {
      if (e.pointerId === pointerId) end(false);
    },
    destroy() {
      flush();
      pointerId = null;
    },
  };
}
