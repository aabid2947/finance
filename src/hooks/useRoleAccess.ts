/**
 * @file hooks/useRoleAccess.ts
 * @description Custom hook for role-based UI access checks.
 * Contains: useRoleAccess() — returns { isAdmin, isViewer, canEdit,
 * canAddTransaction, canDeleteTransaction } based on current user role.
 */

import { useUserStore } from '../store/useUserStore';

export function useRoleAccess() {
  const currentRole = useUserStore((s) => s.currentRole);

  return {
    isAdmin: currentRole === 'admin',
    isViewer: currentRole === 'viewer',
    canEdit: currentRole === 'admin',
    canAddTransaction: currentRole === 'admin',
    canDeleteTransaction: currentRole === 'admin',
  };
}
