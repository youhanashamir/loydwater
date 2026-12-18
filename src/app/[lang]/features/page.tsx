import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { CtaBand } from '@/components/cta-band';
import { FEATURE_ICONS } from '@/components/icons/feature-icons';
import { Page } from '@/components/page';
import { Points } from '@/components/points';
import { FEATURES_TEXTS } from '@/lib/features-texts';
import { HOME_TEXTS } from '@/lib/home-texts';
import { isLang } from '@/lib/i18n';
import { pageMetadata } from '@/lib/metadata';

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  if (!isLang(lang)) return {};
  return pageMetadata(lang, '/features', FEATURES_TEXTS[lang]);
}

export default async function FeaturesPage({ params }: Props) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const f = FEATURES_TEXTS[lang];
  return (
    <Page title={f.title} wide>
      <p className="max-w-2xl text-lead text-muted-foreground">{f.intro}</p>
      <Points lang={lang} items={f.points.map((p) => ({ ...p, icon: FEATURE_ICONS[p.icon] }))} className="mt-10" />
      <CtaBand lang={lang} {...HOME_TEXTS[lang].cta} />
    </Page>
  );
}
