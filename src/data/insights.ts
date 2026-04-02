/**
 * @file data/insights.ts
 * @description Functions to derive financial insights from transaction data.
 * Contains: generateInsights() — produces an array of Insight objects
 * by analysing transactions for patterns and observations.
 */

import type { Transaction, Insight, CategorySpending, MonthlyComparison } from '../types';
import { groupByCategory, groupByMonth, calculatePercentageChange } from '../utils/calculations';
import { formatCurrency, formatPercentage } from '../utils/formatters';

export function generateInsights(transactions: Transaction[]): Insight[] {
  const insights: Insight[] = [];
  const categoryData = groupByCategory(transactions);
  const monthlyData = groupByMonth(transactions);

  // Highest spending category
  if (categoryData.length > 0) {
    const top = categoryData[0];
    insights.push({
      id: 'highest-spending',
      type: 'highest_spending',
      title: 'Top Spending Category',
      description: `${top.category} accounts for ${top.percentage.toFixed(1)}% of your total expenses across ${top.count} transactions.`,
      value: formatCurrency(top.amount),
      category: top.category,
    });
  }

  // Monthly comparison (last two months)
  if (monthlyData.length >= 2) {
    const current = monthlyData[monthlyData.length - 1];
    const previous = monthlyData[monthlyData.length - 2];
    const change = calculatePercentageChange(current.expenses, previous.expenses);
    insights.push({
      id: 'monthly-comparison',
      type: 'monthly_comparison',
      title: 'Monthly Spending Trend',
      description: `Your expenses ${change >= 0 ? 'increased' : 'decreased'} by ${formatPercentage(Math.abs(change))} compared to last month.`,
      value: formatCurrency(current.expenses),
      change,
    });
  }

  // Savings rate
  if (monthlyData.length > 0) {
    const latest = monthlyData[monthlyData.length - 1];
    if (latest.income > 0) {
      const savingsRate = ((latest.net) / latest.income) * 100;
      insights.push({
        id: 'savings-rate',
        type: 'observation',
        title: 'Savings Rate',
        description: savingsRate > 0
          ? `You saved ${savingsRate.toFixed(1)}% of your income this month. ${savingsRate > 20 ? 'Excellent discipline!' : 'Try to aim for 20% or more.'}`
          : `You overspent by ${formatCurrency(Math.abs(latest.net))} this month. Consider cutting back on discretionary spending.`,
        value: `${savingsRate.toFixed(1)}%`,
        change: savingsRate,
      });
    }
  }

  // Recurring bills observation
  const billsTotal = categoryData.find((c) => c.category === 'Bills');
  if (billsTotal) {
    insights.push({
      id: 'recurring-bills',
      type: 'saving_tip',
      title: 'Fixed Costs Check',
      description: `Bills & recurring costs total ${formatCurrency(billsTotal.amount)} — that's ${billsTotal.percentage.toFixed(1)}% of your spending. Review subscriptions for unused services.`,
      value: formatCurrency(billsTotal.amount),
      category: 'Bills',
    });
  }

  // Dining frequency
  const dining = categoryData.find((c) => c.category === 'Food & Dining');
  if (dining && dining.count > 5) {
    insights.push({
      id: 'dining-frequency',
      type: 'saving_tip',
      title: 'Dining Frequency',
      description: `You had ${dining.count} food-related transactions averaging ${formatCurrency(dining.amount / dining.count)} each. Meal prepping could save you up to 30%.`,
      value: formatCurrency(dining.amount),
      category: 'Food & Dining',
    });
  }

  return insights;
}

export function getTopCategories(transactions: Transaction[], limit = 5): CategorySpending[] {
  return groupByCategory(transactions).slice(0, limit);
}

export function getMonthlyData(transactions: Transaction[]): MonthlyComparison[] {
  return groupByMonth(transactions);
}
