/**
 * @file App.tsx
 * @description Root application component.
 * Contains: App component — wraps AppProviders around AppRoutes.
 */

import AppProviders from './providers/AppProviders';
import AppRoutes from './routes/AppRoutes';

export default function App() {
  return (
    <AppProviders>
      <AppRoutes />
    </AppProviders>
  );
}
