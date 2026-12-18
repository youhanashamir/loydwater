import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { CtaBand } from '@/components/cta-band';
import { HeroArt } from '@/components/hero-art';
import { Points } from '@/components/points';
import { buttonVariants } from '@/components/ui/button';
import { COMPANY } from '@/lib/company';
import { HOME_TEXTS } from '@/lib/home-texts';
import { isLang, pathFor, SITE_URL, TEXTS } from '@/lib/i18n';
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
    <main className="mx-auto w-full max-w-6xl flex-1 px-5 pb-16 pt-10 md:px-8 md:pt-16">
      <section className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
        <div>
          <p className="hero-rise text-sm font-semibold uppercase tracking-[0.12em] text-primary rtl:pt-6 rtl:normal-case">{home.eyebrow}</p>
          <h1 className="hero-rise mt-4 max-w-3xl text-balance text-display" style={{ '--d': '0.1s' } as React.CSSProperties}>
            {before}
            {accent && <span className="text-primary">{accent}</span>}
            {after}
          </h1>
          <p className="hero-rise mt-6 max-w-xl text-lead text-muted-foreground" style={{ '--d': '0.25s' } as React.CSSProperties}>{home.intro}</p>
          <div className="hero-rise mt-8 flex flex-wrap items-center gap-3" style={{ '--d': '0.4s' } as React.CSSProperties}>
            <Link href={pathFor(lang, '/contact')} className={buttonVariants({ size: 'xl' })}>
              {home.getStarted}
            </Link>
            <a href={`${COMPANY.appUrl}/login`} className={buttonVariants({ variant: 'outline', size: 'xl' })}>
              {home.login}
            </a>
          </div>
        </div>
        <div className="rounded-3xl bg-secondary p-6 sm:p-10">
          <HeroArt v={home.visual} />
        </div>
      </section>
      <Points items={home.points} lang={lang} className="mt-24" />
      <section className="pt-24">
        <h2 className="how-heading font-display font-extrabold tracking-tight">{home.how.heading}</h2>
        <ol className="mt-10 grid gap-5 md:grid-cols-3">
          {home.how.steps.map((step, i) => (
            <li key={step.title} className="surface reveal p-6 sm:p-7">
              <span aria-hidden className="grid size-9 place-items-center rounded-full bg-primary text-sm font-bold text-primary-foreground">
                {number.format(i + 1)}
              </span>
              <h3 className="mt-4 text-xl font-bold tracking-tight">{step.title}</h3>
              <p className="mt-2 text-[0.95rem] leading-7 text-muted-foreground">{step.body}</p>
            </li>
          ))}
        </ol>
      </section>
      <CtaBand lang={lang} {...home.cta} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </main>
  );
}
