/**
 * @file constants/categories.ts
 * @description Transaction category definitions and mappings.
 * Contains: CATEGORIES array, CATEGORY_ICONS map (MUI icon names).
 */

import type { TransactionCategory } from '../types';

export const CATEGORIES: TransactionCategory[] = [
  'Food & Dining',
  'Shopping',
  'Transportation',
  'Entertainment',
  'Bills',
  'Healthcare',
  'Education',
  'Salary',
  'Freelance',
  'Investment',
  'Other',
];

export const INCOME_CATEGORIES: TransactionCategory[] = [
  'Salary',
  'Freelance',
  'Investment',
];

export const EXPENSE_CATEGORIES: TransactionCategory[] = [
  'Food & Dining',
  'Shopping',
  'Transportation',
  'Entertainment',
  'Bills',
  'Healthcare',
  'Education',
  'Other',
];
