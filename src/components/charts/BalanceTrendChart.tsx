/**
 * @file components/charts/BalanceTrendChart.tsx
 * @description Time-based area chart showing cumulative balance trend over months.
 * Fulfills "time-based visualization" requirement.
 */

import { useMemo } from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import useMediaQuery from '@mui/material/useMediaQuery';
import { useTheme } from '@mui/material/styles';
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
} from 'recharts';
import { motion } from 'framer-motion';
import type { Transaction } from '../../types';
import { CHART_COLORS, AXIS_TICK_STYLE, CHART_ANIMATION, TOOLTIP_WRAPPER_STYLE, TOOLTIP_LABEL_SX, TOOLTIP_ROW_SX } from '../../config/chart';
import { formatCurrency } from '../../utils';

interface BalanceTrendChartProps { transactions: Transaction[] }

interface BalanceDataPoint {
  month: string; monthLabel: string; balance: number; income: number; expenses: number;
}

function buildBalanceTimeline(transactions: Transaction[]): BalanceDataPoint[] {
  const monthly = new Map<string, { income: number; expenses: number }>();
  for (const t of transactions) {
    const d = new Date(t.date);
    const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
    const entry = monthly.get(key) || { income: 0, expenses: 0 };
    if (t.type === 'income') entry.income += t.amount; else entry.expenses += t.amount;
    monthly.set(key, entry);
  }
  let runningBalance = 0;
  return Array.from(monthly.entries())
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([month, { income, expenses }]) => {
      runningBalance += income - expenses;
      const date = new Date(month + '-01');
      return { month, monthLabel: date.toLocaleDateString('en-US', { month: 'short' }), balance: runningBalance, income, expenses };
    });
}

function CustomTooltip({ active, payload, label }: any) {
  if (!active || !payload?.length) return null;
  const data = payload[0].payload as BalanceDataPoint;
  return (
    <Box sx={TOOLTIP_WRAPPER_STYLE}>
      <Typography sx={TOOLTIP_LABEL_SX}>{label}</Typography>
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.75 }}>
        <Box sx={TOOLTIP_ROW_SX}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75 }}>
            <Box sx={{ width: 8, height: 8, borderRadius: '50%', bgcolor: CHART_COLORS.balance }} />
            <Typography sx={{ fontSize: '12px', color: '#475569' }}>Balance</Typography>
          </Box>
          <Typography sx={{ fontSize: '12px', fontWeight: 700, color: '#0F172A' }}>{formatCurrency(data.balance)}</Typography>
        </Box>
        <Box sx={TOOLTIP_ROW_SX}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75 }}>
            <Box sx={{ width: 8, height: 8, borderRadius: '50%', bgcolor: CHART_COLORS.income }} />
            <Typography sx={{ fontSize: '12px', color: '#475569' }}>Income</Typography>
          </Box>
          <Typography sx={{ fontSize: '12px', fontWeight: 600, color: CHART_COLORS.income }}>+{formatCurrency(data.income)}</Typography>
        </Box>
        <Box sx={TOOLTIP_ROW_SX}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75 }}>
            <Box sx={{ width: 8, height: 8, borderRadius: '50%', bgcolor: CHART_COLORS.expense }} />
            <Typography sx={{ fontSize: '12px', color: '#475569' }}>Expenses</Typography>
          </Box>
          <Typography sx={{ fontSize: '12px', fontWeight: 600, color: CHART_COLORS.expense }}>-{formatCurrency(data.expenses)}</Typography>
        </Box>
      </Box>
    </Box>
  );
}

export default function BalanceTrendChart({ transactions }: BalanceTrendChartProps) {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const isTablet = useMediaQuery(theme.breakpoints.down('md'));
  const data = useMemo(() => buildBalanceTimeline(transactions), [transactions]);
  const chartHeight = isMobile ? 240 : isTablet ? 300 : 340;

  if (data.length === 0) return null;

  return (
    <Card
      component={motion.div}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      sx={{ '&:hover': { boxShadow: '0 8px 24px rgba(15, 23, 42, 0.08)' }, transition: 'box-shadow 0.3s ease' }}
    >
      <CardContent sx={{ p: { xs: 2, sm: 2.5, md: 3 } }}>
        <Box sx={{ mb: { xs: 2, md: 3 } }}>
          <Typography sx={{ fontFamily: '"Plus Jakarta Sans", sans-serif', fontWeight: 700, fontSize: '15px', color: 'var(--ink)', mb: 0.25 }}>
            Balance Trend
          </Typography>
          <Typography sx={{ fontSize: '12px', color: 'var(--ink2)' }}>Cumulative balance over time</Typography>
        </Box>

        <Box sx={{ width: '100%', height: chartHeight, minHeight: 200 }}>
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data} margin={{ top: 8, right: isMobile ? 4 : 16, left: isMobile ? -20 : 0, bottom: 4 }}>
              <defs>
                <linearGradient id="balanceGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor={CHART_COLORS.balanceGradientStart} />
                  <stop offset="95%" stopColor={CHART_COLORS.balanceGradientEnd} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 6" stroke={CHART_COLORS.grid} vertical={false} />
              <XAxis dataKey="monthLabel" tick={AXIS_TICK_STYLE} axisLine={{ stroke: CHART_COLORS.grid }} tickLine={false} dy={8} interval={0} />
              <YAxis tick={AXIS_TICK_STYLE} axisLine={false} tickLine={false} tickFormatter={(v: number) => v >= 1000 ? `$${(v / 1000).toFixed(0)}k` : `$${v}`} width={isMobile ? 40 : 56} />
              <Tooltip content={<CustomTooltip />} cursor={{ stroke: CHART_COLORS.cursor, strokeWidth: 1, strokeDasharray: '4 4' }} />
              <Area type="monotone" dataKey="balance" stroke={CHART_COLORS.balance} strokeWidth={2.5} fill="url(#balanceGradient)" animationDuration={CHART_ANIMATION.duration} animationEasing={CHART_ANIMATION.easing}
                dot={{ r: isMobile ? 3 : 4, fill: '#F8F9FC', stroke: CHART_COLORS.balance, strokeWidth: 2 }}
                activeDot={{ r: 6, fill: CHART_COLORS.balance, stroke: '#F8F9FC', strokeWidth: 2 }}
              />
            </AreaChart>
          </ResponsiveContainer>
        </Box>
      </CardContent>
    </Card>
  );
}
