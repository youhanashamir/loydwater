import type { Lang } from './i18n';

/**
 * The home page's words. `intro` must equal the app description submitted to Meta word for word: the one below is temporary (it starts
 * with `TEMP`), the owner replaces it (TEMPORARY_VALUES.md). The points are written from what the product does today.
 */
export const HOME_TEXTS = {
  en: {
    headline: 'Orders, deliveries and payments for water and LPG sellers',
    intro: 'TEMP Lydra Water is software for drinking water and gas suppliers. Customers order on WhatsApp, and you manage the orders, deliveries, bottles and payments in one place.',
    eyebrow: 'For water and LPG sellers',
    accent: 'water and LPG',
    how: {
      heading: 'How it works',
      steps: [
        { title: 'A customer messages you', body: 'Your customers order on WhatsApp, in text or by voice note, as they do today.' },
        { title: 'Lydra makes the order', body: 'Each message becomes an order in your list. Anything unclear waits for you to check.' },
        { title: 'You deliver and get paid', body: 'Mark the order as sent, record the payment, and see who owes what and which bottles are out.' },
      ],
    },
    cta: { heading: 'Ready to put your orders in one place?', primary: 'Get started', secondary: 'Contact us' },
    getStarted: 'Get started',
    login: 'Login',
    visual: {
      alt: 'An example: a customer\u2019s WhatsApp message, and the order Lydra makes from it.',
      initial: 'A',
      name: 'Ahmed Khan',
      sub: 'WhatsApp',
      messages: ['Assalam o alaikum, 2 bottle 19 litre bhej do', 'Gulberg, Block C'],
      time: '10:42',
      cardTitle: 'New order',
      cardBadge: 'From WhatsApp',
      item: '19 Litre Bottle \u00d7 2',
      detail: 'Refill \u00b7 Gulberg',
      status: 'To send',
    },
    points: [
      { title: 'Orders from WhatsApp', body: 'Customers message your WhatsApp number in text or by voice note. Lydra turns each message into an order, and anything unclear waits for you to check.' },
      { title: 'Orders and deliveries', body: 'See what to send today, mark orders as sent, and open the customer’s bill in WhatsApp, ready to send.' },
      { title: 'Customers and payments', body: 'Every customer has an order history, what they owe and the payments they made, so you always know who has paid.' },
      { title: 'Bottles and deposits', body: 'Keep track of how many bottles each customer holds and the deposits you took.' },
    ],
  },
  ur: {
    headline: 'پانی اور ایل پی جی بیچنے والوں کے لیے آرڈر، ڈیلیوری اور ادائیگیاں',
    intro: 'TEMP لیڈرا واٹر پینے کے پانی اور گیس سپلائی کرنے والوں کے لیے سافٹ ویئر ہے۔ گاہک واٹس ایپ پر آرڈر دیتے ہیں، اور آپ آرڈر، ڈیلیوری، بوتلیں اور ادائیگیاں ایک ہی جگہ سنبھالتے ہیں۔',
    eyebrow: 'پانی اور ایل پی جی بیچنے والوں کے لیے',
    accent: 'آرڈر، ڈیلیوری اور ادائیگیاں',
    how: {
      heading: 'یہ کیسے کام کرتا ہے',
      steps: [
        { title: 'گاہک آپ کو پیغام بھیجتا ہے', body: 'آپ کے گاہک واٹس ایپ پر لکھ کر یا آواز کے پیغام میں آرڈر دیتے ہیں، جیسے وہ آج دیتے ہیں۔' },
        { title: 'لیڈرا آرڈر بناتا ہے', body: 'ہر پیغام آپ کی فہرست میں ایک آرڈر بن جاتا ہے۔ جو بات واضح نہ ہو وہ آپ کے دیکھنے کے لیے رکھی جاتی ہے۔' },
        { title: 'آپ ڈیلیور کرتے ہیں اور ادائیگی لیتے ہیں', body: 'آرڈر کو بھیجا ہوا نشان زد کریں، ادائیگی درج کریں، اور دیکھیں کس کے ذمے کتنی رقم ہے اور کون سی بوتلیں باہر ہیں۔' },
      ],
    },
    cta: { heading: 'کیا آپ اپنے آرڈر ایک جگہ رکھنے کے لیے تیار ہیں؟', primary: 'شروع کریں', secondary: 'ہم سے رابطہ کریں' },
    getStarted: 'شروع کریں',
    login: 'لاگ ان',
    visual: {
      alt: 'ایک مثال: گاہک کا واٹس ایپ پیغام، اور اس سے لیڈرا کا بنایا ہوا آرڈر۔',
      initial: 'ا',
      name: 'احمد خان',
      sub: 'واٹس ایپ',
      messages: ['السلام علیکم، 19 لیٹر کی 2 بوتل بھیج دیں', 'گلبرگ، بلاک سی'],
      time: '10:42',
      cardTitle: 'نیا آرڈر',
      cardBadge: 'واٹس ایپ سے',
      item: '19 لیٹر بوتل × 2',
      detail: 'ری فل · گلبرگ',
      status: 'بھیجنا باقی',
    },
    points: [
      { title: 'واٹس ایپ سے آرڈر', body: 'گاہک آپ کے واٹس ایپ نمبر پر لکھ کر یا آواز کے پیغام میں آرڈر بھیجتے ہیں۔ لیڈرا ہر پیغام کو آرڈر بنا دیتا ہے، اور جو بات واضح نہ ہو وہ آپ کے دیکھنے کے لیے رکھی جاتی ہے۔' },
      { title: 'آرڈر اور ڈیلیوری', body: 'دیکھیں آج کیا بھیجنا ہے، آرڈر کو بھیجا ہوا نشان زد کریں، اور گاہک کا بل واٹس ایپ میں بھیجنے کے لیے تیار کھولیں۔' },
      { title: 'گاہک اور ادائیگیاں', body: 'ہر گاہک کی آرڈر ہسٹری، اس کے ذمے رقم اور اس کی ادائیگیاں موجود ہیں، تاکہ آپ کو ہمیشہ پتہ ہو کس نے ادا کیا۔' },
      { title: 'بوتلیں اور ڈپازٹ', body: 'ہر گاہک کے پاس کتنی بوتلیں ہیں اور آپ نے کتنا ڈپازٹ لیا، اس کا حساب رکھیں۔' },
    ],
  },
} as const satisfies Record<Lang, { headline: string; intro: string; eyebrow: string; accent: string; how: { heading: string; steps: readonly { title: string; body: string }[] }; cta: { heading: string; primary: string; secondary: string }; getStarted: string; login: string; visual: HeroVisual; points: readonly { title: string; body: string }[] }>;

/** The words inside the hero's drawn phone (a sample message and the order made from it). */
export type HeroVisual = { alt: string; initial: string; name: string; sub: string; messages: readonly string[]; time: string; cardTitle: string; cardBadge: string; item: string; detail: string; status: string };
