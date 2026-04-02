/**
 * @file types/transaction.ts
 * @description Type definitions for transaction entities.
 * Contains: Transaction, TransactionType, TransactionCategory,
 * TransactionFilter, TransactionSortKey interfaces/types.
 */

export type TransactionType = 'income' | 'expense';

export type TransactionCategory =
  | 'Food & Dining'
  | 'Shopping'
  | 'Transportation'
  | 'Entertainment'
  | 'Bills'
  | 'Healthcare'
  | 'Education'
  | 'Salary'
  | 'Freelance'
  | 'Investment'
  | 'Other';

export interface Transaction {
  id: string;
  date: string;
  amount: number;
  category: TransactionCategory;
  type: TransactionType;
  description: string;
}

export type TransactionSortKey = 'date' | 'amount' | 'category';
export type SortDirection = 'asc' | 'desc';

export interface TransactionFilter {
  search: string;
  category: TransactionCategory | 'all';
  type: TransactionType | 'all';
  dateRange: { from: string; to: string } | null;
}

export interface TransactionSort {
  key: TransactionSortKey;
  direction: SortDirection;
}
