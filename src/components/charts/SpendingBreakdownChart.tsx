/**
 * @file components/charts/SpendingBreakdownChart.tsx
 * @description Categorical donut chart showing spending by category.
 * Fulfills "categorical visualization" requirement.
 */

import { useMemo, useState, useCallback } from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import useMediaQuery from '@mui/material/useMediaQuery';
import { useTheme } from '@mui/material/styles';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Sector } from 'recharts';
import { motion } from 'framer-motion';
import type { Transaction } from '../../types';
import { groupByCategory } from '../../utils/calculations';
import { formatCurrency } from '../../utils/formatters';
import { CATEGORY_COLORS } from '../../constants/colors';
import { TOOLTIP_WRAPPER_STYLE, TOOLTIP_ROW_SX, CHART_ANIMATION } from '../../config/chart';

interface SpendingBreakdownChartProps { transactions: Transaction[] }

function ActiveShape(props: any) {
  const { cx, cy, innerRadius, outerRadius, startAngle, endAngle, fill, payload, percent } = props;
  return (
    <g>
      <Sector cx={cx} cy={cy} innerRadius={innerRadius - 2} outerRadius={outerRadius + 6} startAngle={startAngle} endAngle={endAngle} fill={fill} opacity={1} />
      <text x={cx} y={cy - 10} textAnchor="middle" fontFamily='"Plus Jakarta Sans", sans-serif' fontWeight={800} fontSize={18} fill="#0F172A">
        {formatCurrency(payload.amount)}
      </text>
      <text x={cx} y={cy + 12} textAnchor="middle" fontFamily='"Inter", sans-serif' fontWeight={500} fontSize={11} fill="#64748B">
        {(percent * 100).toFixed(1)}%
      </text>
    </g>
  );
}

function CustomTooltip({ active, payload }: any) {
  if (!active || !payload?.length) return null;
  const data = payload[0].payload;
  const color = CATEGORY_COLORS[data.category] || '#94A3B8';
  return (
    <Box sx={TOOLTIP_WRAPPER_STYLE}>
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75, mb: 1, pb: 0.75, borderBottom: '1px solid rgba(15, 23, 42, 0.06)' }}>
        <Box sx={{ width: 8, height: 8, borderRadius: '50%', bgcolor: color, flexShrink: 0 }} />
        <Typography sx={{ fontWeight: 600, fontSize: '13px', color: '#0F172A' }}>{data.category}</Typography>
      </Box>
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.5 }}>
        <Box sx={TOOLTIP_ROW_SX}>
          <Typography sx={{ fontSize: '12px', color: '#475569' }}>Transactions</Typography>
          <Typography sx={{ fontSize: '12px', fontWeight: 600, color: '#0F172A' }}>{data.count}</Typography>
        </Box>
        <Box sx={TOOLTIP_ROW_SX}>
          <Typography sx={{ fontSize: '12px', color: '#475569' }}>Total</Typography>
          <Typography sx={{ fontSize: '12px', fontWeight: 700, color: '#0F172A' }}>{formatCurrency(data.amount)}</Typography>
        </Box>
      </Box>
    </Box>
  );
}

export default function SpendingBreakdownChart({ transactions }: SpendingBreakdownChartProps) {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const isTablet = useMediaQuery(theme.breakpoints.down('md'));
  const [activeIndex, setActiveIndex] = useState<number>(-1);

  const data = useMemo(() => groupByCategory(transactions), [transactions]);
  const onPieEnter = useCallback((_: any, index: number) => setActiveIndex(index), []);
  const onPieLeave = useCallback(() => setActiveIndex(-1), []);
  const chartSize = isMobile ? 220 : isTablet ? 260 : 280;
  const outerRadius = isMobile ? 85 : isTablet ? 100 : 110;
  const innerRadius = isMobile ? 50 : isTablet ? 60 : 65;

  if (data.length === 0) return null;

  return (
    <Card
      component={motion.div}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      sx={{ height: '100%', '&:hover': { boxShadow: '0 8px 24px rgba(15, 23, 42, 0.08)' }, transition: 'box-shadow 0.3s ease' }}
    >
      <CardContent sx={{ p: { xs: 2, sm: 2.5, md: 3 } }}>
        <Box sx={{ mb: { xs: 1, md: 2 } }}>
          <Typography sx={{ fontFamily: '"Plus Jakarta Sans", sans-serif', fontWeight: 700, fontSize: '15px', color: 'var(--ink)', mb: 0.25 }}>
            Spending Breakdown
          </Typography>
          <Typography sx={{ fontSize: '12px', color: 'var(--ink2)' }}>Expenses by category</Typography>
        </Box>

        <Box sx={{ display: 'flex', flexDirection: { xs: 'column', sm: 'row' }, alignItems: 'center', gap: { xs: 2, sm: 3 } }}>
          <Box sx={{ width: chartSize, height: chartSize, flexShrink: 0, mx: 'auto' }}>
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={data} cx="50%" cy="50%" innerRadius={innerRadius} outerRadius={outerRadius} dataKey="amount" nameKey="category" paddingAngle={2}
                  animationDuration={CHART_ANIMATION.duration} animationEasing={CHART_ANIMATION.easing}
                  activeShape={activeIndex >= 0 ? ActiveShape : undefined} onMouseEnter={onPieEnter} onMouseLeave={onPieLeave} stroke="none"
                >
                  {data.map((entry) => (
                    <Cell key={entry.category} fill={CATEGORY_COLORS[entry.category] || '#94A3B8'}
                      opacity={activeIndex >= 0 && data[activeIndex]?.category !== entry.category ? 0.4 : 1}
                      style={{ transition: 'opacity 0.3s ease' }}
                    />
                  ))}
                </Pie>
                <Tooltip content={<CustomTooltip />} />
              </PieChart>
            </ResponsiveContainer>
          </Box>

          {/* Legend */}
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1, flex: 1, minWidth: 0, width: { xs: '100%', sm: 'auto' } }}>
            {data.map((cat, i) => {
              const color = CATEGORY_COLORS[cat.category] || '#94A3B8';
              const isActive = activeIndex === i;
              return (
                <Box key={cat.category}
                  component={motion.div} initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 + i * 0.05, duration: 0.3 }}
                  onMouseEnter={() => setActiveIndex(i)} onMouseLeave={() => setActiveIndex(-1)}
                  sx={{
                    display: 'flex', alignItems: 'center', gap: 1.25, px: 1.25, py: 0.625, borderRadius: 1.5,
                    bgcolor: isActive ? `${color}0C` : 'transparent',
                    border: `1px solid ${isActive ? `${color}20` : 'transparent'}`,
                    transition: 'all 0.2s ease', cursor: 'default',
                  }}
                >
                  <Box sx={{ width: 8, height: 8, borderRadius: '50%', bgcolor: color, flexShrink: 0 }} />
                  <Typography sx={{ flex: 1, fontSize: '12px', fontWeight: isActive ? 600 : 400, color: isActive ? 'var(--ink)' : 'var(--ink2)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', transition: 'color 0.2s ease' }}>
                    {cat.category}
                  </Typography>
                  <Typography sx={{ fontWeight: 500, fontSize: '11px', color: isActive ? color : 'var(--ink2)', flexShrink: 0, transition: 'color 0.2s ease' }}>
                    {cat.percentage.toFixed(1)}%
                  </Typography>
                  <Typography sx={{ fontFamily: '"Plus Jakarta Sans", sans-serif', fontWeight: 700, fontSize: '12px', color: 'var(--ink)', flexShrink: 0, minWidth: 60, textAlign: 'right' }}>
                    {formatCurrency(cat.amount)}
                  </Typography>
                </Box>
              );
            })}
          </Box>
        </Box>
      </CardContent>
    </Card>
  );
}
