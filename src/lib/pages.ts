import { otherLang, pathFor, type Lang } from './i18n';

/** Every public page ('' = Home). A page's own task adds it here; the sitemap reads this list. `englishOnly`: no Urdu copy (the legal pages). */
export const PAGES: readonly { path: string; englishOnly?: boolean }[] = [{ path: '' }, { path: '/features' }, { path: '/pricing' }, { path: '/about' }, { path: '/contact' }, { path: '/privacy-policy', englishOnly: true }, { path: '/terms', englishOnly: true }, { path: '/refund-policy', englishOnly: true }, { path: '/data-deletion', englishOnly: true }];

/** Where the header's language switch goes from `pathname`: the same page when it has a copy in the other language, else that language's Home. */
export function otherLangHref(lang: Lang, pathname: string) {
  // `pathname` is the internal `/en/...` on first load (English paths are rewritten), after a navigation it is the plain one
  const page = pathname.replace(/^\/(ur|en)(?=\/|$)/, '').replace(/\/$/, '');
  return pathFor(otherLang(lang), PAGES.some((p) => p.path === page && !p.englishOnly) ? page : '');
}
