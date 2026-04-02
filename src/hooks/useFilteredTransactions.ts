/**
 * @file hooks/useFilteredTransactions.ts
 * @description Custom hook for filtering, sorting, and searching transactions.
 * Contains: useFilteredTransactions() — reads filter/sort from store,
 * returns filtered transaction array with memoized computation.
 */

import { useMemo } from 'react';
import { useTransactionStore } from '../store/useTransactionStore';
import type { Transaction } from '../types';

export function useFilteredTransactions(): Transaction[] {
  const transactions = useTransactionStore((s) => s.transactions);
  const filter = useTransactionStore((s) => s.filter);
  const sort = useTransactionStore((s) => s.sort);

  return useMemo(() => {
    let result = [...transactions];

    // Search
    if (filter.search) {
      const q = filter.search.toLowerCase();
      result = result.filter(
        (t) =>
          t.description.toLowerCase().includes(q) ||
          t.category.toLowerCase().includes(q) ||
          t.amount.toString().includes(q),
      );
    }

    // Category filter
    if (filter.category !== 'all') {
      result = result.filter((t) => t.category === filter.category);
    }

    // Type filter
    if (filter.type !== 'all') {
      result = result.filter((t) => t.type === filter.type);
    }

    // Sort
    result.sort((a, b) => {
      let cmp = 0;
      switch (sort.key) {
        case 'date':
          cmp = new Date(a.date).getTime() - new Date(b.date).getTime();
          break;
        case 'amount':
          cmp = a.amount - b.amount;
          break;
        case 'category':
          cmp = a.category.localeCompare(b.category);
          break;
      }
      return sort.direction === 'asc' ? cmp : -cmp;
    });

    return result;
  }, [transactions, filter, sort]);
}
