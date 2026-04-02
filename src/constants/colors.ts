/**
 * @file constants/colors.ts
 * @description Design system color tokens — finance dashboard palette.
 * Navy/indigo primary for trust, green for income, rose for expenses,
 * cool gray surfaces. Single source of truth for all colors.
 */

export const COLORS = {
  /** Cool white base */
  paper: '#F8F9FC',
  /** Secondary surface — cards, sidebar */
  paper2: '#F1F3F9',

  /** Near-black text */
  ink: '#0F172A',
  /** Secondary / muted text */
  ink2: '#64748B',

  /** Primary accent — deep navy indigo */
  primary: '#3B52E5',
  /** Primary hover glow */
  primaryGlow: 'rgba(59, 82, 229, 0.15)',
  /** Primary soft background */
  primarySoft: 'rgba(59, 82, 229, 0.08)',

  /** Secondary accent — amber for highlights */
  secondary: '#F59E0B',

  /** Glass card background */
  glass: 'rgba(248, 249, 252, 0.80)',
  /** Subtle card overlay */
  surface: 'rgba(15, 23, 42, 0.03)',
  /** Card and divider borders */
  border: 'rgba(15, 23, 42, 0.08)',

  /** Semantic — income positive */
  income: '#059669',
  /** Income soft background */
  incomeSoft: 'rgba(5, 150, 105, 0.08)',
  /** Semantic — expense negative */
  expense: '#E11D48',
  /** Expense soft background */
  expenseSoft: 'rgba(225, 29, 72, 0.08)',
} as const;

/** Category-specific colors for charts and chips */
export const CATEGORY_COLORS: Record<string, string> = {
  'Food & Dining': '#F97316',
  Shopping: '#8B5CF6',
  Transportation: '#3B82F6',
  Entertainment: '#EC4899',
  Bills: '#6366F1',
  Healthcare: '#14B8A6',
  Education: '#0EA5E9',
  Salary: '#059669',
  Freelance: '#10B981',
  Investment: '#F59E0B',
  Other: '#94A3B8',
};
