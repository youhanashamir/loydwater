import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { CompanyDetails } from '@/components/company-details';
import { ContactForm } from '@/components/contact-form';
import { FEATURE_ICONS } from '@/components/icons/feature-icons';
import { Page } from '@/components/page';
import { COMPANY } from '@/lib/company';
import { CONTACT_TEXTS } from '@/lib/contact-texts';
import { isLang } from '@/lib/i18n';
import { pageMetadata } from '@/lib/metadata';

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  if (!isLang(lang)) return {};
  return pageMetadata(lang, '/contact', CONTACT_TEXTS[lang]);
}

export default async function ContactPage({ params }: Props) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const c = CONTACT_TEXTS[lang];
  return (
    <Page title={c.title} wide>
      <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-start lg:gap-12">
        <div className="min-w-0 space-y-8">
          <section>
            <h2 className="text-heading">{c.aboutHeading}</h2>
            <p className="mt-3 text-lead text-muted-foreground">{c.about}</p>
          </section>
          <section className="reveal rounded-2xl border-2 border-foreground bg-card p-6 sm:p-8">
            <h2 className="mb-4 text-heading">{c.detailsHeading}</h2>
            <CompanyDetails lang={lang} variant="card" />
          </section>
          <p className="text-muted-foreground">
            {c.customerLine}{' '}
            <a href={`${COMPANY.appUrl}/login`} className="link text-foreground">{c.login}</a>
          </p>
        </div>
        <section className="reveal min-w-0 rounded-2xl border-2 border-foreground bg-card p-6 shadow-[6px_6px_0_var(--foreground)] sm:p-8">
          <h2 className="mb-5 text-heading">{c.formHeading}</h2>
          <ContactForm lang={lang} icons={{ warning: FEATURE_ICONS['warning-circle'], ok: FEATURE_ICONS['check-circle'] }} />
        </section>
      </div>
    </Page>
  );
}
