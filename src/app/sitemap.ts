import type { MetadataRoute } from 'next';
import { LANGS, pathFor, SITE_URL } from '@/lib/i18n';
import { PAGES } from '@/lib/pages';

const url = (path: string) => new URL(path, SITE_URL).href;

export default function sitemap(): MetadataRoute.Sitemap {
  return PAGES.flatMap(({ path, englishOnly }) => {
    const langs = englishOnly ? (['en'] as const) : LANGS;
    const languages = englishOnly ? undefined : Object.fromEntries(LANGS.map((l) => [l, url(pathFor(l, path))]));
    return langs.map((lang) => ({ url: url(pathFor(lang, path)), ...(languages && { alternates: { languages } }) }));
  });
}
