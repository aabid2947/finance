/**
 * @file types/insight.ts
 * @description Type definitions for financial insights section.
 * Contains: Insight, MonthlyComparison, CategorySpending,
 * InsightType interfaces/types.
 */

export type InsightType = 'highest_spending' | 'monthly_comparison' | 'observation' | 'saving_tip';

export interface Insight {
  id: string;
  type: InsightType;
  title: string;
  description: string;
  value?: string;
  change?: number;
  category?: string;
}

export interface MonthlyComparison {
  month: string;
  income: number;
  expenses: number;
  net: number;
}

export interface CategorySpending {
  category: string;
  amount: number;
  percentage: number;
  count: number;
}
