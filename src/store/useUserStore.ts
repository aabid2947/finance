/**
 * @file store/useUserStore.ts
 * @description Zustand store for user/role state management.
 * Contains: currentUser, currentRole, switchRole() action,
 * role permission checks (canEdit, canAdd, canDelete).
 */

import { create } from 'zustand';

export type UserRole = 'admin' | 'viewer';

interface UserState {
  currentRole: UserRole;
  switchRole: (role: UserRole) => void;
  canEdit: () => boolean;
  canAdd: () => boolean;
  canDelete: () => boolean;
}

export const useUserStore = create<UserState>((set, get) => ({
  currentRole: 'admin',

  switchRole: (role) => set({ currentRole: role }),

  canEdit: () => get().currentRole === 'admin',
  canAdd: () => get().currentRole === 'admin',
  canDelete: () => get().currentRole === 'admin',
}));
