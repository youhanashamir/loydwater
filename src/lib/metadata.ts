import type { Metadata } from 'next';
import { LANGS, otherLang, pathFor, TEXTS, type Lang } from './i18n';

/**
 * The metadata of one page: title, description, canonical, hreflang, Open Graph, Twitter. `path` is '' for Home or starts with '/'
 * (`/features`). Home's `title` is used whole; any other page's becomes "title | site name". `englishOnly` (the legal pages): there is
 * no Urdu copy, so no language links.
 */
export function pageMetadata(lang: Lang, path: string, { title, description, englishOnly }: { title: string; description: string; englishOnly?: boolean }): Metadata {
  const t = TEXTS[lang];
  const full = path ? `${title} | ${t.siteName}` : title;
  return {
    title: { absolute: full },
    description,
    alternates: {
      canonical: pathFor(lang, path),
      ...(!englishOnly && { languages: { ...Object.fromEntries(LANGS.map((l) => [l, pathFor(l, path)])), 'x-default': pathFor('en', path) } }),
    },
    openGraph: { type: 'website', url: pathFor(lang, path), siteName: t.siteName, title: full, description, locale: t.ogLocale, ...(!englishOnly && { alternateLocale: TEXTS[otherLang(lang)].ogLocale }) },
    twitter: { card: 'summary', title: full, description },
  };
}
