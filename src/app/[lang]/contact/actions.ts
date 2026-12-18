'use server';

import { headers } from 'next/headers';
import nodemailer from 'nodemailer';
import { CONTACT_TEXTS } from '@/lib/contact-texts';
import { contactSchema } from '@/lib/contact-form';
import { FIELDS, type Field, type FormState } from '@/lib/contact-form-state';
import { isLang } from '@/lib/i18n';

// shortcut: the limit is counted in this server's memory, so each instance counts on its own and a restart forgets it; upgrade to a shared store (or a Cloudflare rule) if the form is abused.
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const recent = new Map<string, number[]>();

function tooMany(ip: string) {
  const now = Date.now();
  const hits = (recent.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  if (hits.length >= MAX_PER_WINDOW) return true;
  recent.set(ip, [...hits, now]);
  return false;
}

/** One header-safe line (a name must never add a header to the mail). */
const oneLine = (s: string) => s.replace(/[\r\n]+/g, ' ');

export async function sendContact(_prev: FormState, formData: FormData): Promise<FormState> {
  const text = (key: string) => (typeof formData.get(key) === 'string' ? (formData.get(key) as string) : '');
  const lang = text('lang');
  const values = Object.fromEntries(FIELDS.map((f) => [f, text(f)])) as Record<Field, string>;
  if (!isLang(lang)) return { status: 'error', errors: {}, values };
  const c = CONTACT_TEXTS[lang];

  const parsed = contactSchema(lang).safeParse({ ...values, website: text('website') });
  if (!parsed.success) {
    // a filled honeypot is a bot: answer as if it worked and send nothing
    if (text('website')) return { status: 'sent', errors: {}, values: { name: '', email: '', message: '' } };
    const errors: FormState['errors'] = {};
    for (const issue of parsed.error.issues) {
      const field = issue.path[0] as Field;
      if ((FIELDS as readonly string[]).includes(field)) errors[field] ??= issue.message;
    }
    return { status: 'error', errors, values };
  }

  const ip = (await headers()).get('x-forwarded-for')?.split(',')[0]?.trim() || 'unknown';
  if (tooMany(ip)) return { status: 'error', errors: { form: c.errRate }, values };

  const { SMTP_HOST, SMTP_PORT, SMTP_SECURE, SMTP_USER, SMTP_PASS, CONTACT_TO, CONTACT_FROM } = process.env;
  if (!SMTP_HOST || !CONTACT_TO || !CONTACT_FROM) {
    console.error('contact form: SMTP_HOST, CONTACT_TO and CONTACT_FROM are not set, the message was not sent');
    return { status: 'error', errors: { form: c.errUnavailable }, values };
  }
  try {
    await nodemailer
      .createTransport({ host: SMTP_HOST, port: Number(SMTP_PORT) || 587, secure: SMTP_SECURE === 'true', auth: SMTP_USER ? { user: SMTP_USER, pass: SMTP_PASS } : undefined })
      .sendMail({
        from: CONTACT_FROM,
        to: CONTACT_TO,
        replyTo: parsed.data.email,
        subject: `Website contact: ${oneLine(parsed.data.name)}`,
        text: `Name: ${oneLine(parsed.data.name)}\nEmail: ${parsed.data.email}\nPage language: ${lang}\n\n${parsed.data.message}`,
      });
  } catch (err) {
    console.error('contact form: sending failed', err instanceof Error ? err.message : err);
    return { status: 'error', errors: { form: c.errUnavailable }, values };
  }
  return { status: 'sent', errors: {}, values: { name: '', email: '', message: '' } };
}
