'use client';

import { useActionState } from 'react';
import { sendContact } from '@/app/[lang]/contact/actions';
import { AppIcon, type IconPath } from '@/components/icons/app-icon';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { CONTACT_TEXTS } from '@/lib/contact-texts';
import { EMPTY, LIMITS, type Field } from '@/lib/contact-form-state';
import type { Lang } from '@/lib/i18n';

/**
 * The contact form: the server checks it (`actions.ts`); a failed send keeps what the visitor typed. The two state icons are passed in by the server page
 * (`warning`, `ok`), so this client file does not pull an icon file into the bundle.
 */
export function ContactForm({ lang, icons }: { lang: Lang; icons: { warning: IconPath; ok: IconPath } }) {
  const c = CONTACT_TEXTS[lang];
  const [state, action, pending] = useActionState(sendContact, EMPTY);

  // After a submit React resets the form to the `defaultValue`s of the new state: the typed text after an error, empty after a send.
  const field = (name: Field, label: string, input: React.ReactNode) => (
    <div className="space-y-2">
      <Label htmlFor={name}>{label}</Label>
      {input}
      {state.errors[name] && (
        <p id={`${name}-error`} role="alert" className="flex items-start gap-1.5 text-sm text-destructive">
          <AppIcon name={icons.warning} weight="fill" size={16} className="mt-1 shrink-0" />
          {state.errors[name]}
        </p>
      )}
    </div>
  );
  const common = (name: Field, max: number) =>
    ({ id: name, name, maxLength: max + 1, defaultValue: state.values[name], 'aria-invalid': !!state.errors[name], 'aria-describedby': state.errors[name] ? `${name}-error` : undefined, required: true }) as const;

  return (
    <form action={action} noValidate className="space-y-5">
      <input type="hidden" name="lang" value={lang} />
      {/* The honeypot: hidden from people and screen readers, bots fill it. */}
      <div aria-hidden className="absolute -start-[9999px] h-0 w-0 overflow-hidden">
        <label>
          Website <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      {field('name', c.nameLabel, <Input {...common('name', LIMITS.name)} autoComplete="name" dir="auto" />)}
      {field('email', c.emailLabel, <Input {...common('email', LIMITS.email)} type="email" autoComplete="email" dir="ltr" className="text-start" />)}
      {field('message', c.messageLabel, <Textarea {...common('message', LIMITS.message)} rows={6} dir="auto" />)}
      {state.errors.form && (
        <p role="alert" className="flex items-start gap-3 rounded-xl bg-destructive/10 p-4 text-sm text-destructive">
          <AppIcon name={icons.warning} weight="fill" size={20} className="mt-0.5 shrink-0" />
          {state.errors.form}
        </p>
      )}
      {state.status === 'sent' && (
        <p role="status" className="flex items-start gap-3 rounded-xl bg-accent p-4 text-sm font-medium text-accent-foreground">
          <AppIcon name={icons.ok} weight="fill" size={20} className="mt-0.5 shrink-0 text-primary" />
          {c.sent}
        </p>
      )}
      <Button type="submit" size="lg" disabled={pending} aria-busy={pending}>
        {pending && <span aria-hidden className="size-4 rounded-full border-2 border-current border-t-transparent motion-safe:animate-spin" />}
        {pending ? c.sending : c.send}
      </Button>
    </form>
  );
}
