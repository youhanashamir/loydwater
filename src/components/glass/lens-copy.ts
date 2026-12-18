// GLASSFX 2c, the soft copy: while the lens is held, a copy of the options is laid over the real ones,
// a little bigger and seen only inside the lens through a soft-edged mask (glass.css `.glass-copy`); the real options are
// hidden inside the lens by the opposite mask (`.glass-content[data-copy]`). Scaling and masking are smooth, so no broken pixels.
// The copy is re-made every frame from the real options, so it always shows what lens-follow.ts has drawn (filled icon,
// zoom). Runs only while the lens is held or still settling. Costs: 5 small clones a frame (unproven on a slow phone).
import { LENS_SCALE } from './lens-math';

const SCALE = 1.16; // the copy's zoom at full lift (about what the iPhone lens does: the selected tab ~16 % bigger)
const clamp = (v: number, min: number, max: number) => Math.min(Math.max(v, min), max);

/** px custom properties on an element (setProperty: the style text does not grow). */
function vars(el: HTMLElement, v: Record<string, number>) {
  for (const [name, px] of Object.entries(v)) el.style.setProperty(`--${name}`, `${px}px`);
}

export function createCopy(track: HTMLElement, lens: HTMLElement) {
  let frame = 0;
  let copy: HTMLElement | null = null;
  let src: HTMLElement | null = null;
  let inner: HTMLElement | null = null;
  let built = -2; // which option was under the lens when the copy was last built

  function stop() {
    cancelAnimationFrame(frame);
    frame = 0;
    copy?.remove();
    copy = inner = null;
    built = -2;
    src?.removeAttribute('data-copy');
    src = null;
    built = -2;
  }

  function tick() {
    if (!src || !copy) return stop();
    const [box, o] = [lens.getBoundingClientRect(), src.getBoundingClientRect()];
    const tall = lens.offsetHeight;
    const lift = clamp((box.height / tall - 1) / (LENS_SCALE - 1), 0, 1);
    if (!lift && !lens.hasAttribute('data-pressed')) return stop(); // settled
    const s = 1 + (SCALE - 1) * lift;
    const [cx, cy] = [(box.left + box.right) / 2 - o.left, (box.top + box.bottom) / 2 - o.top];
    // the real options: hole = the lens rectangle; the copy sits under the scale, so its mask is the lens size / s
    vars(src, { mx: cx - box.width / 2, my: cy - box.height / 2, mw: box.width, mh: box.height });
    // the window follows the lens; the picture inside is moved back, and grown about the lens centre
    const [x, y] = [cx - box.width / 2, cy - box.height / 2];
    copy.style.width = `${box.width}px`;
    copy.style.height = `${box.height}px`;
    copy.style.transform = `translate(${src.offsetLeft + x}px,${src.offsetTop + y}px)`;
    inner!.style.transform = `translate(${-x}px,${-y}px) translate(${cx}px,${cy}px) scale(${s}) translate(${-cx}px,${-cy}px)`;
    inner!.toggleAttribute('data-follow', src.hasAttribute('data-follow'));
    // rebuild only when the option under the lens changes (its icons swap); otherwise copy just the two inline styles lens-follow writes
    const key = [...src.children].findIndex((c) => c.hasAttribute('data-under'));
    if (key !== built) {
      built = key;
      inner!.replaceChildren(...[...src.children].map((c) => c.cloneNode(true)));
    } else {
      [...src.children].forEach((a, i) => {
        const b = inner!.children[i];
        if (!b) return;
        for (let j = 0; j < a.children.length; j++) (b.children[j] as HTMLElement).style.transform = (a.children[j] as HTMLElement).style.transform;
        a.querySelectorAll('svg').forEach((svg, j) => (b.querySelectorAll('svg')[j] as SVGElement).style.clipPath = svg.style.clipPath);
      });
    }
    frame = requestAnimationFrame(tick);
  }

  return {
    /** Held lens: start (once). Does nothing in lite mode. */
    run() {
      if (frame) return;
      if (document.documentElement.classList.contains('lite') || track.hasAttribute('data-lite')) return;
      src = track.querySelector<HTMLElement>(':scope > .glass-content');
      if (!src) return;
      copy = document.createElement('div');
      copy.className = 'glass-copy';
      inner = document.createElement('div');
      inner.className = 'glass-content glass-copy-in';
      inner.style.width = `${src.offsetWidth}px`;
      inner.style.height = `${src.offsetHeight}px`;
      copy.append(inner);
      copy.setAttribute('aria-hidden', 'true');
      copy.setAttribute('inert', '');
      src.setAttribute('data-copy', '');
      track.append(copy);
      frame = requestAnimationFrame(tick);
    },
    destroy: stop,
  };
}
