/**
 * @file constants/typography.ts
 * @description Design system typography tokens — finance dashboard.
 * Plus Jakarta Sans for headings (modern, professional), Inter for body
 * (highly readable at all sizes). Clean, trustworthy finance aesthetic.
 */

export const FONTS = {
  /** Display / Hero headings — bold, professional */
  display: '"Plus Jakarta Sans", sans-serif',
  /** Section headings, labels, buttons */
  heading: '"Plus Jakarta Sans", sans-serif',
  /** Body text — clean, highly readable */
  body: '"Inter", sans-serif',
} as const;

export const FONT_SIZES = {
  /** Hero / display heading */
  hero: 'clamp(32px, 5vw, 56px)',
  /** Page title */
  h1: 'clamp(28px, 4vw, 44px)',
  /** Section heading */
  h2: 'clamp(22px, 3vw, 32px)',
  /** Sub-section heading */
  h3: 'clamp(18px, 2.5vw, 24px)',
  /** Card title */
  h4: 'clamp(15px, 1.5vw, 18px)',
  /** Body large */
  bodyLg: '16px',
  /** Body default */
  body: '14px',
  /** Body small */
  bodySm: '13px',
  /** Caption / label */
  caption: '12px',
  /** Overline / tag */
  overline: '11px',
} as const;

export const FONT_WEIGHTS = {
  regular: 400,
  medium: 500,
  semiBold: 600,
  bold: 700,
  extraBold: 800,
} as const;

export const LETTER_SPACING = {
  /** Tight — for large display headings */
  tight: '-0.5px',
  /** Normal — body text */
  normal: '0px',
  /** Wide — for labels and overlines */
  wide: '0.5px',
  /** Extra wide — small caps, tags */
  extraWide: '1px',
} as const;

export const LINE_HEIGHTS = {
  /** Display headings */
  display: 1.1,
  /** Headings */
  heading: 1.25,
  /** Body text */
  body: 1.6,
  /** Compact — labels, chips */
  compact: 1.3,
} as const;

/** Google Fonts import URL */
export const GOOGLE_FONTS_URL =
  'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@500;600;700;800&display=swap';
