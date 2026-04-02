/**
 * @file components/ui/LoadingSkeleton.tsx
 * @description Skeleton loading placeholders using MUI Skeleton.
 * Contains: CardSkeleton, TableSkeleton, ChartSkeleton, PageSkeleton.
 */

import Box from '@mui/material/Box';
import Skeleton from '@mui/material/Skeleton';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Grid from '@mui/material/Grid';

export function CardSkeleton() {
  return (
    <Card>
      <CardContent sx={{ p: 3 }}>
        <Skeleton variant="text" width={80} height={14} sx={{ bgcolor: 'var(--surface)', mb: 2 }} />
        <Skeleton variant="text" width={140} height={36} sx={{ bgcolor: 'var(--surface)', mb: 1 }} />
        <Skeleton variant="text" width={100} height={14} sx={{ bgcolor: 'var(--surface)' }} />
      </CardContent>
    </Card>
  );
}

export function ChartSkeleton({ height = 300 }: { height?: number }) {
  return (
    <Card>
      <CardContent sx={{ p: 3 }}>
        <Skeleton variant="text" width={160} height={20} sx={{ bgcolor: 'var(--surface)', mb: 3 }} />
        <Skeleton variant="rectangular" height={height} sx={{ bgcolor: 'var(--surface)', borderRadius: 2 }} />
      </CardContent>
    </Card>
  );
}

export function TableSkeleton({ rows = 5 }: { rows?: number }) {
  return (
    <Card>
      <CardContent sx={{ p: 3 }}>
        <Box sx={{ display: 'flex', gap: 2, mb: 3 }}>
          {[120, 80, 100, 60].map((w, i) => (
            <Skeleton key={i} variant="text" width={w} height={16} sx={{ bgcolor: 'var(--surface)' }} />
          ))}
        </Box>
        {Array.from({ length: rows }).map((_, i) => (
          <Box key={i} sx={{ display: 'flex', gap: 2, py: 1.5, borderBottom: '1px solid var(--border)', '&:last-child': { borderBottom: 'none' } }}>
            <Skeleton variant="text" width={100} height={18} sx={{ bgcolor: 'var(--surface)' }} />
            <Skeleton variant="text" width={70} height={18} sx={{ bgcolor: 'var(--surface)' }} />
            <Skeleton variant="rounded" width={80} height={24} sx={{ bgcolor: 'var(--surface)' }} />
            <Skeleton variant="text" width={60} height={18} sx={{ bgcolor: 'var(--surface)', ml: 'auto' }} />
          </Box>
        ))}
      </CardContent>
    </Card>
  );
}

/** Full page skeleton — used as Suspense fallback for lazy-loaded routes */
export function PageSkeleton() {
  return (
    <Box>
      {/* Header skeleton */}
      <Box sx={{ mb: { xs: 3, md: 5 } }}>
        <Skeleton variant="text" width={100} height={14} sx={{ bgcolor: 'var(--surface)', mb: 1 }} />
        <Skeleton variant="text" width={280} height={32} sx={{ bgcolor: 'var(--surface)', mb: 0.75 }} />
        <Skeleton variant="text" width={200} height={16} sx={{ bgcolor: 'var(--surface)' }} />
      </Box>

      {/* Card row skeleton */}
      <Grid container spacing={3} sx={{ mb: { xs: 3, md: 5 } }}>
        {[0, 1, 2].map((i) => (
          <Grid key={i} size={{ xs: 12, sm: 6, lg: 4 }}>
            <CardSkeleton />
          </Grid>
        ))}
      </Grid>

      {/* Chart skeleton */}
      <Grid container spacing={3}>
        <Grid size={{ xs: 12, lg: 7 }}>
          <ChartSkeleton height={280} />
        </Grid>
        <Grid size={{ xs: 12, lg: 5 }}>
          <ChartSkeleton height={280} />
        </Grid>
      </Grid>
    </Box>
  );
}
