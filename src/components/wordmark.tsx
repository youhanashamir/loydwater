import { cn } from '@/lib/utils';

/** The brand mark: a water drop and "Lydra Water". A stand-in until the owner supplies a logo (TEMPORARY_VALUES.md §1k): replace the body of this one component. */
export function Wordmark({ className }: { className?: string }) {
  return (
    <span dir="ltr" className={cn('inline-flex items-center gap-2 font-sans text-xl leading-none tracking-tight', className)}>
      <svg width="26" height="26" viewBox="0 0 24 24" aria-hidden="true" className="shrink-0">
        <path d="M12 2.5S5 10.2 5 15a7 7 0 0 0 14 0c0-4.8-7-12.5-7-12.5Z" style={{ fill: 'var(--primary)' }} />
        <path d="M8.6 14.6a3.4 3.4 0 0 0 2.4 3.3" fill="none" style={{ stroke: 'var(--primary-foreground)' }} strokeWidth="1.8" strokeLinecap="round" />
      </svg>
      <span>
        <span className="font-semibold">Lydra</span> <span className="font-normal text-muted-foreground">Water</span>
      </span>
    </span>
  );
}
