import type { Metadata, Viewport } from 'next';
import { Barlow_Condensed, Geist, Geist_Mono, Noto_Nastaliq_Urdu } from 'next/font/google';
import { notFound } from 'next/navigation';
import Script from 'next/script';
import { Footer } from '@/components/footer';
import { SiteHeader } from '@/components/site-header';
import { BottomBar } from '@/components/menu/bottom-bar';
import { isLang, isRtl, LANGS, SITE_URL } from '@/lib/i18n';
import { cn } from '@/lib/utils';
import '../globals.css';

const geist = Geist({ variable: '--font-geist-sans', subsets: ['latin'] });
const mono = Geist_Mono({ variable: '--font-geist-mono', subsets: ['latin'] });
// the poster headings (UI redesign): a tall condensed face, set in capitals
const display = Barlow_Condensed({ variable: '--font-barlow', subsets: ['latin'], weight: ['600', '700', '800'] });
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

// Light or dark: the visitor's saved choice (the header switch) wins, otherwise the system setting; set before the first paint.
const THEME = "const m=matchMedia('(prefers-color-scheme: dark)'),g=()=>{try{return localStorage.getItem('theme')}catch{}},f=()=>document.documentElement.classList.toggle('dark',(g()||(m.matches?'dark':'light'))==='dark');f();m.addEventListener('change',f)";

export default async function RootLayout({ children, params }: { children: React.ReactNode; params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  return (
    <html lang={lang} dir={isRtl(lang) ? 'rtl' : 'ltr'} data-scroll-behavior="smooth" suppressHydrationWarning>
      {/* Fonts go on <body>, not <html>: React rewrites <html>'s class on a language switch and would drop the theme's `dark`. */}
      <body className={cn(geist.variable, mono.variable, display.variable, lang === 'ur' && urdu.variable, 'relative flex min-h-dvh flex-col font-sans antialiased')}>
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
