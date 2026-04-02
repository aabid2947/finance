/**
 * @file pages/TransactionsPage.tsx
 * @description Transactions list page with filtering and search.
 * Fulfills "Transactions Section" requirement.
 */

import { useState, useCallback } from 'react';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import AddOutlinedIcon from '@mui/icons-material/AddOutlined';
import { motion } from 'framer-motion';
import { TransactionFilters, TransactionTable, TransactionForm } from '../components/transactions';
import { RevealSection, PageSection, PageHeader } from '../components/ui';
import { useFilteredTransactions, usePageMeta, useRoleAccess } from '../hooks';
import { useTransactionStore } from '../store/useTransactionStore';
import type { Transaction } from '../types';

export default function TransactionsPage() {
  usePageMeta({
    title: 'Transactions',
    description:
      'Search, filter, sort, and manage transactions by date, category, type, and amount.',
    path: '/transactions',
    keywords:
      'transactions page, expense list, transaction filters, sort transactions, finance records',
  });

  const filteredTransactions = useFilteredTransactions();
  const deleteTransaction = useTransactionStore((s) => s.deleteTransaction);
  const { isAdmin } = useRoleAccess();
  const [formOpen, setFormOpen] = useState(false);
  const [editTarget, setEditTarget] = useState<Transaction | null>(null);

  const handleEdit = useCallback((transaction: Transaction) => { setEditTarget(transaction); setFormOpen(true); }, []);
  const handleDelete = useCallback((id: string) => { deleteTransaction(id); }, [deleteTransaction]);
  const handleFormClose = () => { setFormOpen(false); setEditTarget(null); };

  return (
    <Box>
      <PageSection spacing="md">
        <RevealSection>
          <PageHeader
            title="Transactions"
            subtitle="View, filter, and manage your financial activity"
            action={
              isAdmin ? (
                <Button
                  component={motion.button}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  variant="contained"
                  color="primary"
                  startIcon={<AddOutlinedIcon />}
                  onClick={() => setFormOpen(true)}
                >
                  Add Transaction
                </Button>
              ) : undefined
            }
          />
        </RevealSection>
      </PageSection>

      <PageSection spacing="sm">
        <RevealSection index={1}>
          <TransactionFilters />
        </RevealSection>
      </PageSection>

      <PageSection spacing="none">
        <RevealSection index={2}>
          <Card sx={{ overflow: 'hidden', '&:hover': { boxShadow: '0 8px 24px rgba(15, 23, 42, 0.08)' }, transition: 'box-shadow 0.3s ease' }}>
            <TransactionTable transactions={filteredTransactions} onEdit={handleEdit} onDelete={handleDelete} />
          </Card>
        </RevealSection>
      </PageSection>

      <TransactionForm open={formOpen} onClose={handleFormClose} editTransaction={editTarget} />
    </Box>
  );
}
