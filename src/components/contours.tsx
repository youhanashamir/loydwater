const W = 1152;
const H = 790;

/**
 * Quiet water-ripple lines behind the hero, bending around where the bottle sits (`rtl` mirrors the centre). Plain maths at build time: the page ships
 * the finished paths, no script. Fades out toward the bottom (the mask).
 */
export function Contours({ rtl }: { rtl?: boolean }) {
  const cx = W * (rtl ? 0.2 : 0.8);
  const cy = 300;
  const lines = Array.from({ length: 34 }, (_, i) => {
    const y0 = 30 + i * 23;
    let d = '';
    for (let x = 0; x <= W; x += 16) {
      const dx = (x - cx) / 230;
      const dy = (y0 - cy) / 200;
      const bump = Math.exp(-(dx * dx + dy * dy)) * 46 * Math.cos(x / 40 + i);
      d += `${x ? 'L' : 'M'}${x} ${(y0 + Math.sin(x / 95 + i * 0.55) * 5 - bump).toFixed(1)}`;
    }
    return d;
  });
  return (
    <svg
      aria-hidden
      viewBox={`0 0 ${W} ${H}`}
      preserveAspectRatio="none"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.2"
      className="contour-drift pointer-events-none absolute -inset-x-5 top-0 -z-10 h-[49.5rem] w-[calc(100%+2.5rem)] md:-inset-x-10 md:w-[calc(100%+5rem)] xl:-inset-x-16 xl:w-[calc(100%+8rem)] text-border [mask-image:linear-gradient(#000_55%,transparent)]"
    >
      {lines.map((d, i) => (
        <path key={i} d={d} />
      ))}
    </svg>
  );
}
