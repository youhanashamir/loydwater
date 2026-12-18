import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { CtaBand } from '@/components/cta-band';
import { Contours } from '@/components/contours';
import { HeroArt } from '@/components/hero-art';
import { Points } from '@/components/points';
import { COMPANY } from '@/lib/company';
import { HOME_TEXTS } from '@/lib/home-texts';
import { isLang, isRtl, pathFor, SITE_URL, TEXTS } from '@/lib/i18n';
import { pageMetadata } from '@/lib/metadata';

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  if (!isLang(lang)) return {};
  return pageMetadata(lang, '', TEXTS[lang]);
}

export default async function HomePage({ params }: Props) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const t = TEXTS[lang];
  const home = HOME_TEXTS[lang];
  // the headline, split around the words that fill with water
  const at = home.headline.indexOf(home.accent);
  const [before, accent, after] = at < 0 ? [home.headline, '', ''] : [home.headline.slice(0, at), home.accent, home.headline.slice(at + home.accent.length)];
  const number = new Intl.NumberFormat(lang === 'ur' ? 'ur-PK' : 'en');
  const jsonLd = { '@context': 'https://schema.org', '@type': 'Organization', name: t.siteName, url: new URL(pathFor(lang), SITE_URL).href, description: t.description };
  return (
    <main className="mx-auto w-full max-w-[120rem] flex-1 px-5 md:px-10 xl:px-16 pb-16 pt-4">
      <section className="relative isolate grid gap-12 pt-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-start lg:pt-14">
        <Contours rtl={isRtl(lang)} />
        <div>
          <p className="hero-rise flex items-center gap-3 font-mono text-xs uppercase tracking-[0.12em]">
            <span aria-hidden className="h-0.5 w-9 bg-foreground" />
            {home.eyebrow}
          </p>
          <h1 className="hero-rise mt-6 max-w-5xl text-balance text-display" style={{ '--d': '0.1s' } as React.CSSProperties}>
            {before}
            {accent && <span className="liq">{accent}</span>}
            {after}
          </h1>
          <p className="hero-rise mt-8 max-w-xl text-lead text-muted-foreground" style={{ '--d': '0.25s' } as React.CSSProperties}>{home.intro}</p>
          <div className="hero-rise mt-9 flex flex-wrap items-center gap-x-7 gap-y-4" style={{ '--d': '0.4s' } as React.CSSProperties}>
            {/* Links, not buttons: they leave the site. */}
            <a
              href={`${COMPANY.appUrl}/signup`}
              className="group inline-flex h-14 items-center gap-4 rounded-full bg-primary ps-8 pe-2 text-base font-bold text-primary-foreground shadow-[0_14px_30px_-12px_color-mix(in_oklch,var(--primary)_70%,transparent)] transition-transform active:scale-[0.97]"
            >
              {home.getStarted}
              <span className="grid size-10 place-items-center rounded-full bg-primary-foreground text-primary transition-transform motion-safe:group-hover:translate-x-0.5 rtl:motion-safe:group-hover:-translate-x-0.5">
                <svg aria-hidden viewBox="0 0 24 24" className="size-5 fill-none stroke-current stroke-[2.4] [stroke-linecap:round] [stroke-linejoin:round] rtl:-scale-x-100">
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </span>
            </a>
            <a href={`${COMPANY.appUrl}/login`} className="link font-semibold text-foreground">
              {home.login}
            </a>
          </div>
        </div>
        <HeroArt v={home.visual} />
      </section>
      <Points items={home.points} lang={lang} className="relative mt-16" />
      <section className="relative pt-28">
        <h2 className="how-heading font-bold leading-[0.86] font-display">{home.how.heading}</h2>
        <div className="flow-wrap relative mt-16">
          {/* the flow line: it runs through the centres of the three numbered nodes (31px in from each column's start) */}
          <svg aria-hidden viewBox="0 0 1112 280" preserveAspectRatio="none" fill="none" stroke="currentColor" className="pointer-events-none absolute -top-[109px] left-0 hidden h-[280px] w-full overflow-visible text-foreground md:block rtl:-scale-x-100">
            <defs>
              {/* the mask is the same line, thick and solid: scrolling draws it, and it uncovers the dotted line underneath */}
              <mask id="flow-mask" maskUnits="userSpaceOnUse" x="-100" y="-60" width="1400" height="400">
                <path className="flow-mask" d="M-60 150L31 140C130 10 300 10 415 140C530 10 700 10 799 140C900 230 1000 150 1172 110" pathLength={1} stroke="#fff" strokeWidth="44" strokeDasharray="1 1" />
              </mask>
            </defs>
            <path d="M-60 150L31 140C130 10 300 10 415 140C530 10 700 10 799 140C900 230 1000 150 1172 110" mask="url(#flow-mask)" strokeWidth="2" strokeDasharray="2 9" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
          </svg>
          <ol className="relative grid gap-12 md:grid-cols-3 md:gap-10">
            {home.how.steps.map((step, i) => (
              <li key={step.title} className="reveal">
                <span aria-hidden className="grid size-[3.875rem] place-items-center rounded-full bg-foreground font-display text-3xl font-bold text-background shadow-[0_0_0_8px_var(--background),0_0_0_9.5px_var(--foreground)]">
                  {number.format(i + 1)}
                </span>
                <h3 className="mt-6 text-heading">{step.title}</h3>
                <p className="mt-3 max-w-[22rem] leading-relaxed text-muted-foreground">{step.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <CtaBand lang={lang} {...home.cta} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </main>
  );
}
