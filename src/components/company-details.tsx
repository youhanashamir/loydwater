import { AppIcon } from '@/components/icons/app-icon';
import { FEATURE_ICONS } from '@/components/icons/feature-icons';
import { COMPANY, phoneHref } from '@/lib/company';
import { TEXTS, type Lang } from '@/lib/i18n';

const LINK = 'inline-block py-0.5 transition-colors hover:text-foreground hover:underline hover:underline-offset-4';

/**
 * The legal name and the contact rows, from `lib/company.ts`. The footer and the Contact page both show it, so it is written once:
 * `variant="rows"` (the footer) is a plain label / value grid, `variant="card"` (the Contact page) is a list with an icon on each row.
 * The details are the registered English text in both languages; numbers and emails stay left-to-right inside Urdu.
 */
export function CompanyDetails({ lang, variant = 'rows' }: { lang: Lang; variant?: 'rows' | 'card' }) {
  const t = TEXTS[lang];
  if (variant === 'card') {
    const rows = [
      { icon: FEATURE_ICONS['map-pin'], label: t.address, value: <span dir="ltr">{COMPANY.address}</span> },
      { icon: FEATURE_ICONS.phone, label: t.phone, value: <a href={phoneHref(COMPANY.phone)} dir="ltr" className={LINK}>{COMPANY.phone}</a> },
      { icon: 'envelope-simple' as const, label: t.email, value: <a href={`mailto:${COMPANY.email}`} dir="ltr" className={LINK}>{COMPANY.email}</a> },
      { icon: FEATURE_ICONS.clock, label: t.hours, value: <span dir="ltr">{COMPANY.hours}</span> },
    ];
    return (
      <>
        <p className="font-semibold">{COMPANY.legalName}</p>
        <address className="mt-4 space-y-4 not-italic">
          {rows.map((row) => (
            <div key={row.label} className="flex items-start gap-3">
              <span aria-hidden className="grid size-10 shrink-0 place-items-center rounded-xl bg-accent text-primary">
                <AppIcon name={row.icon} size={20} />
              </span>
              <div className="min-w-0">
                <p className="text-sm text-muted-foreground">{row.label}</p>
                {/* `anywhere` (not `break-words`) lets a long email shrink the box: on Urdu pages its Latin letters are set in the wider Nastaliq font */}
                <p className="text-start [overflow-wrap:anywhere]">{row.value}</p>
              </div>
            </div>
          ))}
        </address>
      </>
    );
  }
  return (
    <>
      <p className="font-semibold text-foreground">{COMPANY.legalName}</p>
      <address className="mt-3 grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 not-italic">
        <span>{t.address}</span>
        <span dir="ltr" className="text-start">{COMPANY.address}</span>
        <span>{t.phone}</span>
        <a href={phoneHref(COMPANY.phone)} dir="ltr" className={`text-start ${LINK}`}>{COMPANY.phone}</a>
        <span>{t.email}</span>
        <a href={`mailto:${COMPANY.email}`} dir="ltr" className={`text-start ${LINK}`}>{COMPANY.email}</a>
        <span>{t.hours}</span>
        <span dir="ltr" className="text-start">{COMPANY.hours}</span>
      </address>
    </>
  );
}
