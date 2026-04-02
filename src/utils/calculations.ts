/**
 * @file utils/calculations.ts
 * @description Financial calculation utilities.
 * Contains: calculateBalance(), calculateTotalByType(),
 * groupByCategory(), groupByMonth(), calculatePercentageChange().
 */

import type { Transaction, MonthlyComparison, CategorySpending } from '../types';

export function calculateTotalByType(
  transactions: Transaction[],
  type: 'income' | 'expense',
): number {
  return transactions
    .filter((t) => t.type === type)
    .reduce((sum, t) => sum + t.amount, 0);
}

export function calculateBalance(transactions: Transaction[]): number {
  return transactions.reduce(
    (sum, t) => (t.type === 'income' ? sum + t.amount : sum - t.amount),
    0,
  );
}

export function groupByCategory(transactions: Transaction[]): CategorySpending[] {
  const expenseOnly = transactions.filter((t) => t.type === 'expense');
  const total = expenseOnly.reduce((sum, t) => sum + t.amount, 0);

  const map = new Map<string, { amount: number; count: number }>();

  for (const t of expenseOnly) {
    const entry = map.get(t.category) || { amount: 0, count: 0 };
    entry.amount += t.amount;
    entry.count += 1;
    map.set(t.category, entry);
  }

  return Array.from(map.entries())
    .map(([category, { amount, count }]) => ({
      category,
      amount,
      count,
      percentage: total > 0 ? (amount / total) * 100 : 0,
    }))
    .sort((a, b) => b.amount - a.amount);
}

export function groupByMonth(transactions: Transaction[]): MonthlyComparison[] {
  const map = new Map<string, { income: number; expenses: number }>();

  for (const t of transactions) {
    const date = new Date(t.date);
    const key = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
    const entry = map.get(key) || { income: 0, expenses: 0 };
    if (t.type === 'income') entry.income += t.amount;
    else entry.expenses += t.amount;
    map.set(key, entry);
  }

  return Array.from(map.entries())
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([month, { income, expenses }]) => ({
      month,
      income,
      expenses,
      net: income - expenses,
    }));
}

export function calculatePercentageChange(current: number, previous: number): number {
  if (previous === 0) return current > 0 ? 100 : 0;
  return ((current - previous) / previous) * 100;
}
