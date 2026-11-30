/**
 * Centralized metadata for arbetsyta sections.
 * Single source of truth for "senast ändrat" dates shown on both
 * the overview (/arbetsyta/) and individual section pages.
 */

export interface ArbetsytaSektion {
  href: string;
  titel: string;
  beskrivning: string;
  status: 'aktiv' | 'utkast' | 'arkiv' | 'pågående' | 'komplement';
  /** ISO date string (YYYY-MM-DD) */
  senastAndrad: string;
}

/**
 * Format an ISO date string to Swedish human-readable format.
 * @example formatDatumSvenska('2026-09-15') => '15 sep 2026'
 */
export function formatDatumSvenska(isoDate: string): string {
  const months = [
    'jan', 'feb', 'mar', 'apr', 'maj', 'jun',
    'jul', 'aug', 'sep', 'okt', 'nov', 'dec',
  ];
  const [year, month, day] = isoDate.split('-');
  const monthIndex = parseInt(month, 10) - 1;
  const dayNum = parseInt(day, 10);
  return `${dayNum} ${months[monthIndex]} ${year}`;
}

export const MARK_SENAST_ANDRAD = '2026-11-23';
export const OFFMARKET_SENAST_ANDRAD = '2026-09-14';
export const EKONOMI_SENAST_ANDRAD = '2026-09-18';
export const IDEER_SENAST_ANDRAD = '2026-09-18';
export const KAPITAL_DETALJ_SENAST_ANDRAD = '2026-09-15';
export const MOTEN_SENAST_ANDRAD = '2026-11-22';
export const VISION_SENAST_ANDRAD = '2026-11-01';
export const EKOBYAR_SENAST_ANDRAD = '2026-10-07';
export const STUDIEBESOK_SENAST_ANDRAD = '2026-10-27';
export const STADGAR_SENAST_ANDRAD = '2026-11-30';

export const arbetsytaSektioner: ArbetsytaSektion[] = [
  {
    href: '/arbetsyta/stadgar/',
    titel: 'Förslag till stadgar',
    beskrivning: 'Utkast till stadgar för föreningen under bildande. Diskuteras på mötet 3 december 2026.',
    status: 'utkast',
    senastAndrad: STADGAR_SENAST_ANDRAD,
  },
  {
    href: '/arbetsyta/vision/',
    titel: 'Vision och principer',
    beskrivning: 'Utkast till gemensam vision och åtta principer, sammanställt 1 november 2026.',
    status: 'utkast',
    senastAndrad: VISION_SENAST_ANDRAD,
  },
  {
    href: '/arbetsyta/moten/',
    titel: 'Mötesanteckningar',
    beskrivning: 'Punkter från styrelsens veckomöten – vad vi pratat om och vad vi ska göra.',
    status: 'aktiv',
    senastAndrad: MOTEN_SENAST_ANDRAD,
  },
  {
    href: '/arbetsyta/studiebesok/',
    titel: 'Frågor vid studiebesök',
    beskrivning: 'Frågor att ta med vid studiebesök hos befintliga gemenskaper.',
    status: 'aktiv',
    senastAndrad: STUDIEBESOK_SENAST_ANDRAD,
  },
  {
    href: '/arbetsyta/mark/',
    titel: 'Markspaning',
    beskrivning: 'Prospekt och utvärderingar av markområden för ekobyprojektet.',
    status: 'aktiv',
    senastAndrad: MARK_SENAST_ANDRAD,
  },
  {
    href: '/arbetsyta/mark/offmarket/',
    titel: 'Långsiktiga markägare',
    beskrivning: 'Dialog med gods, stiftelser och kyrka om vård och nyttjanderätt.',
    status: 'aktiv',
    senastAndrad: OFFMARKET_SENAST_ANDRAD,
  },
  {
    href: '/arbetsyta/ekonomi/',
    titel: 'Ekonomi & kalkyler',
    beskrivning: 'Kapitalkalkyler, finansieringsmodeller och budget för ekobyns förvärv.',
    status: 'aktiv',
    senastAndrad: EKONOMI_SENAST_ANDRAD,
  },
  {
    href: '/arbetsyta/ideer/',
    titel: 'Idébank',
    beskrivning: 'Intäktsidéer, verksamhetsplaner och resiliensstrategi för ekobymarken.',
    status: 'aktiv',
    senastAndrad: IDEER_SENAST_ANDRAD,
  },
  {
    href: '/arbetsyta/inspiration/ekobyar/',
    titel: 'Svenska ekobyar',
    beskrivning: 'Referenslista över svenska ekobyar och boendegemenskaper för inspiration.',
    status: 'aktiv',
    senastAndrad: EKOBYAR_SENAST_ANDRAD,
  },
];

export function statusLabel(status: ArbetsytaSektion['status']): string {
  const labels: Record<ArbetsytaSektion['status'], string> = {
    utkast: 'Utkast',
    aktiv: 'Aktiv',
    arkiv: 'Arkiverad',
    pågående: 'Pågående',
    komplement: 'Komplement',
  };
  return labels[status] || status;
}
