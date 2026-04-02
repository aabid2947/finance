/**
 * @file components/transactions/TransactionTable.tsx
 * @description Main transaction list — table on desktop, card list on mobile.
 */

import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import TableSortLabel from '@mui/material/TableSortLabel';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import type { Transaction, TransactionSortKey } from '../../types';
import { useTransactionStore } from '../../store/useTransactionStore';
import { useRoleAccess } from '../../hooks';
import { EmptyState } from '../ui';
import TransactionRow from './TransactionRow';
import ReceiptLongOutlinedIcon from '@mui/icons-material/ReceiptLongOutlined';

interface TransactionTableProps {
  transactions: Transaction[];
  onEdit: (transaction: Transaction) => void;
  onDelete: (id: string) => void;
}

interface HeadCell {
  key: TransactionSortKey | null;
  label: string;
  align?: 'left' | 'right';
}

const HEAD_CELLS: HeadCell[] = [
  { key: 'date', label: 'Date' },
  { key: null, label: 'Description' },
  { key: 'category', label: 'Category' },
  { key: 'amount', label: 'Amount', align: 'right' },
  { key: null, label: '', align: 'right' },
];

export default function TransactionTable({ transactions, onEdit, onDelete }: TransactionTableProps) {
  const sort = useTransactionStore((s) => s.sort);
  const setSort = useTransactionStore((s) => s.setSort);
  const { isAdmin } = useRoleAccess();

  const handleSort = (key: TransactionSortKey) => {
    setSort({ key, direction: sort.key === key && sort.direction === 'asc' ? 'desc' : 'asc' });
  };

  if (transactions.length === 0) {
    return (
      <EmptyState
        icon={<ReceiptLongOutlinedIcon sx={{ fontSize: 36 }} />}
        title="No transactions found"
        description="Try adjusting your filters or add a new transaction."
      />
    );
  }

  return (
    <TableContainer>
      <Box sx={{ px: 2, py: 1.5 }}>
        <Typography sx={{ fontSize: '12px', fontWeight: 500, color: 'var(--ink2)' }}>
          {transactions.length} transaction{transactions.length !== 1 ? 's' : ''}
        </Typography>
      </Box>

      {/* Desktop table header — hidden on xs */}
      <Table>
        <TableHead sx={{ display: { xs: 'none', sm: 'table-header-group' } }}>
          <TableRow>
            {HEAD_CELLS.map((cell, i) => (
              <TableCell
                key={i}
                align={cell.align || 'left'}
                sx={{
                  fontWeight: 600,
                  fontSize: '12px',
                  color: 'var(--ink2)',
                  borderBottom: '2px solid var(--border)',
                  py: 1.5,
                  px: 2,
                  whiteSpace: 'nowrap',
                }}
              >
                {cell.key ? (
                  <TableSortLabel
                    active={sort.key === cell.key}
                    direction={sort.key === cell.key ? sort.direction : 'asc'}
                    onClick={() => handleSort(cell.key!)}
                    sx={{
                      '&.Mui-active': { color: 'var(--primary)' },
                      '& .MuiTableSortLabel-icon': { color: 'var(--primary) !important' },
                    }}
                  >
                    {cell.label}
                  </TableSortLabel>
                ) : (
                  cell.label
                )}
              </TableCell>
            ))}
          </TableRow>
        </TableHead>

        {/* Desktop rows render inside tbody */}
        <TableBody sx={{ display: { xs: 'none', sm: 'table-row-group' } }}>
          {transactions.map((t, i) => (
            <TransactionRow key={t.id} transaction={t} index={i} isAdmin={isAdmin} onEdit={onEdit} onDelete={onDelete} />
          ))}
        </TableBody>
      </Table>

      {/* Mobile card list — visible on xs only */}
      <Box sx={{ display: { xs: 'block', sm: 'none' } }}>
        {transactions.map((t, i) => (
          <TransactionRow key={t.id} transaction={t} index={i} isAdmin={isAdmin} onEdit={onEdit} onDelete={onDelete} />
        ))}
      </Box>
    </TableContainer>
  );
}
