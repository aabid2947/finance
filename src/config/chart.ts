/**
 * @file config/chart.ts
 * @description Recharts shared configuration — finance dashboard palette.
 * High-contrast axis text, consistent tooltip styling, accessible colors.
 */

import type { CSSProperties } from 'react';

export const CHART_COLORS = {
  income: '#059669',
  expense: '#E11D48',
  balance: '#3B52E5',
  balanceGradientStart: 'rgba(59, 82, 229, 0.20)',
  balanceGradientEnd: 'rgba(59, 82, 229, 0.0)',
  incomeGradientStart: 'rgba(5, 150, 105, 0.18)',
  incomeGradientEnd: 'rgba(5, 150, 105, 0.0)',
  expenseGradientStart: 'rgba(225, 29, 72, 0.15)',
  expenseGradientEnd: 'rgba(225, 29, 72, 0.0)',
  grid: 'rgba(15, 23, 42, 0.06)',
  axis: '#475569',
  cursor: 'rgba(15, 23, 42, 0.06)',
} as const;

export const AXIS_TICK_STYLE = {
  fontFamily: '"Inter", sans-serif',
  fontSize: 11,
  fontWeight: 500,
  fill: CHART_COLORS.axis,
} as const;

export const AXIS_LINE_STYLE = {
  stroke: CHART_COLORS.grid,
  strokeWidth: 1,
};

export const CHART_ANIMATION = {
  duration: 1000,
  easing: 'ease-out' as const,
};

export const TOOLTIP_WRAPPER_STYLE: CSSProperties = {
  background: '#FFFFFF',
  border: '1px solid rgba(15, 23, 42, 0.10)',
  borderRadius: 12,
  boxShadow: '0 4px 20px rgba(15, 23, 42, 0.12)',
  padding: '12px 16px',
  fontFamily: '"Inter", sans-serif',
  fontSize: 13,
  lineHeight: 1.5,
};

/** Tooltip label style (month header in tooltips) */
export const TOOLTIP_LABEL_SX = {
  fontWeight: 600,
  fontSize: '12px',
  color: '#0F172A',
  mb: 1,
  pb: 0.75,
  borderBottom: '1px solid rgba(15, 23, 42, 0.06)',
} as const;

/** Tooltip row — used for each data line inside tooltips */
export const TOOLTIP_ROW_SX = {
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: 3,
} as const;

export const CHART_HEIGHTS = {
  sm: 260,
  md: 320,
  lg: 360,
} as const;
