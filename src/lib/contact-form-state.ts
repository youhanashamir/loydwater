// The contact form's shared pieces, with no imports: the client form and the server action both use them, and the browser must not download `zod` for them
// (the schema is in `contact-form.ts`, used only by the server action).
export const LIMITS = { name: 100, email: 254, message: 2000, minMessage: 10 } as const;
export const FIELDS = ['name', 'email', 'message'] as const;
export type Field = (typeof FIELDS)[number];

/** What the form shows after a submit: the message to show (field errors, or `form` for one under the button), and what the visitor typed so it is not lost. */
export type FormState = { status: 'idle' | 'sent' | 'error'; errors: Partial<Record<Field | 'form', string>>; values: Record<Field, string> };
export const EMPTY: FormState = { status: 'idle', errors: {}, values: { name: '', email: '', message: '' } };
