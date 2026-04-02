/**
 * @file pages/DashboardPage.tsx
 * @description Main dashboard overview page.
 * Fulfills "Dashboard Overview" requirement.
 */

import { useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Button from '@mui/material/Button';
import Divider from '@mui/material/Divider';
import AccountBalanceWalletOutlinedIcon from '@mui/icons-material/AccountBalanceWalletOutlined';
import TrendingUpOutlinedIcon from '@mui/icons-material/TrendingUpOutlined';
import TrendingDownOutlinedIcon from '@mui/icons-material/TrendingDownOutlined';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import CalendarTodayOutlinedIcon from '@mui/icons-material/CalendarTodayOutlined';
import { motion, type Variants } from 'framer-motion';
import { useTransactionStore } from '../store';
import { usePageMeta } from '../hooks';
import {
  calculateBalance, calculateTotalByType, calculatePercentageChange,
  groupByMonth, formatCurrency, formatDateShort,
} from '../utils';
import { SummaryCard } from '../components/cards';
import { BalanceTrendChart, SpendingBreakdownChart, MonthlyComparisonChart } from '../components/charts';
import { RevealSection, PageSection } from '../components/ui';
import { CategoryChip } from '../components/common';

const heroContainer: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1, delayChildren: 0.1 } },
};
const heroItem: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] } },
};

export default function DashboardPage() {
  usePageMeta({
    title: 'Dashboard Overview',
    description:
      'Monitor total balance, income, expenses, and trend charts in one dashboard view.',
    path: '/dashboard',
    keywords:
      'finance dashboard, balance overview, income tracker, expense tracking, spending charts',
  });

  const navigate = useNavigate();
  const transactions = useTransactionStore((s) => s.transactions);

  const balance = useMemo(() => calculateBalance(transactions), [transactions]);
  const income = useMemo(() => calculateTotalByType(transactions, 'income'), [transactions]);
  const expenses = useMemo(() => calculateTotalByType(transactions, 'expense'), [transactions]);
  const monthlyData = useMemo(() => groupByMonth(transactions), [transactions]);
  const incomeTrend = useMemo(() => {
    if (monthlyData.length < 2) return 0;
    return calculatePercentageChange(monthlyData[monthlyData.length - 1].income, monthlyData[monthlyData.length - 2].income);
  }, [monthlyData]);
  const expenseTrend = useMemo(() => {
    if (monthlyData.length < 2) return 0;
    return calculatePercentageChange(monthlyData[monthlyData.length - 1].expenses, monthlyData[monthlyData.length - 2].expenses);
  }, [monthlyData]);
  const recentTransactions = useMemo(
    () => [...transactions].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()).slice(0, 5),
    [transactions],
  );
  const currentMonth = useMemo(() => monthlyData.length ? monthlyData[monthlyData.length - 1] : null, [monthlyData]);

  return (
    <Box>
      {/* ── Hero Header ── */}
      <PageSection spacing="lg">
        <Box component={motion.div} variants={heroContainer} initial="hidden" animate="visible">
          <Box component={motion.div} variants={heroItem}>
            <Typography sx={{ fontWeight: 600, fontSize: '12px', color: 'var(--primary)', mb: 1 }}>
              Financial Overview
            </Typography>
          </Box>
          <Box component={motion.div} variants={heroItem}>
            <Typography variant="h1" sx={{ fontSize: 'clamp(28px, 5vw, 44px)', lineHeight: 1.15, color: 'var(--ink)', mb: 1 }}>
              Your finances at a glance
            </Typography>
          </Box>
          <Box component={motion.div} variants={heroItem} sx={{ display: 'flex', alignItems: 'center', gap: 2, flexWrap: 'wrap' }}>
            <Typography sx={{ fontSize: '14px', color: 'var(--ink2)', maxWidth: 420, lineHeight: 1.6 }}>
              Track your income, spending patterns, and financial health.
            </Typography>
            <Box sx={{ display: 'inline-flex', alignItems: 'center', gap: 0.75, px: 1.5, py: 0.5, bgcolor: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 2 }}>
              <CalendarTodayOutlinedIcon sx={{ fontSize: 13, color: 'var(--ink2)' }} />
              <Typography sx={{ fontWeight: 600, fontSize: '12px', color: 'var(--ink2)' }}>
                {new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
              </Typography>
            </Box>
          </Box>
        </Box>
      </PageSection>

      {/* ── Summary Cards ── */}
      <PageSection>
        <Grid container spacing={3}>
          <Grid size={{ xs: 12, sm: 6, lg: 4 }}>
            <SummaryCard label="Total Balance" value={formatCurrency(balance)} icon={<AccountBalanceWalletOutlinedIcon sx={{ fontSize: 20 }} />} accent="var(--primary)" index={0} subtitle="Cumulative across all months" />
          </Grid>
          <Grid size={{ xs: 12, sm: 6, lg: 4 }}>
            <SummaryCard label="Total Income" value={formatCurrency(income)} icon={<TrendingUpOutlinedIcon sx={{ fontSize: 20 }} />} accent="var(--color-income)" index={1} trend={{ value: incomeTrend, label: 'vs last month' }} />
          </Grid>
          <Grid size={{ xs: 12, sm: 6, lg: 4 }}>
            <SummaryCard label="Total Expenses" value={formatCurrency(expenses)} icon={<TrendingDownOutlinedIcon sx={{ fontSize: 20 }} />} accent="var(--color-expense)" index={2} trend={{ value: expenseTrend, label: 'vs last month' }} />
          </Grid>
        </Grid>
      </PageSection>

      {/* ── Charts ── */}
      <PageSection>
        <Grid container spacing={3}>
          <Grid size={{ xs: 12, lg: 7 }}>
            <RevealSection index={1}><BalanceTrendChart transactions={transactions} /></RevealSection>
          </Grid>
          <Grid size={{ xs: 12, lg: 5 }}>
            <RevealSection index={2}><SpendingBreakdownChart transactions={transactions} /></RevealSection>
          </Grid>
        </Grid>
      </PageSection>

      {/* ── Monthly + Recent ── */}
      <PageSection spacing="none">
        <Grid container spacing={3}>
          <Grid size={{ xs: 12, lg: 7 }}>
            <RevealSection index={3}><MonthlyComparisonChart transactions={transactions} /></RevealSection>
          </Grid>
          <Grid size={{ xs: 12, lg: 5 }}>
            <RevealSection index={4}>
              <Card
                component={motion.div}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.5 }}
                sx={{ height: '100%', display: 'flex', flexDirection: 'column', '&:hover': { boxShadow: '0 8px 24px rgba(15, 23, 42, 0.08)' }, transition: 'box-shadow 0.3s ease' }}
              >
                <CardContent sx={{ p: { xs: 2, sm: 2.5, md: 3 }, '&:last-child': { pb: { xs: 2, sm: 2.5, md: 3 } }, flex: 1, display: 'flex', flexDirection: 'column' }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2.5 }}>
                    <Box>
                      <Typography sx={{ fontFamily: '"Plus Jakarta Sans", sans-serif', fontWeight: 700, fontSize: '15px', color: 'var(--ink)', mb: 0.25 }}>Recent Activity</Typography>
                      <Typography sx={{ fontSize: '12px', color: 'var(--ink2)' }}>Latest 5 transactions</Typography>
                    </Box>
                    {currentMonth && (
                      <Box sx={{ textAlign: 'right' }}>
                        <Typography sx={{ fontSize: '11px', fontWeight: 500, color: 'var(--ink2)' }}>This month net</Typography>
                        <Typography sx={{ fontFamily: '"Plus Jakarta Sans", sans-serif', fontWeight: 700, fontSize: '16px', color: currentMonth.net >= 0 ? 'var(--color-income)' : 'var(--color-expense)', lineHeight: 1.2 }}>
                          {currentMonth.net >= 0 ? '+' : ''}{formatCurrency(currentMonth.net)}
                        </Typography>
                      </Box>
                    )}
                  </Box>

                  <Box sx={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
                    {recentTransactions.map((t, i) => {
                      const isIncome = t.type === 'income';
                      return (
                        <Box key={t.id}>
                          <Box
                            component={motion.div}
                            initial={{ opacity: 0, x: -8 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.5 + i * 0.05, duration: 0.3 }}
                            sx={{ display: 'flex', alignItems: 'center', gap: { xs: 1, md: 1.5 }, py: 1.25, '&:hover': { bgcolor: 'var(--surface)', mx: -1.5, px: 1.5, borderRadius: 2 }, transition: 'all 0.15s ease' }}
                          >
                            <Box sx={{ width: 6, height: 6, borderRadius: '50%', bgcolor: isIncome ? 'var(--color-income)' : 'var(--color-expense)', flexShrink: 0 }} />
                            <Box sx={{ flex: 1, minWidth: 0 }}>
                              <Typography sx={{ fontSize: '13px', fontWeight: 500, color: 'var(--ink)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{t.description}</Typography>
                              <Typography sx={{ fontSize: '11px', color: 'var(--ink2)' }}>{formatDateShort(t.date)}</Typography>
                            </Box>
                            <Box sx={{ display: { xs: 'none', sm: 'block' }, flexShrink: 0 }}>
                              <CategoryChip category={t.category} size="small" showDot={false} />
                            </Box>
                            <Typography sx={{ fontFamily: '"Plus Jakarta Sans", sans-serif', fontWeight: 700, fontSize: '13px', color: isIncome ? 'var(--color-income)' : 'var(--color-expense)', flexShrink: 0, textAlign: 'right', minWidth: 70 }}>
                              {isIncome ? '+' : '-'}{formatCurrency(t.amount)}
                            </Typography>
                          </Box>
                          {i < recentTransactions.length - 1 && <Divider sx={{ borderColor: 'var(--border)', opacity: 0.5 }} />}
                        </Box>
                      );
                    })}
                  </Box>

                  <Box sx={{ mt: 2, pt: 2, borderTop: '1px solid var(--border)' }}>
                    <Button
                      component={motion.button}
                      whileHover={{ x: 3 }}
                      transition={{ type: 'spring', stiffness: 400, damping: 25 }}
                      onClick={() => navigate('/transactions')}
                      endIcon={<ArrowForwardIcon sx={{ fontSize: 14 }} />}
                      sx={{ color: 'var(--primary)', p: 0, minWidth: 'auto', fontWeight: 600, fontSize: '13px', '&:hover': { bgcolor: 'transparent' } }}
                    >
                      View all transactions
                    </Button>
                  </Box>
                </CardContent>
              </Card>
            </RevealSection>
          </Grid>
        </Grid>
      </PageSection>
    </Box>
  );
}
