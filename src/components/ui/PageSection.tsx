/**
 * @file components/ui/PageSection.tsx
 * @description Reusable section primitives for consistent page layout rhythm.
 * Contains: PageSection (vertical spacing wrapper) and PageHeader
 * (title + subtitle + optional overline and action slot).
 */

import { type ReactNode } from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';

interface PageSectionProps {
  children: ReactNode;
  /** Bottom spacing — 'sm' = 24/32, 'md' = 24/40, 'lg' = 32/48 (xs/md) */
  spacing?: 'sm' | 'md' | 'lg' | 'none';
}

const SPACING_MAP = {
  none: { xs: 0, md: 0 },
  sm: { xs: 3, md: 4 },
  md: { xs: 3, md: 5 },
  lg: { xs: 4, md: 6 },
} as const;

export function PageSection({ children, spacing = 'md' }: PageSectionProps) {
  const mb = SPACING_MAP[spacing];
  return <Box sx={{ mb }}>{children}</Box>;
}

interface PageHeaderProps {
  title: string;
  subtitle?: string;
  overline?: string;
  /** Right-side slot for action buttons */
  action?: ReactNode;
}

export function PageHeader({ title, subtitle, overline, action }: PageHeaderProps) {
  return (
    <Box
      sx={{
        display: 'flex',
        alignItems: 'flex-end',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: 2,
      }}
    >
      <Box>
        {overline && (
          <Typography
            sx={{
              fontWeight: 600,
              fontSize: '12px',
              color: 'var(--primary)',
              mb: 0.75,
            }}
          >
            {overline}
          </Typography>
        )}
        <Typography
          variant="h1"
          sx={{
            fontSize: 'clamp(22px, 3vw, 32px)',
            color: 'var(--ink)',
            mb: subtitle ? 0.5 : 0,
          }}
        >
          {title}
        </Typography>
        {subtitle && (
          <Typography sx={{ fontSize: '14px', color: 'var(--ink2)' }}>
            {subtitle}
          </Typography>
        )}
      </Box>
      {action && <Box>{action}</Box>}
    </Box>
  );
}
