/**
 * @file components/layout/RoleSwitcher.tsx
 * @description Role toggle for RBAC demonstration.
 * Contains: RoleSwitcher component — toggle between admin and viewer roles.
 */

import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup';
import ToggleButton from '@mui/material/ToggleButton';
import AdminPanelSettingsOutlinedIcon from '@mui/icons-material/AdminPanelSettingsOutlined';
import VisibilityOutlinedIcon from '@mui/icons-material/VisibilityOutlined';
import { useUserStore, type UserRole } from '../../store/useUserStore';

export default function RoleSwitcher() {
  const currentRole = useUserStore((s) => s.currentRole);
  const switchRole = useUserStore((s) => s.switchRole);

  const handleChange = (_: React.MouseEvent, value: UserRole | null) => {
    if (value) switchRole(value);
  };

  return (
    <Box>
      <Typography
        sx={{
          fontSize: '11px',
          fontWeight: 600,
          color: 'var(--ink2)',
          mb: 1,
          px: 0.5,
        }}
      >
        Switch Role
      </Typography>

      <ToggleButtonGroup
        value={currentRole}
        exclusive
        onChange={handleChange}
        fullWidth
        size="small"
        sx={{
          bgcolor: 'var(--surface)',
          border: '1px solid var(--border)',
          borderRadius: 2,
          p: '3px',
          gap: '3px',
          '& .MuiToggleButtonGroup-grouped': {
            border: 'none',
            borderRadius: '8px !important',
            '&:focus-visible': {
              outline: '2px solid var(--primary)',
              outlineOffset: '1px',
              zIndex: 1,
            },
          },
        }}
      >
        <ToggleButton
          value="admin"
          sx={{
            py: 0.75,
            px: 1.5,
            fontFamily: '"Plus Jakarta Sans", sans-serif',
            fontWeight: 600,
            fontSize: '12px',
            textTransform: 'none',
            color: 'var(--ink2)',
            transition: 'all 0.2s ease',
            '&.Mui-selected': {
              bgcolor: 'var(--primary)',
              color: '#fff',
              boxShadow: '0 2px 8px var(--primary-glow)',
              '&:hover': { bgcolor: 'var(--primary)' },
            },
          }}
        >
          <AdminPanelSettingsOutlinedIcon sx={{ fontSize: 15, mr: 0.75 }} />
          Admin
        </ToggleButton>

        <ToggleButton
          value="viewer"
          sx={{
            py: 0.75,
            px: 1.5,
            fontFamily: '"Plus Jakarta Sans", sans-serif',
            fontWeight: 600,
            fontSize: '12px',
            textTransform: 'none',
            color: 'var(--ink2)',
            transition: 'all 0.2s ease',
            '&.Mui-selected': {
              bgcolor: 'var(--paper)',
              color: 'var(--ink)',
              border: '1px solid var(--border)',
              '&:hover': { bgcolor: 'var(--paper)' },
            },
          }}
        >
          <VisibilityOutlinedIcon sx={{ fontSize: 15, mr: 0.75 }} />
          Viewer
        </ToggleButton>
      </ToggleButtonGroup>
    </Box>
  );
}
