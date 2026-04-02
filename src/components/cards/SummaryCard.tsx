/**
 * @file components/cards/SummaryCard.tsx
 * @description Financial summary metric card (Total Balance, Income, Expenses).
 * Contains: SummaryCard component — displays label, value, trend indicator,
 * and icon inside a TiltCard with glass card styling.
 */

import { type ReactNode } from 'react';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Divider from '@mui/material/Divider';
import TrendingUpOutlinedIcon from '@mui/icons-material/TrendingUpOutlined';
import TrendingDownOutlinedIcon from '@mui/icons-material/TrendingDownOutlined';
import TrendingFlatOutlinedIcon from '@mui/icons-material/TrendingFlatOutlined';
import { motion } from 'framer-motion';
import { TiltCard } from '../ui';

interface SummaryCardProps {
  label: string;
  value: string;
  icon: ReactNode;
  trend?: { value: number; label: string };
  accent?: string;
  index?: number;
  subtitle?: string;
}

export default function SummaryCard({
  label,
  value,
  icon,
  trend,
  accent = 'var(--primary)',
  index = 0,
  subtitle,
}: SummaryCardProps) {
  const trendPositive = trend && trend.value >= 0;
  const trendNeutral = trend && trend.value === 0;

  return (
    <TiltCard tiltDeg={4} hoverScale={1.02}>
      <Card
        component={motion.div}
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          delay: 0.1 + index * 0.1,
          duration: 0.5,
          ease: [0.16, 1, 0.3, 1],
        }}
        sx={{
          position: 'relative',
          overflow: 'hidden',
          '&:hover': {
            boxShadow: '0 8px 24px rgba(15, 23, 42, 0.08)',
          },
          transition: 'box-shadow 0.3s ease',
        }}
      >
        <CardContent sx={{ p: { xs: 2.5, md: 3 }, '&:last-child': { pb: { xs: 2.5, md: 3 } } }}>
          {/* Icon + label */}
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 2 }}>
            <Box
              sx={{
                width: 42,
                height: 42,
                borderRadius: 2.5,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                bgcolor: `${accent}12`,
                color: accent,
              }}
            >
              {icon}
            </Box>
            <Typography
              sx={{
                fontWeight: 600,
                fontSize: '13px',
                color: 'var(--ink2)',
              }}
            >
              {label}
            </Typography>
          </Box>

          {/* Value */}
          <Typography
            component={motion.p}
            initial={{ opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 + index * 0.1, duration: 0.4 }}
            sx={{
              fontFamily: '"Plus Jakarta Sans", sans-serif',
              fontWeight: 800,
              fontSize: 'clamp(24px, 3vw, 32px)',
              letterSpacing: '-0.5px',
              color: 'var(--ink)',
              lineHeight: 1,
            }}
          >
            {value}
          </Typography>

          {subtitle && (
            <Typography sx={{ fontSize: '12px', color: 'var(--ink2)', mt: 0.75 }}>
              {subtitle}
            </Typography>
          )}

          {trend && (
            <>
              <Divider sx={{ my: 2, borderColor: 'var(--border)', opacity: 0.6 }} />
              <Box
                component={motion.div}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 + index * 0.1, duration: 0.4 }}
                sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}
              >
                <Box
                  sx={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 0.5,
                    px: 1,
                    py: 0.375,
                    borderRadius: 1.5,
                    bgcolor: trendNeutral
                      ? 'var(--surface)'
                      : trendPositive
                        ? 'var(--color-income-soft)'
                        : 'var(--color-expense-soft)',
                  }}
                >
                  {trendNeutral ? (
                    <TrendingFlatOutlinedIcon sx={{ fontSize: 14, color: 'var(--ink2)' }} />
                  ) : trendPositive ? (
                    <TrendingUpOutlinedIcon sx={{ fontSize: 14, color: 'var(--color-income)' }} />
                  ) : (
                    <TrendingDownOutlinedIcon sx={{ fontSize: 14, color: 'var(--color-expense)' }} />
                  )}
                  <Typography
                    sx={{
                      fontWeight: 600,
                      fontSize: '12px',
                      color: trendNeutral
                        ? 'var(--ink2)'
                        : trendPositive
                          ? 'var(--color-income)'
                          : 'var(--color-expense)',
                    }}
                  >
                    {trend.value > 0 ? '+' : ''}{trend.value.toFixed(1)}%
                  </Typography>
                </Box>
                <Typography sx={{ fontSize: '12px', color: 'var(--ink2)' }}>
                  {trend.label}
                </Typography>
              </Box>
            </>
          )}
        </CardContent>
      </Card>
    </TiltCard>
  );
}
