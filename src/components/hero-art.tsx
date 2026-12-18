import type { HeroVisual } from '@/lib/home-texts';

// The picture is drawn on a 560 x 720 board; every size below is a share of the board's width (`cqw`), so it scales as one piece on any screen.
const cq = (px: number) => `${(px / 5.6).toFixed(3)}cqw`;
const text = (px: number) => `max(10.5px, ${cq(px)})`;
const INK = 'oklch(0.22 0.045 250)';
const PAPER = 'oklch(1 0 0)';
const BLUE = 'oklch(0.5 0.1 205)';
const BOTTLE = 'M118 40H182V86C182 112 262 122 262 172V455Q262 490 228 490H72Q38 490 38 455V172C38 122 118 112 118 86Z';
const TEAR = 'polygon(0 0,100% 0,100% calc(100% - 12px),95% 100%,90% calc(100% - 12px),85% 100%,80% calc(100% - 12px),75% 100%,70% calc(100% - 12px),65% 100%,60% calc(100% - 12px),55% 100%,50% calc(100% - 12px),45% 100%,40% calc(100% - 12px),35% 100%,30% calc(100% - 12px),25% 100%,20% calc(100% - 12px),15% 100%,10% calc(100% - 12px),5% 100%,0 calc(100% - 12px))';
const delay = (s: number) => ({ '--d': `${s}s` }) as React.CSSProperties;

/**
 * The hero's picture, drawn in CSS and SVG: a 19 litre bottle of water, the customer's WhatsApp messages, and the order Lydra makes from them as a
 * paper receipt. Real text (not an image), a sample only. `data-mock` keeps the Urdu tall-line rule off its small text. The water moves with
 * `transform` only and stops under reduced motion (globals.css).
 */
export function HeroArt({ v }: { v: HeroVisual }) {
  const bubble: React.CSSProperties = {
    position: 'absolute',
    zIndex: 4,
    maxWidth: cq(230),
    padding: `${cq(12)} ${cq(16)}`,
    borderRadius: cq(20),
    borderEndStartRadius: cq(4),
    background: PAPER,
    color: INK,
    border: '1px solid oklch(0.9 0.012 210)',
    boxShadow: `0 ${cq(6)} ${cq(18)} oklch(0.3 0.06 240 / 0.14)`,
    fontSize: text(14),
    lineHeight: 1.55,
  };
  return (
    <figure data-mock role="img" aria-label={v.alt} className="relative mx-auto w-full max-w-[42rem] [aspect-ratio:560/720] [container-type:inline-size]">
      <svg viewBox="0 0 300 520" aria-hidden className="bottle-float absolute top-0 z-[1] text-foreground drop-shadow-2xl" style={{ insetInlineStart: cq(206), width: cq(300) }}>
        <defs>
          <clipPath id="ha-clip">
            <path d={BOTTLE} />
          </clipPath>
          <linearGradient id="ha-water" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" style={{ stopColor: 'var(--aqua)', stopOpacity: 0.95 }} />
            <stop offset="1" style={{ stopColor: 'var(--primary)', stopOpacity: 0.9 }} />
          </linearGradient>
          <filter id="ha-caustics" x="0" y="0" width="100%" height="100%">
            <feTurbulence type="fractalNoise" baseFrequency="0.012 0.03" numOctaves="3" seed="7" />
            <feColorMatrix type="matrix" values="0 0 0 0 .5  0 0 0 0 1  0 0 0 0 1  0 0 0 9 -4.2" />
          </filter>
        </defs>
        <path d={BOTTLE} fill="#fff" fillOpacity=".14" />
        <g clipPath="url(#ha-clip)">
          <path className="wave-move" d="M-120 232q30-16 60 0t60 0t60 0t60 0t60 0t60 0t60 0t60 0t60 0t60 0V520H-120Z" fill="url(#ha-water)" />
          <rect x="0" y="225" width="300" height="300" filter="url(#ha-caustics)" opacity=".55" />
          <g fill="none" stroke="#fff" strokeOpacity=".7" strokeWidth="1.6">
            <circle className="bubble" style={{ '--d': '0.0s' } as React.CSSProperties} cx="90" cy="400" r="9" />
            <circle className="bubble" style={{ '--d': '0.9s' } as React.CSSProperties} cx="214" cy="340" r="6" />
            <circle className="bubble" style={{ '--d': '1.8s' } as React.CSSProperties} cx="150" cy="440" r="5" />
            <circle className="bubble" style={{ '--d': '2.7s' } as React.CSSProperties} cx="108" cy="320" r="4" />
            <circle className="bubble" style={{ '--d': '3.6s' } as React.CSSProperties} cx="196" cy="420" r="11" />
            <circle className="bubble" style={{ '--d': '4.5s' } as React.CSSProperties} cx="170" cy="290" r="3.5" />
          </g>
          <path d="M62 150C60 200 60 300 66 440" stroke="#fff" strokeOpacity=".5" strokeWidth="7" strokeLinecap="round" fill="none" />
        </g>
        <path d={BOTTLE} fill="none" stroke="currentColor" strokeWidth="5" strokeLinejoin="round" />
        <rect x="108" y="8" width="84" height="34" rx="6" fill="currentColor" />
        <path d="M38 300H262M38 440H262" stroke="currentColor" strokeOpacity=".35" strokeWidth="1.6" strokeDasharray="3 7" />
        <text x="150" y="380" textAnchor="middle" fontFamily="var(--font-jakarta), sans-serif" fontSize="52" fontWeight="800" fill="#fff">
          19 L
        </text>
      </svg>
      {/* the dotted line from the messages to the order they became */}
      <svg viewBox="0 0 560 720" aria-hidden className="pointer-events-none absolute inset-0 z-[3] size-full text-foreground rtl:-scale-x-100">
        <path d="M306 462C350 470 380 480 432 500" fill="none" stroke="currentColor" strokeWidth="2" strokeDasharray="2 8" strokeLinecap="round" />
        <circle cx="432" cy="500" r="5" fill="currentColor" />
      </svg>
      <div className="absolute z-[4] flex items-center gap-2 font-mono uppercase tracking-wider" style={{ insetInlineStart: 0, top: cq(262), maxWidth: cq(196), fontSize: text(12) }}>
        <span className="grid place-items-center rounded-full bg-primary font-sans font-bold text-primary-foreground" style={{ width: cq(26), height: cq(26), fontSize: text(12) }}>
          {v.initial}
        </span>
        <span>
          {v.name} · {v.sub}
        </span>
      </div>
      {v.messages.map((message, i) => (
        <p key={message} className="hero-rise" style={{ ...bubble, insetInlineStart: cq(i * 70), top: cq(318 + i * 92), ...delay(0.3 + i * 0.5) }}>
          {message} <span style={{ fontSize: text(10.5), opacity: 0.55, marginInlineStart: cq(6) }}>{v.time}</span>
        </p>
      ))}
      <div
        className="hero-rise absolute z-[5] rotate-3 shadow-2xl"
        style={{ insetInlineStart: cq(288), top: cq(440), width: cq(262), padding: `${cq(22)} ${cq(22)} ${cq(36)}`, background: PAPER, color: INK, clipPath: TEAR, ...delay(1.5) }}
      >
        <div className="flex items-center justify-between font-mono uppercase tracking-wider" style={{ fontSize: text(11) }}>
          <span>{v.cardTitle}</span>
          <span>#0412</span>
        </div>
        <hr className="border-0 border-t-[1.5px] border-dashed" style={{ margin: `${cq(14)} 0`, borderColor: 'oklch(0.22 0.045 250 / 0.35)' }} />
        <p className="font-mono uppercase tracking-wider opacity-60" style={{ fontSize: text(11) }}>
          {v.cardBadge}
        </p>
        <p className="font-display font-extrabold" style={{ fontSize: text(25), lineHeight: 1.05, margin: `${cq(4)} 0` }}>
          {v.item}
        </p>
        <p className="opacity-70" style={{ fontSize: text(13) }}>
          {v.detail}
        </p>
        <hr className="border-0 border-t-[1.5px] border-dashed" style={{ margin: `${cq(14)} 0`, borderColor: 'oklch(0.22 0.045 250 / 0.35)' }} />
        <div className="flex items-center justify-between font-mono uppercase tracking-wider" style={{ fontSize: text(11) }}>
          <span>{v.time}</span>
        </div>
        <span
          className="inline-block -rotate-6 rounded-md font-extrabold uppercase tracking-widest"
          style={{ marginTop: cq(12), padding: `${cq(6)} ${cq(14)}`, border: `2.5px solid ${BLUE}`, color: BLUE, fontSize: text(13) }}
        >
          {v.status}
        </span>
      </div>
    </figure>
  );
}
