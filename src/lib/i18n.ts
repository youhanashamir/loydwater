export const LANGS = ['en', 'ur'] as const;
export type Lang = (typeof LANGS)[number];

export const isLang = (value: string): value is Lang => (LANGS as readonly string[]).includes(value);
export const isRtl = (lang: Lang) => lang === 'ur';
export const otherLang = (lang: Lang): Lang => (lang === 'en' ? 'ur' : 'en');

/** The public URL of a page: English has no prefix (`/`, `/about`), Urdu is `/ur`, `/ur/about`. `path` is '' or starts with '/'. */
export const pathFor = (lang: Lang, path = '') => (lang === 'en' ? path || '/' : `/ur${path}`);

export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000';

export const TEXTS = {
  en: {
    siteName: 'Lydra Water',
    title: 'Lydra Water: orders, deliveries and payments for water and LPG sellers',
    description: 'Lydra Water helps water and LPG delivery businesses take orders on WhatsApp, track deliveries, bottles and payments.',
    ogLocale: 'en_US',
    menuLabel: 'Menu',
    home: 'Home',
    features: 'Features',
    contact: 'Contact',
    about: 'About us',
    refund: 'Refund and Cancellation Policy',
    language: 'اردو', // the other language's own name
    showMenu: 'Show menu',
    theme: 'Switch between light and dark mode',
    address: 'Address',
    phone: 'Phone',
    email: 'Email',
    hours: 'Support hours',
    privacy: 'Privacy Policy',
    terms: 'Terms of Service',
    deletion: 'Data Deletion',
    pages: 'Pages',
    legal: 'Legal',
    pricing: 'Pricing',
  },
  ur: {
    siteName: 'لیڈرا واٹر',
    title: 'لیڈرا واٹر: پانی اور ایل پی جی بیچنے والوں کے لیے آرڈر، ڈیلیوری اور ادائیگیاں',
    description: 'لیڈرا واٹر پانی اور ایل پی جی کی ڈیلیوری کے کاروبار کو واٹس ایپ پر آرڈر لینے، ڈیلیوری، بوتلوں اور ادائیگیوں کا حساب رکھنے میں مدد دیتا ہے۔',
    ogLocale: 'ur_PK',
    menuLabel: 'مینو',
    home: 'ہوم',
    features: 'خصوصیات',
    contact: 'رابطہ',
    about: 'ہمارے بارے میں',
    refund: 'رقم کی واپسی اور منسوخی کی پالیسی',
    language: 'English',
    showMenu: 'مینو دکھائیں',
    theme: 'روشن اور تاریک موڈ بدلیں',
    address: 'پتہ',
    phone: 'فون',
    email: 'ای میل',
    hours: 'سپورٹ کے اوقات',
    privacy: 'رازداری کی پالیسی',
    terms: 'شرائطِ استعمال',
    deletion: 'ڈیٹا حذف کرنے کی ہدایات',
    pages: 'صفحات',
    legal: 'قانونی',
    pricing: 'قیمتیں',
  },
} as const satisfies Record<Lang, Record<string, string>>;
