/**
 * @file store/index.ts
 * @description Barrel export for all Zustand stores.
 * Re-exports: useTransactionStore, useUserStore, useDashboardStore.
 */

export { useTransactionStore } from './useTransactionStore';
export { useUserStore } from './useUserStore';
export type { UserRole } from './useUserStore';
