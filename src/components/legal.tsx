import { Children, isValidElement } from 'react';
import { Page } from '@/components/page';

/** An anchor id from a section title: "3. How we use the WhatsApp Business Platform" -> "how-we-use-the-whatsapp-business-platform". */
const slug = (title: string) => title.toLowerCase().replace(/^\d+\.\s*/, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

/**
 * The wrapper of a legal page (English only): the title, the "last updated" date, the draft notice, a short "On this page" list built from its
 * `Section`s, and a reading column. Remove the notice when the owner has had the text reviewed.
 */
export function LegalPage({ title, updated, children }: { title: string; updated: string; children: React.ReactNode }) {
  const sections = Children.toArray(children).filter((c) => isValidElement<{ title?: string }>(c) && c.type === Section) as React.ReactElement<{ title: string }>[];
  return (
    <Page title={title}>
      <div className="max-w-[42rem] text-[1.0625rem] leading-8">
        <p className="text-sm text-muted-foreground">Last updated: {updated}</p>
        <p className="mt-4 rounded-xl border border-dashed bg-card p-4 text-sm leading-6">TEMP Draft: this text has not been reviewed by a lawyer yet. Remove this notice once it has.</p>
        {sections.length > 3 && (
          <nav aria-label="On this page" className="mt-6 rounded-2xl border bg-card p-5">
            <p className="text-sm font-semibold">On this page</p>
            <ol className="mt-3 list-none space-y-1 text-sm leading-6 sm:columns-2 sm:gap-8">
              {sections.map((s) => (
                <li key={s.props.title} className="break-inside-avoid">
                  <a href={`#${slug(s.props.title)}`} className="link inline-block py-1 text-muted-foreground hover:text-foreground">
                    {s.props.title}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        )}
        <div className="mt-8 space-y-4">{children}</div>
      </div>
    </Page>
  );
}

export function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section id={slug(title)} className="scroll-mt-6 space-y-3 border-t pt-8">
      <h2 className="text-heading">{title}</h2>
      {children}
    </section>
  );
}

export const Steps = ({ children }: { children: React.ReactNode }) => <ol className="list-decimal space-y-3 ps-6">{children}</ol>;

export const List = ({ children }: { children: React.ReactNode }) => <ul className="list-disc space-y-2 ps-6">{children}</ul>;
