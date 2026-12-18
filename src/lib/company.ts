/**
 * The company details Meta compares with the SECP/FBR certificate and Meta Business Suite, letter for letter. The one place they are
 * written: no page types them again. A value that starts with `TEMP` is temporary; the owner replaces it (list: TEMPORARY_VALUES.md).
 */
export const COMPANY = {
  legalName: 'TEMP Lydra Water legal business name',
  address: 'TEMP street address, Lahore, Pakistan',
  phone: 'TEMP +92 000 0000000', // the tel: link keeps only the digits and the +
  email: 'support@lydrawater.com', // from the owner's brief; still to be confirmed
  hours: 'TEMP Mon to Sat, 9:00 am to 6:00 pm (PKT)',
  appUrl: process.env.NEXT_PUBLIC_APP_URL ?? 'https://app.lydrawater.com',
} as const;

export const phoneHref = (phone: string) => `tel:${phone.replace(/[^\d+]/g, '')}`;
