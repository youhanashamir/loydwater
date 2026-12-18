import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { AppIcon } from '@/components/icons/app-icon';
import { FEATURE_ICONS } from '@/components/icons/feature-icons';
import { Page } from '@/components/page';
import { buttonVariants } from '@/components/ui/button';
import { COMPANY } from '@/lib/company';
import { isLang } from '@/lib/i18n';
import { pageMetadata } from '@/lib/metadata';
import { PRICING_TEXTS } from '@/lib/pricing-texts';

type Props = { params: Promise<{ lang: string }> };

// Meta's own pricing page: the source of the "WhatsApp costs" part, linked so a reader can check it.
const META_PRICING = 'https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing/';

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  if (!isLang(lang)) return {};
  return pageMetadata(lang, '/pricing', PRICING_TEXTS[lang]);
}

export default async function PricingPage({ params }: Props) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const p = PRICING_TEXTS[lang];
  return (
    <Page title={p.title}>
      <p className="text-lead text-muted-foreground">{p.intro}</p>
      <section className="reveal relative mt-8 overflow-clip rounded-2xl border-2 border-foreground bg-card p-6 shadow-[6px_6px_0_var(--foreground)] sm:p-8">
        <h2 className="relative font-semibold text-muted-foreground">{p.planName}</h2>
        <p className="relative mt-2 text-title">{p.price}</p>
        <p className="relative mt-4 rounded-xl bg-accent px-4 py-3 text-sm text-accent-foreground">{p.trial}</p>
        <ul className="relative mt-6 space-y-3">
          {p.included.map((item) => (
            <li key={item} className="flex items-start gap-3">
              <AppIcon name={FEATURE_ICONS['check-circle']} weight="fill" size={22} className="mt-0.5 shrink-0 text-primary" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
        <p className="relative mt-6 text-sm text-muted-foreground">{p.howYouPay}</p>
        <a href={`${COMPANY.appUrl}/signup`} className={buttonVariants({ size: 'lg', className: 'relative mt-5' })}>
          {p.getStarted}
        </a>
      </section>
      <section className="reveal mt-12 rounded-2xl border-2 border-dashed border-foreground/40 p-6 sm:p-8">
        <h2 className="text-heading">{p.metaHeading}</h2>
        <p className="mt-3 text-muted-foreground">{p.metaIntro}</p>
        <ul className="mt-5 space-y-3">
          {p.metaPoints.map((point) => (
            <li key={point} className="border-s-2 border-primary/30 ps-4 text-sm leading-6">
              {point}
            </li>
          ))}
        </ul>
        <p className="mt-6">
          <a href={META_PRICING} target="_blank" rel="noopener noreferrer" className="link inline-flex items-center gap-1">
            {p.metaLink}
            <AppIcon name={FEATURE_ICONS['arrow-up-right']} size={16} />
          </a>
        </p>
        <p className="mt-2 text-sm text-muted-foreground">{p.metaChecked}</p>
      </section>
    </Page>
  );
}
