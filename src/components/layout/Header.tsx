/**
 * @file components/layout/Header.tsx
 * @description Top app bar using MUI AppBar.
 * Contains: Header component — displays page title, role badge indicator,
 * mobile menu toggle button.
 */

import { useLocation } from 'react-router-dom';
import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import IconButton from '@mui/material/IconButton';
import Box from '@mui/material/Box';
import Chip from '@mui/material/Chip';
import MenuIcon from '@mui/icons-material/Menu';
import AdminPanelSettingsOutlinedIcon from '@mui/icons-material/AdminPanelSettingsOutlined';
import VisibilityOutlinedIcon from '@mui/icons-material/VisibilityOutlined';
import { motion } from 'framer-motion';
import { useUserStore } from '../../store/useUserStore';

const SIDEBAR_WIDTH = 260;

interface HeaderProps {
  onMenuToggle: () => void;
}

const PAGE_TITLES: Record<string, string> = {
  '/dashboard': 'Overview',
  '/transactions': 'Transactions',
  '/insights': 'Insights',
};

export default function Header({ onMenuToggle }: HeaderProps) {
  const location = useLocation();
  const currentRole = useUserStore((s) => s.currentRole);
  const pageTitle = PAGE_TITLES[location.pathname] || 'Dashboard';
  const isAdmin = currentRole === 'admin';

  return (
    <AppBar
      position="fixed"
      elevation={0}
      sx={{
        width: { md: `calc(100% - ${SIDEBAR_WIDTH}px)` },
        ml: { md: `${SIDEBAR_WIDTH}px` },
        bgcolor: 'var(--glass)',
        backdropFilter: 'blur(16px)',
        borderBottom: '1px solid var(--border)',
        color: 'var(--ink)',
      }}
    >
      <Toolbar
        sx={{
          minHeight: '64px !important',
          px: { xs: 2, md: 4 },
          gap: 2,
        }}
      >
        <IconButton
          onClick={onMenuToggle}
          edge="start"
          sx={{ display: { md: 'none' }, color: 'var(--ink)' }}
        >
          <MenuIcon />
        </IconButton>

        <Box
          component={motion.div}
          key={pageTitle}
          initial={{ opacity: 0, y: -6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          sx={{ flex: 1 }}
        >
          <Typography
            variant="h4"
            sx={{
              fontSize: { xs: '15px', md: '17px' },
              fontWeight: 700,
              color: 'var(--ink)',
            }}
          >
            {pageTitle}
          </Typography>
        </Box>

        <Chip
          component={motion.div}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.3 }}
          icon={
            isAdmin ? (
              <AdminPanelSettingsOutlinedIcon sx={{ fontSize: 15 }} />
            ) : (
              <VisibilityOutlinedIcon sx={{ fontSize: 15 }} />
            )
          }
          label={isAdmin ? 'Admin' : 'Viewer'}
          size="small"
          sx={{
            fontFamily: '"Plus Jakarta Sans", sans-serif',
            fontWeight: 600,
            fontSize: '12px',
            bgcolor: isAdmin ? 'var(--primary)' : 'var(--surface)',
            color: isAdmin ? '#fff' : 'var(--ink2)',
            border: isAdmin ? 'none' : '1px solid var(--border)',
            '& .MuiChip-icon': {
              color: isAdmin ? '#fff' : 'var(--ink2)',
            },
            height: 30,
            px: 0.5,
          }}
        />
      </Toolbar>
    </AppBar>
  );
}
