/**
 * @file types/index.ts
 * @description Central barrel export for all TypeScript type definitions.
 * Re-exports types from domain-specific type files for clean imports.
 */

export type {
  Transaction,
  TransactionType,
  TransactionCategory,
  TransactionFilter,
  TransactionSort,
  TransactionSortKey,
  SortDirection,
} from './transaction';

export type {
  Insight,
  InsightType,
  MonthlyComparison,
  CategorySpending,
} from './insight';
