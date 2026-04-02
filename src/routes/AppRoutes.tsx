/**
 * @file routes/AppRoutes.tsx
 * @description Route definitions with lazy-loaded pages for code splitting.
 * Each page is loaded on-demand, reducing initial bundle size.
 */

import { lazy, Suspense } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import DashboardLayout from '../layouts/DashboardLayout';
import { PageSkeleton } from '../components/ui';

const DashboardPage = lazy(() => import('../pages/DashboardPage'));
const TransactionsPage = lazy(() => import('../pages/TransactionsPage'));
const InsightsPage = lazy(() => import('../pages/InsightsPage'));

function SuspenseWrapper({ children }: { children: React.ReactNode }) {
  return <Suspense fallback={<PageSkeleton />}>{children}</Suspense>;
}

export default function AppRoutes() {
  return (
    <Routes>
      <Route element={<DashboardLayout />}>
        <Route path="/dashboard" element={<SuspenseWrapper><DashboardPage /></SuspenseWrapper>} />
        <Route path="/transactions" element={<SuspenseWrapper><TransactionsPage /></SuspenseWrapper>} />
        <Route path="/insights" element={<SuspenseWrapper><InsightsPage /></SuspenseWrapper>} />
      </Route>
      <Route path="*" element={<Navigate to="/dashboard" replace />} />
    </Routes>
  );
}
