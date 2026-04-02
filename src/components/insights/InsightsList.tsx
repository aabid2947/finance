/**
 * @file components/insights/InsightsList.tsx
 * @description Renders a grid of financial insight cards.
 */

import { useMemo } from 'react';
import Grid from '@mui/material/Grid';
import Box from '@mui/material/Box';
import InsightsOutlinedIcon from '@mui/icons-material/InsightsOutlined';
import { useTransactionStore } from '../../store/useTransactionStore';
import { generateInsights } from '../../data/insights';
import { InsightCard } from '../cards';
import { EmptyState, RevealSection, PageSection, PageHeader } from '../ui';

export default function InsightsList() {
  const transactions = useTransactionStore((s) => s.transactions);
  const insights = useMemo(() => generateInsights(transactions), [transactions]);

  if (insights.length === 0) {
    return (
      <EmptyState
        icon={<InsightsOutlinedIcon sx={{ fontSize: 36 }} />}
        title="No insights available"
        description="Add more transactions to generate financial insights."
      />
    );
  }

  return (
    <Box>
      <PageSection spacing="sm">
        <RevealSection>
          <PageHeader
            title="Financial Insights"
            subtitle="Key observations from your spending and income patterns"
          />
        </RevealSection>
      </PageSection>

      <Grid container spacing={3}>
        {insights.map((insight, i) => (
          <Grid key={insight.id} size={{ xs: 12, sm: 6, lg: 4 }}>
            <InsightCard insight={insight} index={i} />
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}
