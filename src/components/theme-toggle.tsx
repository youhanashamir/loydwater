'use client';

/**
 * Light / dark switch. With no choice saved the site follows the system setting (the script in `[lang]/layout.tsx`); a click saves the visitor's choice.
 * Which icon shows comes from CSS (`dark:`), not state, so the server and client HTML always match.
 */
export function ThemeToggle({ label }: { label: string }) {
  const toggle = () => {
    const root = document.documentElement;
    const dark = !root.classList.contains('dark');
    root.classList.add('theme-anim');
    setTimeout(() => root.classList.remove('theme-anim'), 500);
    root.classList.toggle('dark', dark);
    try {
      localStorage.setItem('theme', dark ? 'dark' : 'light');
    } catch {} // private mode: the choice lasts until the page is closed
  };
  const icon = 'size-5 fill-none stroke-current stroke-2 [stroke-linecap:round] [stroke-linejoin:round]';
  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={label}
      title={label}
      className="grid size-11 place-items-center rounded-full border-2 border-foreground text-foreground transition-colors hover:bg-foreground hover:text-background focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring active:scale-95"
    >
      <svg aria-hidden viewBox="0 0 24 24" className={`${icon} dark:hidden`}>
        <path d="M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5Z" />
      </svg>
      <svg aria-hidden viewBox="0 0 24 24" className={`${icon} hidden dark:block`}>
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
      </svg>
    </button>
  );
}
