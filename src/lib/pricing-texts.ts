import type { Lang } from './i18n';

/**
 * The Pricing page's words. `price` and `trial` are temporary (they start with `TEMP`): the owner enters the real price
 * (TEMPORARY_VALUES.md). The Meta part follows Meta's own pricing page as read on 14 December 2026 and links to it; check it again before
 * publishing, because Meta changes it (it announced rate changes from 1 January 2027).
 */
export const PRICING_TEXTS = {
  en: {
    title: 'Pricing',
    description: 'What Lydra Water costs, and how WhatsApp message costs work: Meta bills you directly for your own WhatsApp Business number.',
    intro: 'One simple subscription for your delivery business. WhatsApp message costs are separate and go to Meta, not to us.',
    planName: 'Lydra Water subscription',
    price: 'TEMP Rs 0,000 per month',
    included: ['Every feature on the Features page', 'English, Roman Urdu and Urdu', 'Support by email'],
    trial: 'TEMP Start with a free trial. We tell you how long it is when you sign up.',
    howYouPay: 'You pay Lydra directly, and we record your payment. There is no online payment on this website.',
    getStarted: 'Get started',
    metaHeading: 'WhatsApp costs are separate',
    metaIntro: 'The WhatsApp Business number you connect is yours, and Meta bills you directly for the messages on it. Lydra does not charge for them and adds nothing to them. As Meta describes it today:',
    metaPoints: [
      'Messages your customers send you are free.',
      'Every business phone number gets 1,000 free service messages a month (plain replies within 24 hours of a customer\u2019s message). After those, Meta charges a small amount per message, so your WhatsApp Business account needs a payment method.',
      'Template messages are charged by Meta for each message, and the price depends on the country.',
      'The only message Lydra sends to your customers is the monthly bill, when you turn it on. It is a plain message inside that 24-hour window, so it counts as a service message.',
    ],
    metaLink: 'Meta\u2019s current WhatsApp pricing',
    metaChecked: 'Checked on 14 December 2026. Meta can change its prices; the link above always has the latest.',
  },
  ur: {
    title: 'قیمتیں',
    description: 'لیڈرا واٹر کی قیمت کیا ہے، اور واٹس ایپ پیغامات کا خرچ کیسے کام کرتا ہے: میٹا آپ کے اپنے واٹس ایپ بزنس نمبر کا بل براہ راست آپ کو بھیجتا ہے۔',
    intro: 'آپ کے ڈیلیوری کے کاروبار کے لیے ایک سادہ سبسکرپشن۔ واٹس ایپ پیغامات کا خرچ الگ ہے اور میٹا کو جاتا ہے، ہمیں نہیں۔',
    planName: 'لیڈرا واٹر سبسکرپشن',
    price: 'TEMP 0,000 روپے ماہانہ',
    included: ['خصوصیات کے صفحے کی ہر خصوصیت', 'انگریزی، رومن اردو اور اردو', 'ای میل پر سپورٹ'],
    trial: 'TEMP مفت آزمائش سے شروع کریں۔ سائن اپ کے وقت ہم بتائیں گے کہ وہ کتنی لمبی ہے۔',
    howYouPay: 'آپ لیڈرا کو براہ راست ادائیگی کرتے ہیں اور ہم آپ کی ادائیگی درج کرتے ہیں۔ اس ویب سائٹ پر آن لائن ادائیگی نہیں ہے۔',
    getStarted: 'شروع کریں',
    metaHeading: 'واٹس ایپ کا خرچ الگ ہے',
    metaIntro: 'جو واٹس ایپ بزنس نمبر آپ جوڑتے ہیں وہ آپ کا اپنا ہے، اور میٹا اس پر پیغامات کا بل براہ راست آپ کو بھیجتا ہے۔ لیڈرا اس کا کچھ نہیں لیتا اور اس میں کچھ نہیں ملاتا۔ جیسا کہ میٹا آج بیان کرتا ہے:',
    metaPoints: [
      'آپ کے گاہک آپ کو جو پیغامات بھیجتے ہیں وہ مفت ہیں۔',
      'ہر بزنس فون نمبر کو ہر مہینے 1,000 مفت سروس پیغامات ملتے ہیں (گاہک کے پیغام کے 24 گھنٹوں کے اندر سادہ جوابات)۔ اس کے بعد میٹا ہر پیغام پر تھوڑی رقم لیتا ہے، اس لیے آپ کے واٹس ایپ بزنس اکاؤنٹ میں ادائیگی کا طریقہ ہونا چاہیے۔',
      'ٹیمپلیٹ پیغامات پر میٹا ہر پیغام کی قیمت لیتا ہے، اور قیمت ملک کے مطابق ہوتی ہے۔',
      'لیڈرا آپ کے گاہکوں کو صرف ماہانہ بل کا پیغام بھیجتا ہے، جب آپ اسے آن کریں۔ یہ اسی 24 گھنٹے کی مدت کے اندر ایک سادہ پیغام ہوتا ہے، اس لیے سروس پیغام میں شمار ہوتا ہے۔',
    ],
    metaLink: 'میٹا کی واٹس ایپ کی موجودہ قیمتیں',
    metaChecked: '14 دسمبر 2026 کو دیکھا گیا۔ میٹا اپنی قیمتیں بدل سکتا ہے؛ اوپر کے لنک پر ہمیشہ تازہ ترین ہوتی ہیں۔',
  },
} as const satisfies Record<Lang, { title: string; description: string; intro: string; planName: string; price: string; included: readonly string[]; trial: string; howYouPay: string; getStarted: string; metaHeading: string; metaIntro: string; metaPoints: readonly string[]; metaLink: string; metaChecked: string }>;
