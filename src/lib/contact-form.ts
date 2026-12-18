// Server only (the action imports it): the form's rules, built with `zod`. The client form imports `contact-form-state.ts`, never this file.
import { z } from 'zod';
import { CONTACT_TEXTS } from './contact-texts';
import { LIMITS } from './contact-form-state';
import type { Lang } from './i18n';

/** The form's rules, with the messages in the visitor's language. `website` is the honeypot: a human never fills it. */
export function contactSchema(lang: Lang) {
  const c = CONTACT_TEXTS[lang];
  return z.object({
    name: z.string().trim().min(1, c.errRequired).max(LIMITS.name, c.errTooLong),
    email: z.string().trim().min(1, c.errRequired).max(LIMITS.email, c.errTooLong).pipe(z.email(c.errEmail)),
    message: z.string().trim().min(1, c.errRequired).min(LIMITS.minMessage, c.errShort).max(LIMITS.message, c.errTooLong),
    website: z.string().max(0).optional(),
  });
}
