/**
 * @file store/useTransactionStore.ts
 * @description Zustand store for transaction state management.
 * Contains: transactions list, CRUD operations (add, edit, delete),
 * filter/sort state, computed totals (income, expenses, balance).
 */

import { create } from 'zustand';
import type { Transaction, TransactionFilter, TransactionSort } from '../types';
import { MOCK_TRANSACTIONS } from '../data/transactions';

interface TransactionState {
  transactions: Transaction[];
  filter: TransactionFilter;
  sort: TransactionSort;

  // Actions
  addTransaction: (transaction: Transaction) => void;
  editTransaction: (id: string, updates: Partial<Transaction>) => void;
  deleteTransaction: (id: string) => void;
  setFilter: (filter: Partial<TransactionFilter>) => void;
  setSort: (sort: TransactionSort) => void;
  resetFilters: () => void;
}

const DEFAULT_FILTER: TransactionFilter = {
  search: '',
  category: 'all',
  type: 'all',
  dateRange: null,
};

const DEFAULT_SORT: TransactionSort = {
  key: 'date',
  direction: 'desc',
};

export const useTransactionStore = create<TransactionState>((set) => ({
  transactions: MOCK_TRANSACTIONS,
  filter: DEFAULT_FILTER,
  sort: DEFAULT_SORT,

  addTransaction: (transaction) =>
    set((state) => ({
      transactions: [transaction, ...state.transactions],
    })),

  editTransaction: (id, updates) =>
    set((state) => ({
      transactions: state.transactions.map((t) =>
        t.id === id ? { ...t, ...updates } : t,
      ),
    })),

  deleteTransaction: (id) =>
    set((state) => ({
      transactions: state.transactions.filter((t) => t.id !== id),
    })),

  setFilter: (partial) =>
    set((state) => ({
      filter: { ...state.filter, ...partial },
    })),

  setSort: (sort) => set({ sort }),

  resetFilters: () => set({ filter: DEFAULT_FILTER }),
}));
