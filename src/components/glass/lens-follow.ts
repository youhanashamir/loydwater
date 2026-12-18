// Icons change only where they are UNDER the lens: the filled icon is clipped to the lens's own rounded shape and the
// outline icon to everything outside it. The shape is read from the lens as it is on screen, so while it glides the
// colour never runs ahead. An option's first svg is the outline icon, its second the filled one (one svg: it only grows).
// The loop runs only while the lens moves; nothing runs at rest.
import { LENS_SCALE } from './lens-math';

const REST_ZOOM = 1.08; // the selected option at rest: keep equal to glass.css
const HELD_ZOOM = 1; // under a held lens nothing grows here: lens-copy.ts grows the copy; `--glass-zoom` on :root overrides
const STILL = 8; // frames without movement end the loop
const NONE = 'inset(0 0 0 100%)';
const written = new WeakMap<Element, string>();

/** One style write, only when the value changes: most options do not change on most frames. */
function put(el: HTMLElement | SVGElement, name: 'transform' | 'clipPath', value: string) {
  if (written.get(el) === value) return;
  written.set(el, value);
  el.style[name] = value;
}

const clamp = (v: number, min: number, max: number) => Math.min(Math.max(v, min), max);

/** Clips for an icon of `w` x `h` and the lens (a capsule) given in the icon's own pixels. */
function clips(w: number, h: number, x0: number, y0: number, x1: number, y1: number): [filled: string, outline: string] {
  const r = Math.min(x1 - x0, y1 - y0) / 2;
  const inside = (x: number, y: number) => Math.hypot(x - clamp(x, x0 + r, x1 - r), y - clamp(y, y0 + r, y1 - r)) <= r;
  if (x1 <= 0 || x0 >= w || y1 <= 0 || y0 >= h) return [NONE, ''];
  if (inside(0, 0) && inside(w, 0) && inside(0, h) && inside(w, h)) return ['', NONE];
  const [b, c, d, e] = [x0 + r, x1 - r, y0, y1].map((v) => v.toFixed(1));
  const rr = r.toFixed(1);
  const capsule = `M${b} ${d}H${c}A${rr} ${rr} 0 0 1 ${c} ${e}H${b}A${rr} ${rr} 0 0 1 ${b} ${d}Z`;
  return [`path("${capsule}")`, `path(evenodd, "M-999 -999H999V999H-999Z ${capsule}")`];
}

export function createFollow(track: HTMLElement, lens: HTMLElement) {
  let frame = 0;
  let still = 0;
  let last = '';
  const content = () => track.querySelector<HTMLElement>(':scope > .glass-content');
  const options = () => [...(content()?.children ?? [])] as HTMLElement[];
  // everything that does not change while the lens moves: measured once per run, from the track's corner. Scaling is
  // about each part's own centre, so the centres stay true while the options grow.
  let list: { el: HTMLElement; centre: number; span: number; icons: SVGSVGElement[]; x: number; y: number; w: number; h: number }[] = [];
  let tall = 0;
  let held = HELD_ZOOM;

  function measure() {
    const origin = track.getBoundingClientRect();
    tall = lens.offsetHeight;
    held = parseFloat(getComputedStyle(lens).getPropertyValue('--glass-zoom')) || HELD_ZOOM;
    list = options().map((el) => {
      const option = el.getBoundingClientRect();
      const icons = [...el.querySelectorAll('svg')];
      const icon = icons[0]?.getBoundingClientRect();
      return {
        el,
        centre: option.left - origin.left + option.width / 2,
        span: option.width,
        icons,
        x: icon ? icon.left - origin.left + icon.width / 2 : 0,
        y: icon ? icon.top - origin.top + icon.height / 2 : 0,
        w: icons[0]?.width.baseVal.value ?? 0,
        h: icons[0]?.height.baseVal.value ?? 0,
      };
    });
  }

  function paint(box: DOMRect) {
    // two reads a frame: the lens and the track (the page may scroll under a gliding lens)
    const origin = track.getBoundingClientRect();
    const [left, top, right, bottom] = [box.left - origin.left, box.top - origin.top, box.right - origin.left, box.bottom - origin.top];
    // how far the lens has lifted: 0 at rest, 1 at its held size
    const lift = clamp((box.height / tall - 1) / (LENS_SCALE - 1), 0, 1);
    for (const { el, centre, span, icons, x, y, w, h } of list) {
      const near = Math.max(0, 1 - Math.abs((left + right) / 2 - centre) / span);
      const scale = 1 + near * (REST_ZOOM - 1 + (held - REST_ZOOM) * lift);
      for (const part of el.children) put(part as HTMLElement, 'transform', `scale(${scale.toFixed(3)})`); // always set: it overrides the rest size in glass.css
      const [outline, filled] = icons;
      if (!filled) continue;
      // the lens's edges in the icon's own pixels
      const toX = (px: number) => (px - x) / scale + w / 2;
      const toY = (py: number) => (py - y) / scale + h / 2;
      const [inClip, outClip] = clips(w, h, toX(left), toY(top), toX(right), toY(bottom));
      put(filled, 'clipPath', inClip);
      put(outline, 'clipPath', outClip);
    }
  }

  function clear() {
    cancelAnimationFrame(frame);
    frame = 0;
    content()?.removeAttribute('data-follow');
    for (const el of options()) {
      for (const part of el.children) put(part as HTMLElement, 'transform', '');
      for (const icon of el.querySelectorAll('svg')) put(icon, 'clipPath', '');
    }
  }

  function tick() {
    const box = lens.getBoundingClientRect();
    const key = `${box.left.toFixed(1)} ${box.width.toFixed(1)} ${box.height.toFixed(1)}`;
    still = key === last ? still + 1 : 0;
    last = key;
    if (!still) paint(box);
    if (still < STILL) frame = requestAnimationFrame(tick);
    else if (lens.matches('[data-pressed], [data-swiping]')) frame = 0; // a resting finger (on the lens or mid-swipe): keep what is drawn
    else clear(); // settled: the normal icons take over, looking the same
  }

  return {
    /** The lens is about to move (or is moving): follow it until it stops. Lite mode keeps the plain swap. */
    run() {
      if (document.documentElement.classList.contains('lite') || track.hasAttribute('data-lite')) return; // lite mode keeps the plain swap
      still = 0;
      if (frame) return; // already following: one paint per frame
      last = '';
      measure();
      content()?.setAttribute('data-follow', '');
      paint(lens.getBoundingClientRect()); // now, so both icons are never shown whole
      frame = requestAnimationFrame(tick);
    },
    destroy: clear,
  };
}
