import type { Lang } from './i18n';

/**
 * The Contact page's words. `about` is temporary (it starts with `TEMP`): the owner writes the real company background
 * (TEMPORARY_VALUES.md). The address, phone, email and hours are not here: they come from `lib/company.ts`.
 */
export const CONTACT_TEXTS = {
  en: {
    title: 'Contact us',
    description: 'How to reach Lydra Water: our address in Lahore, phone, email and support hours.',
    aboutHeading: 'About us',
    about: 'TEMP Lydra Water is software for drinking water and gas suppliers in Pakistan, made in Lahore. We help delivery businesses run their orders, bottles and payments from WhatsApp.',
    detailsHeading: 'Contact details',
    customerLine: 'Already use Lydra?',
    login: 'Log in',
    formHeading: 'Send us a message',
    nameLabel: 'Your name',
    emailLabel: 'Your email',
    messageLabel: 'Message',
    send: 'Send message',
    sending: 'Sending...',
    sent: 'Thank you. Your message was sent, and we will reply to your email.',
    errRequired: 'Please fill this in.',
    errEmail: 'Please enter a valid email address.',
    errTooLong: 'This is too long.',
    errShort: 'Please write at least 10 characters.',
    errRate: 'Too many messages. Please try again in a few minutes.',
    errUnavailable: 'The message could not be sent right now. Please try again later, or email us directly.',
  },
  ur: {
    title: 'ہم سے رابطہ کریں',
    description: 'لیڈرا واٹر سے رابطے کا طریقہ: لاہور میں ہمارا پتہ، فون، ای میل اور سپورٹ کے اوقات۔',
    aboutHeading: 'ہمارے بارے میں',
    about: 'TEMP لیڈرا واٹر پاکستان میں پینے کے پانی اور گیس سپلائی کرنے والوں کے لیے سافٹ ویئر ہے، جو لاہور میں بنایا گیا ہے۔ ہم ڈیلیوری کے کاروبار کو واٹس ایپ سے آرڈر، بوتلیں اور ادائیگیاں سنبھالنے میں مدد دیتے ہیں۔',
    detailsHeading: 'رابطے کی تفصیل',
    customerLine: 'کیا آپ پہلے سے لیڈرا استعمال کرتے ہیں؟',
    login: 'لاگ ان کریں',
    formHeading: 'ہمیں پیغام بھیجیں',
    nameLabel: 'آپ کا نام',
    emailLabel: 'آپ کی ای میل',
    messageLabel: 'پیغام',
    send: 'پیغام بھیجیں',
    sending: 'بھیجا جا رہا ہے...',
    sent: 'شکریہ۔ آپ کا پیغام بھیج دیا گیا ہے، ہم آپ کی ای میل پر جواب دیں گے۔',
    errRequired: 'براہ کرم اسے بھریں۔',
    errEmail: 'براہ کرم درست ای میل پتہ لکھیں۔',
    errTooLong: 'یہ بہت لمبا ہے۔',
    errShort: 'براہ کرم کم از کم 10 حروف لکھیں۔',
    errRate: 'بہت زیادہ پیغامات۔ براہ کرم چند منٹ بعد دوبارہ کوشش کریں۔',
    errUnavailable: 'پیغام اس وقت نہیں بھیجا جا سکا۔ براہ کرم بعد میں کوشش کریں، یا ہمیں براہ راست ای میل کریں۔',
  },
} as const satisfies Record<Lang, Record<string, string>>;
