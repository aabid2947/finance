/**
 * @file pages/InsightsPage.tsx
 * @description Financial insights and analytics page.
 * Fulfills "Insights Section" requirement.
 */

import { useMemo } from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Grid from '@mui/material/Grid';
import LinearProgress from '@mui/material/LinearProgress';
import { motion } from 'framer-motion';
import { useTransactionStore } from '../store/useTransactionStore';
import { getTopCategories, getMonthlyData } from '../data/insights';
import { usePageMeta } from '../hooks';
import { formatCurrency } from '../utils';
import { CATEGORY_COLORS } from '../constants/colors';
import { InsightsList } from '../components/insights';
import { RevealSection, TiltCard, PageSection } from '../components/ui';

export default function InsightsPage() {
  usePageMeta({
    title: 'Financial Insights',
    description:
      'Explore top spending categories, monthly comparisons, and savings insights from your transaction history.',
    path: '/insights',
    keywords:
      'financial insights, spending categories, monthly comparison, savings rate, finance analytics',
  });

  const transactions = useTransactionStore((s) => s.transactions);
  const topCategories = useMemo(() => getTopCategories(transactions, 6), [transactions]);
  const monthlyData = useMemo(() => getMonthlyData(transactions), [transactions]);

  return (
    <Box>
      <PageSection spacing="lg"><InsightsList /></PageSection>

      <Grid container spacing={3}>
        {/* Top Spending Categories */}
        <Grid size={{ xs: 12, md: 6 }}>
          <RevealSection index={1}>
            <TiltCard tiltDeg={3} hoverScale={1.01}>
              <Card sx={{ '&:hover': { boxShadow: '0 8px 24px rgba(15, 23, 42, 0.08)' }, transition: 'box-shadow 0.3s ease' }}>
                <CardContent sx={{ p: { xs: 2.5, md: 3 } }}>
                  <Typography sx={{ fontFamily: '"Plus Jakarta Sans", sans-serif', fontWeight: 700, fontSize: '15px', color: 'var(--ink)', mb: 3 }}>
                    Top Spending Categories
                  </Typography>

                  <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2.5 }}>
                    {topCategories.map((cat, i) => {
                      const color = CATEGORY_COLORS[cat.category] || '#94A3B8';
                      return (
                        <Box key={cat.category} component={motion.div} initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.15 + i * 0.06, duration: 0.4 }}
                        >
                          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', mb: 0.75 }}>
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.25 }}>
                              <Box sx={{ width: 8, height: 8, borderRadius: '50%', bgcolor: color, flexShrink: 0 }} />
                              <Typography sx={{ fontSize: '13px', fontWeight: 500, color: 'var(--ink)' }}>{cat.category}</Typography>
                            </Box>
                            <Box sx={{ display: 'flex', alignItems: 'baseline', gap: 1 }}>
                              <Typography sx={{ fontFamily: '"Plus Jakarta Sans", sans-serif', fontWeight: 700, fontSize: '14px', color: 'var(--ink)' }}>{formatCurrency(cat.amount)}</Typography>
                              <Typography sx={{ fontWeight: 500, fontSize: '11px', color: 'var(--ink2)' }}>{cat.percentage.toFixed(1)}%</Typography>
                            </Box>
                          </Box>
                          <LinearProgress variant="determinate" value={cat.percentage}
                            sx={{ height: 5, borderRadius: 1, bgcolor: 'var(--surface)', '& .MuiLinearProgress-bar': { bgcolor: color, borderRadius: 1 } }}
                          />
                        </Box>
                      );
                    })}
                  </Box>
                </CardContent>
              </Card>
            </TiltCard>
          </RevealSection>
        </Grid>

        {/* Monthly Overview */}
        <Grid size={{ xs: 12, md: 6 }}>
          <RevealSection index={2}>
            <TiltCard tiltDeg={3} hoverScale={1.01}>
              <Card sx={{ '&:hover': { boxShadow: '0 8px 24px rgba(15, 23, 42, 0.08)' }, transition: 'box-shadow 0.3s ease' }}>
                <CardContent sx={{ p: { xs: 2.5, md: 3 } }}>
                  <Typography sx={{ fontFamily: '"Plus Jakarta Sans", sans-serif', fontWeight: 700, fontSize: '15px', color: 'var(--ink)', mb: 3 }}>
                    Monthly Overview
                  </Typography>

                  <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                    {monthlyData.map((month, i) => {
                      const monthLabel = new Date(month.month + '-01').toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
                      const maxVal = Math.max(month.income, month.expenses);
                      return (
                        <Box key={month.month} component={motion.div} initial={{ opacity: 0, x: 12 }} animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.15 + i * 0.08, duration: 0.4 }}
                          sx={{ p: 2, borderRadius: 2, bgcolor: 'var(--surface)', border: '1px solid transparent', transition: 'border-color 0.2s ease', '&:hover': { borderColor: 'var(--border)' } }}
                        >
                          <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1.5 }}>
                            <Typography sx={{ fontFamily: '"Plus Jakarta Sans", sans-serif', fontWeight: 700, fontSize: '13px', color: 'var(--ink)' }}>{monthLabel}</Typography>
                            <Typography sx={{ fontFamily: '"Plus Jakarta Sans", sans-serif', fontWeight: 700, fontSize: '13px', color: month.net >= 0 ? 'var(--color-income)' : 'var(--color-expense)' }}>
                              {month.net >= 0 ? '+' : ''}{formatCurrency(month.net)}
                            </Typography>
                          </Box>

                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 0.75 }}>
                            <Typography sx={{ width: 52, fontSize: '11px', fontWeight: 600, color: 'var(--color-income)' }}>Income</Typography>
                            <Box sx={{ flex: 1 }}>
                              <LinearProgress variant="determinate" value={maxVal > 0 ? (month.income / maxVal) * 100 : 0}
                                sx={{ height: 6, borderRadius: 1, bgcolor: 'var(--color-income-soft)', '& .MuiLinearProgress-bar': { bgcolor: 'var(--color-income)', borderRadius: 1 } }}
                              />
                            </Box>
                            <Typography sx={{ fontWeight: 600, fontSize: '12px', color: 'var(--ink2)', minWidth: 70, textAlign: 'right' }}>{formatCurrency(month.income)}</Typography>
                          </Box>

                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                            <Typography sx={{ width: 52, fontSize: '11px', fontWeight: 600, color: 'var(--color-expense)' }}>Expense</Typography>
                            <Box sx={{ flex: 1 }}>
                              <LinearProgress variant="determinate" value={maxVal > 0 ? (month.expenses / maxVal) * 100 : 0}
                                sx={{ height: 6, borderRadius: 1, bgcolor: 'var(--color-expense-soft)', '& .MuiLinearProgress-bar': { bgcolor: 'var(--color-expense)', borderRadius: 1 } }}
                              />
                            </Box>
                            <Typography sx={{ fontWeight: 600, fontSize: '12px', color: 'var(--ink2)', minWidth: 70, textAlign: 'right' }}>{formatCurrency(month.expenses)}</Typography>
                          </Box>
                        </Box>
                      );
                    })}
                  </Box>
                </CardContent>
              </Card>
            </TiltCard>
          </RevealSection>
        </Grid>
      </Grid>
    </Box>
  );
}
