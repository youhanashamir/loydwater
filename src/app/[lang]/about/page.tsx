import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { CompanyDetails } from '@/components/company-details';
import { CtaBand } from '@/components/cta-band';
import { Page } from '@/components/page';
import { Points } from '@/components/points';
import { CONTACT_TEXTS } from '@/lib/contact-texts';
import { HOME_TEXTS } from '@/lib/home-texts';
import { isLang, TEXTS } from '@/lib/i18n';
import { pageMetadata } from '@/lib/metadata';

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  if (!isLang(lang)) return {};
  return pageMetadata(lang, '/about', { title: CONTACT_TEXTS[lang].aboutHeading, description: TEXTS[lang].description });
}

/** About us: the About text from the Contact page, what Lydra does and how it works (the Home page's words), and the company details (`lib/company.ts`). No new text. */
export default async function AboutPage({ params }: Props) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const c = CONTACT_TEXTS[lang];
  const home = HOME_TEXTS[lang];
  const number = new Intl.NumberFormat(lang === 'ur' ? 'ur-PK' : 'en');
  return (
    <Page title={c.aboutHeading} wide>
      <p className="max-w-2xl text-lead text-muted-foreground">{c.about}</p>
      <Points items={home.points} lang={lang} className="mt-10" />
      <section className="pt-16">
        <h2 className="text-title">{home.how.heading}</h2>
        <ol className="mt-8 grid gap-5 md:grid-cols-3">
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
      <section className="surface reveal mt-16 max-w-xl p-6 sm:p-8">
        <h2 className="mb-4 text-heading">{c.detailsHeading}</h2>
        <CompanyDetails lang={lang} variant="card" />
      </section>
      <CtaBand lang={lang} {...home.cta} />
    </Page>
  );
}
