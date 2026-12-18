import type { FeatureIconName } from '@/components/icons/feature-icons';
import type { Lang } from './i18n';

/**
 * The Features page's words. Every point is written from what the product does today (its feature docs and project description) and
 * is listed in TEMPORARY_VALUES.md for the owner to approve. Left out on purpose, because the code does not do them or has not been
 * tried live: "order confirmations" to customers (the only message Lydra sends is the monthly bill) and "Coexistence mode".
 */
export const FEATURES_TEXTS = {
  en: {
    title: 'Features',
    description: 'What Lydra Water does for water and LPG sellers: WhatsApp orders, deliveries, customers, payments, bottle deposits, prices, receipts and reports.',
    intro: 'Everything a water or gas delivery business needs, in one place and in the language you use.',
    points: [
      { icon: 'chat-circle-dots', title: 'Orders from WhatsApp', body: 'Connect your own WhatsApp Business number through Meta\u2019s sign-up window. Customers message you in text or by voice note, and Lydra turns each message into an order. Anything unclear waits in a Review inbox, and a customer asking to change an open order needs your approval.' },
      { icon: 'package', title: 'Orders and deliveries', body: 'See what is still to send, mark orders as sent, and open the customer\u2019s bill in WhatsApp, ready to send. Counter sales to walk-in customers take a few taps.' },
      { icon: 'users', title: 'Customers and areas', body: 'Every customer has a profile with their order history, their area, and a delivery location (a shared pin or an address) that opens in Maps. Import your customers from Excel.' },
      { icon: 'wallet', title: 'Payments and dues', body: 'Record payments, see what each customer owes month by month, and print or share a customer statement as a PDF.' },
      { icon: 'drop', title: 'Bottles and deposits', body: 'Keep the number of bottles and cylinders each customer holds, for every product, and the deposits (zamanat) you took, in one register.' },
      { icon: 'tag', title: 'Products and prices', body: 'Set up your bottles, cylinders and other items with their prices, and give a customer a special price: a percentage off, an amount off, extra, or a fixed price.' },
      { icon: 'receipt', title: 'Receipts and reports', body: 'Print receipts for 58 mm and 80 mm rolls or A4, and share a bill as a picture. See your sales in a report with charts, and download it as a PDF.' },
      { icon: 'device-mobile', title: 'Made for your phone', body: 'Install it like an app. Use it in English, Roman Urdu or Urdu, and keep taking orders when the connection is poor: they are saved on the phone and sent later.' },
    ],
  },
  ur: {
    title: 'خصوصیات',
    description: 'لیڈرا واٹر پانی اور ایل پی جی بیچنے والوں کے لیے کیا کرتا ہے: واٹس ایپ آرڈر، ڈیلیوری، گاہک، ادائیگیاں، بوتلوں کے ڈپازٹ، قیمتیں، رسیدیں اور رپورٹیں۔',
    intro: 'پانی یا گیس کی ڈیلیوری کے کاروبار کو جو کچھ چاہیے، ایک ہی جگہ اور آپ کی اپنی زبان میں۔',
    points: [
      { icon: 'chat-circle-dots', title: 'واٹس ایپ سے آرڈر', body: 'میٹا کی سائن اپ ونڈو کے ذریعے اپنا واٹس ایپ بزنس نمبر جوڑیں۔ گاہک آپ کو لکھ کر یا آواز کے پیغام میں آرڈر بھیجتے ہیں، اور لیڈرا ہر پیغام کو آرڈر بنا دیتا ہے۔ جو بات واضح نہ ہو وہ ریویو ان باکس میں رہتی ہے، اور کھلے آرڈر میں تبدیلی کی گاہک کی درخواست پر آپ کی منظوری لی جاتی ہے۔' },
      { icon: 'package', title: 'آرڈر اور ڈیلیوری', body: 'دیکھیں کیا بھیجنا باقی ہے، آرڈر کو بھیجا ہوا نشان زد کریں، اور گاہک کا بل واٹس ایپ میں بھیجنے کے لیے تیار کھولیں۔ کاؤنٹر پر آنے والے گاہکوں کی فروخت چند ٹیپ میں ہو جاتی ہے۔' },
      { icon: 'users', title: 'گاہک اور علاقے', body: 'ہر گاہک کی پروفائل میں اس کی آرڈر ہسٹری، اس کا علاقہ، اور ڈیلیوری کی جگہ (بھیجا ہوا پن یا پتہ) موجود ہے جو نقشے میں کھلتی ہے۔ اپنے گاہک ایکسل سے امپورٹ کریں۔' },
      { icon: 'wallet', title: 'ادائیگیاں اور واجبات', body: 'ادائیگیاں درج کریں، دیکھیں ہر گاہک کے ذمے ہر مہینے کتنی رقم ہے، اور گاہک کا اسٹیٹمنٹ پی ڈی ایف میں پرنٹ یا شیئر کریں۔' },
      { icon: 'drop', title: 'بوتلیں اور ڈپازٹ', body: 'ہر گاہک کے پاس ہر پروڈکٹ کی کتنی بوتلیں اور سلنڈر ہیں، اور آپ نے کتنا ڈپازٹ (ضمانت) لیا، سب ایک رجسٹر میں رکھیں۔' },
      { icon: 'tag', title: 'پروڈکٹ اور قیمتیں', body: 'اپنی بوتلیں، سلنڈر اور دوسری اشیاء قیمتوں کے ساتھ بنائیں، اور کسی گاہک کو خاص قیمت دیں: فیصد رعایت، رقم کی رعایت، اضافہ، یا مقررہ قیمت۔' },
      { icon: 'receipt', title: 'رسیدیں اور رپورٹیں', body: '58 ملی میٹر اور 80 ملی میٹر رول یا اے فور پر رسید پرنٹ کریں، اور بل کو تصویر کی شکل میں شیئر کریں۔ اپنی فروخت چارٹس کے ساتھ رپورٹ میں دیکھیں اور پی ڈی ایف ڈاؤن لوڈ کریں۔' },
      { icon: 'device-mobile', title: 'آپ کے فون کے لیے', body: 'اسے ایپ کی طرح انسٹال کریں۔ انگریزی، رومن اردو یا اردو میں استعمال کریں، اور کمزور کنکشن میں بھی آرڈر لیتے رہیں: وہ فون پر محفوظ ہوتے ہیں اور بعد میں بھیج دیے جاتے ہیں۔' },
    ],
  },
} as const satisfies Record<Lang, { title: string; description: string; intro: string; points: readonly { icon: FeatureIconName; title: string; body: string }[] }>;
