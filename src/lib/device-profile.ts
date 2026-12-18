export interface LiteInputs {
  /** `CSS.supports('backdrop-filter', 'blur(1px)')` */
  backdropFilter: boolean;
  /** `matchMedia('(prefers-reduced-motion: reduce)').matches` */
  reducedMotion: boolean;
  /** `navigator.deviceMemory` (GB, Chromium only) */
  deviceMemory?: number;
  hardwareConcurrency?: number;
  /** `navigator.connection.saveData` */
  saveData?: boolean;
}

/** S3.7: lite mode (solid bar, no spring) when ANY of the five signals says the phone is weak or asks for less. */
export function isLiteMode(i: LiteInputs): boolean {
  return (
    !i.backdropFilter ||
    i.reducedMotion ||
    (i.deviceMemory !== undefined && i.deviceMemory <= 2) ||
    (i.hardwareConcurrency !== undefined && i.hardwareConcurrency <= 2) ||
    i.saveData === true
  );
}

/** Reads the five signals from the browser. Browser only; the pure rule above is what is tested. */
export function readLiteMode(): boolean {
  const nav = navigator as Navigator & { deviceMemory?: number; connection?: { saveData?: boolean } };
  return isLiteMode({
    backdropFilter: CSS.supports('backdrop-filter', 'blur(1px)') || CSS.supports('-webkit-backdrop-filter', 'blur(1px)'),
    reducedMotion: matchMedia('(prefers-reduced-motion: reduce)').matches,
    deviceMemory: nav.deviceMemory,
    hardwareConcurrency: nav.hardwareConcurrency,
    saveData: nav.connection?.saveData,
  });
}
