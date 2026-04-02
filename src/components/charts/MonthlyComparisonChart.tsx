/**
 * @file components/charts/MonthlyComparisonChart.tsx
 * @description Bar chart comparing income vs expenses by month.
 */

import { useMemo } from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import useMediaQuery from '@mui/material/useMediaQuery';
import { useTheme } from '@mui/material/styles';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine, Cell } from 'recharts';
import { motion } from 'framer-motion';
import type { Transaction } from '../../types';
import { groupByMonth } from '../../utils/calculations';
import { formatCurrency } from '../../utils/formatters';
import { CHART_COLORS, AXIS_TICK_STYLE, CHART_ANIMATION, TOOLTIP_WRAPPER_STYLE, TOOLTIP_LABEL_SX, TOOLTIP_ROW_SX } from '../../config/chart';

interface MonthlyComparisonChartProps { transactions: Transaction[] }

interface ChartDataPoint { month: string; monthLabel: string; income: number; expenses: number; net: number }

function buildChartData(transactions: Transaction[]): ChartDataPoint[] {
  return groupByMonth(transactions).map((m) => {
    const date = new Date(m.month + '-01');
    return { month: m.month, monthLabel: date.toLocaleDateString('en-US', { month: 'short' }), income: m.income, expenses: m.expenses, net: m.net };
  });
}

function RoundedBar(props: any) {
  const { x, y, width, height, fill } = props;
  if (height <= 0) return null;
  const radius = Math.min(4, height / 2);
  return <rect x={x} y={y} width={width} height={height} fill={fill} rx={radius} ry={radius} />;
}

function CustomTooltip({ active, payload }: any) {
  if (!active || !payload?.length) return null;
  const data = payload[0].payload as ChartDataPoint;
  const netPositive = data.net >= 0;
  return (
    <Box sx={TOOLTIP_WRAPPER_STYLE}>
      <Typography sx={TOOLTIP_LABEL_SX}>{data.monthLabel}</Typography>
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.75 }}>
        <Box sx={TOOLTIP_ROW_SX}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75 }}>
            <Box sx={{ width: 8, height: 8, borderRadius: '50%', bgcolor: CHART_COLORS.income }} />
            <Typography sx={{ fontSize: '12px', color: '#475569' }}>Income</Typography>
          </Box>
          <Typography sx={{ fontSize: '12px', fontWeight: 600, color: CHART_COLORS.income }}>{formatCurrency(data.income)}</Typography>
        </Box>
        <Box sx={TOOLTIP_ROW_SX}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75 }}>
            <Box sx={{ width: 8, height: 8, borderRadius: '50%', bgcolor: CHART_COLORS.expense }} />
            <Typography sx={{ fontSize: '12px', color: '#475569' }}>Expenses</Typography>
          </Box>
          <Typography sx={{ fontSize: '12px', fontWeight: 600, color: CHART_COLORS.expense }}>{formatCurrency(data.expenses)}</Typography>
        </Box>
        <Box sx={{ borderTop: '1px solid rgba(15, 23, 42, 0.06)', my: 0.5 }} />
        <Box sx={TOOLTIP_ROW_SX}>
          <Typography sx={{ fontSize: '12px', fontWeight: 600, color: '#0F172A' }}>Net</Typography>
          <Typography sx={{ fontSize: '12px', fontWeight: 700, color: netPositive ? CHART_COLORS.income : CHART_COLORS.expense }}>
            {netPositive ? '+' : ''}{formatCurrency(data.net)}
          </Typography>
        </Box>
      </Box>
    </Box>
  );
}

export default function MonthlyComparisonChart({ transactions }: MonthlyComparisonChartProps) {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const isTablet = useMediaQuery(theme.breakpoints.down('md'));
  const data = useMemo(() => buildChartData(transactions), [transactions]);
  const chartHeight = isMobile ? 260 : isTablet ? 310 : 350;
  const barSize = isMobile ? 14 : isTablet ? 18 : 22;
  const barGap = isMobile ? 2 : 4;

  if (data.length === 0) return null;

  return (
    <Card
      component={motion.div}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.35, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      sx={{ height: '100%', '&:hover': { boxShadow: '0 8px 24px rgba(15, 23, 42, 0.08)' }, transition: 'box-shadow 0.3s ease' }}
    >
      <CardContent sx={{ p: { xs: 2, sm: 2.5, md: 3 } }}>
        <Box sx={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', mb: { xs: 2, md: 3 }, flexWrap: 'wrap', gap: 1 }}>
          <Box>
            <Typography sx={{ fontFamily: '"Plus Jakarta Sans", sans-serif', fontWeight: 700, fontSize: '15px', color: 'var(--ink)', mb: 0.25 }}>Monthly Comparison</Typography>
            <Typography sx={{ fontSize: '12px', color: 'var(--ink2)' }}>Income vs expenses each month</Typography>
          </Box>
          <Box sx={{ display: 'flex', gap: 2 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75 }}>
              <Box sx={{ width: 10, height: 10, borderRadius: '50%', bgcolor: CHART_COLORS.income }} />
              <Typography sx={{ fontWeight: 500, fontSize: '12px', color: 'var(--ink2)' }}>Income</Typography>
            </Box>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75 }}>
              <Box sx={{ width: 10, height: 10, borderRadius: '50%', bgcolor: CHART_COLORS.expense }} />
              <Typography sx={{ fontWeight: 500, fontSize: '12px', color: 'var(--ink2)' }}>Expenses</Typography>
            </Box>
          </Box>
        </Box>

        <Box sx={{ width: '100%', height: chartHeight, minHeight: 200 }}>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data} margin={{ top: 8, right: isMobile ? 4 : 16, left: isMobile ? -20 : 0, bottom: 4 }} barGap={barGap} barCategoryGap={isMobile ? '20%' : '25%'}>
              <defs>
                <linearGradient id="incomeBarGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor={CHART_COLORS.income} stopOpacity={1} />
                  <stop offset="100%" stopColor={CHART_COLORS.income} stopOpacity={0.7} />
                </linearGradient>
                <linearGradient id="expenseBarGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor={CHART_COLORS.expense} stopOpacity={1} />
                  <stop offset="100%" stopColor={CHART_COLORS.expense} stopOpacity={0.7} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 6" stroke={CHART_COLORS.grid} vertical={false} />
              <XAxis dataKey="monthLabel" tick={AXIS_TICK_STYLE} axisLine={{ stroke: CHART_COLORS.grid }} tickLine={false} dy={8} interval={0} />
              <YAxis tick={AXIS_TICK_STYLE} axisLine={false} tickLine={false} tickFormatter={(v: number) => v >= 1000 ? `$${(v / 1000).toFixed(0)}k` : `$${v}`} width={isMobile ? 40 : 56} />
              <Tooltip content={<CustomTooltip />} cursor={{ fill: CHART_COLORS.cursor, radius: 2 }} />
              <ReferenceLine y={0} stroke={CHART_COLORS.grid} strokeWidth={1} />
              <Bar dataKey="income" fill="url(#incomeBarGrad)" barSize={barSize} shape={<RoundedBar />} animationDuration={CHART_ANIMATION.duration} animationEasing={CHART_ANIMATION.easing}>
                {data.map((entry) => <Cell key={entry.month} fill="url(#incomeBarGrad)" />)}
              </Bar>
              <Bar dataKey="expenses" fill="url(#expenseBarGrad)" barSize={barSize} shape={<RoundedBar />} animationDuration={CHART_ANIMATION.duration} animationEasing={CHART_ANIMATION.easing} animationBegin={200}>
                {data.map((entry) => <Cell key={entry.month} fill="url(#expenseBarGrad)" />)}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </Box>
      </CardContent>
    </Card>
  );
}
