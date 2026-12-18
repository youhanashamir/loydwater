import type { Metadata, Viewport } from 'next';
import { Geist_Mono, Noto_Nastaliq_Urdu, Plus_Jakarta_Sans } from 'next/font/google';
import { notFound } from 'next/navigation';
import Script from 'next/script';
import { Footer } from '@/components/footer';
import { SiteHeader } from '@/components/site-header';
import { BottomBar } from '@/components/menu/bottom-bar';
import { isLang, isRtl, LANGS, SITE_URL } from '@/lib/i18n';
import { cn } from '@/lib/utils';
import '../globals.css';

// the one typeface of the site: headings and text
const jakarta = Plus_Jakarta_Sans({ variable: '--font-jakarta', subsets: ['latin'], weight: ['400', '500', '600', '700', '800'] });
const mono = Geist_Mono({ variable: '--font-geist-mono', subsets: ['latin'] });
// `preload: false`: it is a large file (about 230 KB) that only the Urdu pages use, so it must not be preloaded on every page.
const urdu = Noto_Nastaliq_Urdu({ variable: '--font-urdu', subsets: ['arabic'], display: 'swap', preload: false });

// Meta's domain verification: <meta name="facebook-domain-verification">, only when the value is set. The pages are built ahead of time, so it is read at BUILD time.
const META_DOMAIN_VERIFICATION = process.env.NEXT_PUBLIC_META_DOMAIN_VERIFICATION;
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  ...(META_DOMAIN_VERIFICATION && { other: { 'facebook-domain-verification': META_DOMAIN_VERIFICATION } }),
};
export const viewport: Viewport = { viewportFit: 'cover' }; // the bar sits above the iPhone's home indicator (`env(safe-area-inset-bottom)`)

export const generateStaticParams = () => LANGS.map((lang) => ({ lang }));

// Light or dark: the site is light unless the visitor chose dark with the header switch (saved in the browser); set before the first paint.
const THEME = "try{document.documentElement.classList.toggle('dark',localStorage.getItem('theme')==='dark')}catch{}";

export default async function RootLayout({ children, params }: { children: React.ReactNode; params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  return (
    <html lang={lang} dir={isRtl(lang) ? 'rtl' : 'ltr'} data-scroll-behavior="smooth" suppressHydrationWarning>
      {/* Fonts go on <body>, not <html>: React rewrites <html>'s class on a language switch and would drop the theme's `dark`. */}
      <body className={cn(jakarta.variable, mono.variable, lang === 'ur' && urdu.variable, 'relative flex min-h-dvh flex-col font-sans antialiased')}>
        <Script id="theme" strategy="beforeInteractive">
          {THEME}
        </Script>
        <SiteHeader lang={lang} />
        {children}
        <Footer lang={lang} />
        <BottomBar lang={lang} />
      </body>
    </html>
  );
}
