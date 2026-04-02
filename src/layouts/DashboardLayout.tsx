/**
 * @file layouts/DashboardLayout.tsx
 * @description Main application shell layout.
 * Contains: DashboardLayout component — composes Sidebar, Header, and
 * main content area with MUI Box layout. Includes GrainOverlay.
 * Wraps page content via React Router <Outlet />.
 */

import { useState, useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Box from '@mui/material/Box';
import { Sidebar, Header } from '../components/layout';
import { GrainOverlay } from '../components/ui';

const SIDEBAR_WIDTH = 260;

export default function DashboardLayout() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh', bgcolor: 'var(--paper)' }}>
      {/* Atmosphere */}
      <GrainOverlay />

      {/* Sidebar */}
      <Box
        component="nav"
        sx={{ width: { md: SIDEBAR_WIDTH }, flexShrink: { md: 0 } }}
      >
        <Sidebar
          mobileOpen={mobileOpen}
          onMobileClose={() => setMobileOpen(false)}
        />
      </Box>

      {/* Main content area */}
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          width: { md: `calc(100% - ${SIDEBAR_WIDTH}px)` },
          minHeight: '100vh',
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        <Header onMenuToggle={() => setMobileOpen((prev) => !prev)} />

        {/* Toolbar spacer */}
        <Box sx={{ height: '64px' }} />

        {/* Page content */}
        <Box
          sx={{
            flex: 1,
            px: { xs: 2, sm: 3, md: 5 },
            py: { xs: 3, md: 4 },
            maxWidth: 'var(--max-content-width)',
            width: '100%',
            mx: 'auto',
          }}
        >
          <Outlet />
        </Box>
      </Box>
    </Box>
  );
}
