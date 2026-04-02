/**
 * @file components/ui/EmptyState.tsx
 * @description Reusable empty/no-data state placeholder.
 * Contains: EmptyState component — displays icon, title, and description
 * when a section has no data to show. Handles graceful empty states.
 */

import { type ReactNode } from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import InboxOutlinedIcon from '@mui/icons-material/InboxOutlined';
import { motion } from 'framer-motion';

interface EmptyStateProps {
  /** Custom icon (defaults to InboxOutlined) */
  icon?: ReactNode;
  title?: string;
  description?: string;
  /** Optional action button or link */
  action?: ReactNode;
}

export default function EmptyState({
  icon,
  title = 'No data yet',
  description = 'There is nothing to display at the moment.',
  action,
}: EmptyStateProps) {
  return (
    <Box
      component={motion.div}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      sx={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        py: { xs: 8, md: 12 },
        px: 3,
        textAlign: 'center',
      }}
    >
      {/* Icon container with subtle background ring */}
      <Box
        sx={{
          width: 80,
          height: 80,
          borderRadius: '50%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          bgcolor: 'var(--surface)',
          border: '1px solid var(--border)',
          mb: 3,
          color: 'var(--ink2)',
        }}
      >
        {icon || <InboxOutlinedIcon sx={{ fontSize: 36 }} />}
      </Box>

      <Typography
        variant="h4"
        sx={{
          color: 'var(--ink)',
          fontSize: '18px',
          letterSpacing: '2px',
          mb: 1,
        }}
      >
        {title}
      </Typography>

      <Typography
        sx={{
          color: 'var(--ink2)',
          fontSize: '14px',
          maxWidth: 360,
          lineHeight: 1.6,
        }}
      >
        {description}
      </Typography>

      {action && <Box sx={{ mt: 3 }}>{action}</Box>}
    </Box>
  );
}
