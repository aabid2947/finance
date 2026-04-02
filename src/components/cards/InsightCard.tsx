/**
 * @file components/cards/InsightCard.tsx
 * @description Individual insight display card.
 * Contains: InsightCard component — renders a single financial insight
 * with type-specific icon, accent color, animated entry, and change badge.
 */

import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import TrendingUpOutlinedIcon from '@mui/icons-material/TrendingUpOutlined';
import TrendingDownOutlinedIcon from '@mui/icons-material/TrendingDownOutlined';
import CategoryOutlinedIcon from '@mui/icons-material/CategoryOutlined';
import CompareArrowsOutlinedIcon from '@mui/icons-material/CompareArrowsOutlined';
import TipsAndUpdatesOutlinedIcon from '@mui/icons-material/TipsAndUpdatesOutlined';
import SavingsOutlinedIcon from '@mui/icons-material/SavingsOutlined';
import { motion } from 'framer-motion';
import type { Insight, InsightType } from '../../types';
import { TiltCard } from '../ui';
import { CategoryChip } from '../common';

interface InsightCardProps {
  insight: Insight;
  index: number;
}

const INSIGHT_CONFIG: Record<InsightType, { icon: React.ReactNode; accent: string; label: string }> = {
  highest_spending: {
    icon: <CategoryOutlinedIcon sx={{ fontSize: 20 }} />,
    accent: '#E11D48',
    label: 'Spending',
  },
  monthly_comparison: {
    icon: <CompareArrowsOutlinedIcon sx={{ fontSize: 20 }} />,
    accent: '#F59E0B',
    label: 'Trend',
  },
  observation: {
    icon: <SavingsOutlinedIcon sx={{ fontSize: 20 }} />,
    accent: '#059669',
    label: 'Insight',
  },
  saving_tip: {
    icon: <TipsAndUpdatesOutlinedIcon sx={{ fontSize: 20 }} />,
    accent: '#3B82F6',
    label: 'Tip',
  },
};

export default function InsightCard({ insight, index }: InsightCardProps) {
  const config = INSIGHT_CONFIG[insight.type];
  const hasPositiveChange = insight.change !== undefined && insight.change >= 0;

  return (
    <TiltCard tiltDeg={3} hoverScale={1.02}>
      <Card
        component={motion.div}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          delay: 0.1 + index * 0.08,
          duration: 0.5,
          ease: [0.16, 1, 0.3, 1],
        }}
        sx={{
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          '&:hover': {
            boxShadow: '0 8px 24px rgba(15, 23, 42, 0.08)',
          },
          transition: 'box-shadow 0.3s ease',
        }}
      >
        <CardContent
          sx={{
            p: { xs: 2.5, md: 3 },
            '&:last-child': { pb: { xs: 2.5, md: 3 } },
            flex: 1,
            display: 'flex',
            flexDirection: 'column',
          }}
        >
          {/* Top: icon + label + value */}
          <Box sx={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', mb: 2 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.25 }}>
              <Box
                sx={{
                  width: 40,
                  height: 40,
                  borderRadius: 2.5,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  bgcolor: `${config.accent}12`,
                  color: config.accent,
                }}
              >
                {config.icon}
              </Box>
              <Typography
                sx={{
                  fontWeight: 600,
                  fontSize: '11px',
                  color: config.accent,
                  opacity: 0.85,
                }}
              >
                {config.label}
              </Typography>
            </Box>

            {insight.value && (
              <Typography
                component={motion.p}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.25 + index * 0.08, duration: 0.4 }}
                sx={{
                  fontFamily: '"Plus Jakarta Sans", sans-serif',
                  fontWeight: 800,
                  fontSize: '20px',
                  letterSpacing: '-0.25px',
                  color: 'var(--ink)',
                  lineHeight: 1,
                }}
              >
                {insight.value}
              </Typography>
            )}
          </Box>

          {/* Title */}
          <Typography
            sx={{
              fontFamily: '"Plus Jakarta Sans", sans-serif',
              fontWeight: 700,
              fontSize: '14px',
              color: 'var(--ink)',
              mb: 0.75,
              lineHeight: 1.3,
            }}
          >
            {insight.title}
          </Typography>

          {/* Description */}
          <Typography
            sx={{
              fontSize: '13px',
              lineHeight: 1.65,
              color: 'var(--ink2)',
              flex: 1,
            }}
          >
            {insight.description}
          </Typography>

          {/* Bottom: change badge + category */}
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              mt: 2,
              pt: 2,
              borderTop: '1px solid var(--border)',
            }}
          >
            {insight.change !== undefined ? (
              <Box
                sx={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 0.5,
                  px: 1,
                  py: 0.375,
                  borderRadius: 1.5,
                  bgcolor: hasPositiveChange
                    ? 'var(--color-income-soft)'
                    : 'var(--color-expense-soft)',
                }}
              >
                {hasPositiveChange ? (
                  <TrendingUpOutlinedIcon sx={{ fontSize: 14, color: 'var(--color-income)' }} />
                ) : (
                  <TrendingDownOutlinedIcon sx={{ fontSize: 14, color: 'var(--color-expense)' }} />
                )}
                <Typography
                  sx={{
                    fontWeight: 600,
                    fontSize: '12px',
                    color: hasPositiveChange ? 'var(--color-income)' : 'var(--color-expense)',
                  }}
                >
                  {insight.change > 0 ? '+' : ''}{insight.change.toFixed(1)}%
                </Typography>
              </Box>
            ) : (
              <Box />
            )}

            {insight.category && (
              <CategoryChip category={insight.category} size="small" showDot />
            )}
          </Box>
        </CardContent>
      </Card>
    </TiltCard>
  );
}
