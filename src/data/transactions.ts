/**
 * @file data/transactions.ts
 * @description Mock transaction dataset for the dashboard.
 * Contains: MOCK_TRANSACTIONS array — 60 realistic transactions spanning
 * multiple months with varied categories, amounts, types (income/expense).
 */

import type { Transaction } from '../types';

export const MOCK_TRANSACTIONS: Transaction[] = [
  // ── January 2026 ──
  { id: 't01', date: '2026-01-03', amount: 5200, category: 'Salary', type: 'income', description: 'Monthly salary deposit' },
  { id: 't02', date: '2026-01-05', amount: 45.80, category: 'Food & Dining', type: 'expense', description: 'Grocery run at Whole Foods' },
  { id: 't03', date: '2026-01-07', amount: 120, category: 'Bills', type: 'expense', description: 'Internet & phone bill' },
  { id: 't04', date: '2026-01-10', amount: 89.99, category: 'Shopping', type: 'expense', description: 'New running shoes' },
  { id: 't05', date: '2026-01-12', amount: 800, category: 'Freelance', type: 'income', description: 'Logo design project' },
  { id: 't06', date: '2026-01-14', amount: 32.50, category: 'Transportation', type: 'expense', description: 'Uber rides this week' },
  { id: 't07', date: '2026-01-18', amount: 65, category: 'Entertainment', type: 'expense', description: 'Concert tickets' },
  { id: 't08', date: '2026-01-20', amount: 1200, category: 'Bills', type: 'expense', description: 'Rent payment' },
  { id: 't09', date: '2026-01-22', amount: 150, category: 'Healthcare', type: 'expense', description: 'Dental checkup copay' },
  { id: 't10', date: '2026-01-25', amount: 38.90, category: 'Food & Dining', type: 'expense', description: 'Dinner at Thai Palace' },
  { id: 't11', date: '2026-01-28', amount: 500, category: 'Investment', type: 'income', description: 'Stock dividends Q4' },

  // ── February 2026 ──
  { id: 't12', date: '2026-02-01', amount: 5200, category: 'Salary', type: 'income', description: 'Monthly salary deposit' },
  { id: 't13', date: '2026-02-03', amount: 62.30, category: 'Food & Dining', type: 'expense', description: 'Weekly groceries' },
  { id: 't14', date: '2026-02-05', amount: 249.99, category: 'Shopping', type: 'expense', description: 'Noise-canceling headphones' },
  { id: 't15', date: '2026-02-08', amount: 1500, category: 'Freelance', type: 'income', description: 'Web development project' },
  { id: 't16', date: '2026-02-10', amount: 120, category: 'Bills', type: 'expense', description: 'Internet & phone bill' },
  { id: 't17', date: '2026-02-12', amount: 28.00, category: 'Entertainment', type: 'expense', description: 'Streaming subscriptions' },
  { id: 't18', date: '2026-02-14', amount: 85.00, category: 'Food & Dining', type: 'expense', description: 'Valentine dinner' },
  { id: 't19', date: '2026-02-17', amount: 1200, category: 'Bills', type: 'expense', description: 'Rent payment' },
  { id: 't20', date: '2026-02-19', amount: 45.00, category: 'Transportation', type: 'expense', description: 'Gas fill-up' },
  { id: 't21', date: '2026-02-22', amount: 199.00, category: 'Education', type: 'expense', description: 'Online course — React Advanced' },
  { id: 't22', date: '2026-02-25', amount: 52.40, category: 'Food & Dining', type: 'expense', description: 'Brunch with friends' },

  // ── March 2026 ──
  { id: 't23', date: '2026-03-01', amount: 5200, category: 'Salary', type: 'income', description: 'Monthly salary deposit' },
  { id: 't24', date: '2026-03-03', amount: 72.15, category: 'Food & Dining', type: 'expense', description: 'Costco haul' },
  { id: 't25', date: '2026-03-05', amount: 35.00, category: 'Transportation', type: 'expense', description: 'Monthly transit pass top-up' },
  { id: 't26', date: '2026-03-07', amount: 2000, category: 'Freelance', type: 'income', description: 'Mobile app UI contract' },
  { id: 't27', date: '2026-03-09', amount: 450, category: 'Shopping', type: 'expense', description: 'Spring wardrobe refresh' },
  { id: 't28', date: '2026-03-11', amount: 120, category: 'Bills', type: 'expense', description: 'Internet & phone bill' },
  { id: 't29', date: '2026-03-13', amount: 95.00, category: 'Entertainment', type: 'expense', description: 'NBA game tickets' },
  { id: 't30', date: '2026-03-15', amount: 1200, category: 'Bills', type: 'expense', description: 'Rent payment' },
  { id: 't31', date: '2026-03-17', amount: 310.00, category: 'Healthcare', type: 'expense', description: 'Annual physical + blood work' },
  { id: 't32', date: '2026-03-19', amount: 750, category: 'Investment', type: 'income', description: 'Bond interest payment' },
  { id: 't33', date: '2026-03-21', amount: 42.80, category: 'Food & Dining', type: 'expense', description: 'Sushi delivery' },
  { id: 't34', date: '2026-03-24', amount: 129.00, category: 'Education', type: 'expense', description: 'TypeScript masterclass' },
  { id: 't35', date: '2026-03-27', amount: 68.50, category: 'Shopping', type: 'expense', description: 'Kitchen gadgets' },
  { id: 't36', date: '2026-03-30', amount: 22.00, category: 'Entertainment', type: 'expense', description: 'Movie night + popcorn' },

  // ── April 2026 ──
  { id: 't37', date: '2026-04-01', amount: 5400, category: 'Salary', type: 'income', description: 'Monthly salary (raise effective)' },
  { id: 't38', date: '2026-04-02', amount: 58.20, category: 'Food & Dining', type: 'expense', description: 'Trader Joe haul' },
  { id: 't39', date: '2026-04-04', amount: 120, category: 'Bills', type: 'expense', description: 'Internet & phone bill' },
  { id: 't40', date: '2026-04-06', amount: 175.00, category: 'Shopping', type: 'expense', description: 'Birthday gift for partner' },
  { id: 't41', date: '2026-04-08', amount: 1800, category: 'Freelance', type: 'income', description: 'Dashboard redesign project' },
  { id: 't42', date: '2026-04-10', amount: 40.00, category: 'Transportation', type: 'expense', description: 'Lyft to airport' },
  { id: 't43', date: '2026-04-12', amount: 1200, category: 'Bills', type: 'expense', description: 'Rent payment' },
  { id: 't44', date: '2026-04-14', amount: 55.00, category: 'Entertainment', type: 'expense', description: 'Escape room with friends' },
  { id: 't45', date: '2026-04-16', amount: 89.00, category: 'Healthcare', type: 'expense', description: 'Prescription refill' },
  { id: 't46', date: '2026-04-18', amount: 34.60, category: 'Food & Dining', type: 'expense', description: 'Coffee shop work session' },
  { id: 't47', date: '2026-04-20', amount: 299.00, category: 'Education', type: 'expense', description: 'Design systems bootcamp' },
  { id: 't48', date: '2026-04-22', amount: 1000, category: 'Investment', type: 'income', description: 'ETF quarterly dividend' },
  { id: 't49', date: '2026-04-24', amount: 62.00, category: 'Shopping', type: 'expense', description: 'Bookstore haul' },
  { id: 't50', date: '2026-04-26', amount: 48.30, category: 'Food & Dining', type: 'expense', description: 'Pizza party hosting' },
  { id: 't51', date: '2026-04-28', amount: 15.99, category: 'Entertainment', type: 'expense', description: 'New game download' },
  { id: 't52', date: '2026-04-29', amount: 28.50, category: 'Transportation', type: 'expense', description: 'Parking garage downtown' },
];
