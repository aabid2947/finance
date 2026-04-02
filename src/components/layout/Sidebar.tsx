/**
 * @file components/layout/Sidebar.tsx
 * @description Main navigation sidebar using MUI Drawer.
 * Contains: Sidebar component — navigation links (Dashboard, Transactions,
 * Insights), role switcher dropdown, app branding. Responsive — collapses
 * to hamburger menu on mobile.
 */

import { useLocation, useNavigate } from 'react-router-dom';
import Box from '@mui/material/Box';
import Drawer from '@mui/material/Drawer';
import List from '@mui/material/List';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import Typography from '@mui/material/Typography';
import Divider from '@mui/material/Divider';
import DashboardOutlinedIcon from '@mui/icons-material/DashboardOutlined';
import ReceiptLongOutlinedIcon from '@mui/icons-material/ReceiptLongOutlined';
import InsightsOutlinedIcon from '@mui/icons-material/InsightsOutlined';
import { motion } from 'framer-motion';
import RoleSwitcher from './RoleSwitcher';

const SIDEBAR_WIDTH = 260;

interface SidebarProps {
  mobileOpen: boolean;
  onMobileClose: () => void;
}

const NAV_ITEMS = [
  { label: 'Dashboard', path: '/dashboard', icon: <DashboardOutlinedIcon /> },
  { label: 'Transactions', path: '/transactions', icon: <ReceiptLongOutlinedIcon /> },
  { label: 'Insights', path: '/insights', icon: <InsightsOutlinedIcon /> },
];

function SidebarContent({ onNavigate }: { onNavigate?: () => void }) {
  const location = useLocation();
  const navigate = useNavigate();

  return (
    <Box
      sx={{
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        bgcolor: 'var(--paper2)',
        borderRight: '1px solid var(--border)',
      }}
    >
      {/* ── Branding ── */}
      <Box sx={{ px: 3, pt: 4, pb: 3 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
          <Box
            component={motion.div}
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            sx={{
              width: 36,
              height: 36,
              borderRadius: 2,
              bgcolor: 'var(--primary)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#fff',
              fontSize: '16px',
              fontWeight: 800,
              fontFamily: '"Plus Jakarta Sans", sans-serif',
            }}
          >
            F
          </Box>
          <Box>
            <Typography
              sx={{
                fontSize: '17px',
                fontWeight: 700,
                fontFamily: '"Plus Jakarta Sans", sans-serif',
                color: 'var(--ink)',
                lineHeight: 1.2,
              }}
            >
              Finance
            </Typography>
            <Typography
              sx={{
                fontSize: '11px',
                color: 'var(--ink2)',
                fontFamily: '"Inter", sans-serif',
                fontWeight: 500,
              }}
            >
              Dashboard
            </Typography>
          </Box>
        </Box>
      </Box>

      <Divider sx={{ borderColor: 'var(--border)', mx: 2, mb: 1 }} />

      {/* ── Navigation ── */}
      <List sx={{ px: 1.5, flex: 1 }}>
        {NAV_ITEMS.map((item, i) => {
          const isActive = location.pathname === item.path;

          return (
            <ListItemButton
              key={item.path}
              component={motion.div}
              initial={{ opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{
                delay: 0.1 + i * 0.06,
                duration: 0.4,
                ease: [0.16, 1, 0.3, 1],
              }}
              onClick={() => { navigate(item.path); onNavigate?.(); }}
              sx={{
                borderRadius: 2,
                mb: 0.5,
                px: 2,
                py: 1.25,
                bgcolor: isActive ? 'var(--primary-soft)' : 'transparent',
                '&:hover': {
                  bgcolor: isActive ? 'var(--primary-soft)' : 'var(--surface)',
                },
                '&:focus-visible': {
                  outline: '2px solid var(--primary)',
                  outlineOffset: '2px',
                  boxShadow: '0 0 0 4px var(--primary-glow)',
                },
              }}
            >
              <ListItemIcon
                sx={{
                  minWidth: 36,
                  color: isActive ? 'var(--primary)' : 'var(--ink2)',
                  transition: 'color 0.2s ease',
                }}
              >
                {item.icon}
              </ListItemIcon>
              <ListItemText
                primary={item.label}
                primaryTypographyProps={{
                  sx: {
                    fontFamily: '"Plus Jakarta Sans", sans-serif',
                    fontWeight: isActive ? 700 : 500,
                    fontSize: '14px',
                    color: isActive ? 'var(--primary)' : 'var(--ink2)',
                    transition: 'color 0.2s ease',
                  },
                }}
              />
            </ListItemButton>
          );
        })}
      </List>

      <Divider sx={{ borderColor: 'var(--border)', mx: 2 }} />

      {/* ── Role Switcher ── */}
      <Box sx={{ px: 2, py: 3 }}>
        <RoleSwitcher />
      </Box>
    </Box>
  );
}

export default function Sidebar({ mobileOpen, onMobileClose }: SidebarProps) {
  return (
    <>
      <Drawer
        variant="temporary"
        open={mobileOpen}
        onClose={onMobileClose}
        ModalProps={{ keepMounted: true }}
        sx={{
          display: { xs: 'block', md: 'none' },
          '& .MuiDrawer-paper': {
            width: SIDEBAR_WIDTH,
            boxSizing: 'border-box',
            border: 'none',
          },
        }}
      >
        <SidebarContent onNavigate={onMobileClose} />
      </Drawer>

      <Drawer
        variant="permanent"
        sx={{
          display: { xs: 'none', md: 'block' },
          '& .MuiDrawer-paper': {
            width: SIDEBAR_WIDTH,
            boxSizing: 'border-box',
            border: 'none',
          },
        }}
        open
      >
        <SidebarContent />
      </Drawer>
    </>
  );
}
