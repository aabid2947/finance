/**
 * @file components/transactions/TransactionRow.tsx
 * @description Individual transaction row — desktop table row + mobile stacked card.
 * On xs screens renders as a stacked card with amount/category/type hierarchy.
 * On sm+ renders as a traditional table row.
 */

import TableRow from '@mui/material/TableRow';
import TableCell from '@mui/material/TableCell';
import Typography from '@mui/material/Typography';
import IconButton from '@mui/material/IconButton';
import Box from '@mui/material/Box';
import Tooltip from '@mui/material/Tooltip';
import EditOutlinedIcon from '@mui/icons-material/EditOutlined';
import DeleteOutlineOutlinedIcon from '@mui/icons-material/DeleteOutlineOutlined';
import TrendingUpOutlinedIcon from '@mui/icons-material/TrendingUpOutlined';
import TrendingDownOutlinedIcon from '@mui/icons-material/TrendingDownOutlined';
import { motion } from 'framer-motion';
import type { Transaction } from '../../types';
import { formatCurrency, formatDate } from '../../utils';
import { CategoryChip } from '../common';

interface TransactionRowProps {
  transaction: Transaction;
  index: number;
  isAdmin: boolean;
  onEdit: (transaction: Transaction) => void;
  onDelete: (id: string) => void;
}

/** Mobile card layout — visible on xs only */
function MobileCard({ transaction, index, isAdmin, onEdit, onDelete }: TransactionRowProps) {
  const isIncome = transaction.type === 'income';

  return (
    <Box
      component={motion.div}
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.03, duration: 0.3 }}
      sx={{
        display: { xs: 'flex', sm: 'none' },
        flexDirection: 'column',
        gap: 1.25,
        p: 2,
        borderBottom: '1px solid var(--border)',
        '&:hover': { bgcolor: 'var(--surface)' },
        transition: 'background-color 0.2s ease',
      }}
    >
      {/* Top row: description + amount */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 1.5 }}>
        <Box sx={{ flex: 1, minWidth: 0 }}>
          <Typography sx={{ fontSize: '14px', fontWeight: 500, color: 'var(--ink)', mb: 0.25 }}>
            {transaction.description}
          </Typography>
          <Typography sx={{ fontSize: '12px', color: 'var(--ink2)' }}>
            {formatDate(transaction.date)}
          </Typography>
        </Box>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, flexShrink: 0 }}>
          {isIncome ? (
            <TrendingUpOutlinedIcon sx={{ fontSize: 14, color: 'var(--color-income)' }} />
          ) : (
            <TrendingDownOutlinedIcon sx={{ fontSize: 14, color: 'var(--color-expense)' }} />
          )}
          <Typography
            sx={{
              fontFamily: '"Plus Jakarta Sans", sans-serif',
              fontWeight: 700,
              fontSize: '15px',
              color: isIncome ? 'var(--color-income)' : 'var(--color-expense)',
            }}
          >
            {isIncome ? '+' : '-'}{formatCurrency(transaction.amount)}
          </Typography>
        </Box>
      </Box>

      {/* Bottom row: category + actions */}
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <CategoryChip category={transaction.category} />
        {isAdmin && (
          <Box sx={{ display: 'flex', gap: 0.5 }}>
            <IconButton size="small" onClick={() => onEdit(transaction)} sx={{ color: 'var(--ink2)', '&:hover': { color: 'var(--secondary)' } }}>
              <EditOutlinedIcon sx={{ fontSize: 16 }} />
            </IconButton>
            <IconButton size="small" onClick={() => onDelete(transaction.id)} sx={{ color: 'var(--ink2)', '&:hover': { color: 'var(--color-expense)' } }}>
              <DeleteOutlineOutlinedIcon sx={{ fontSize: 16 }} />
            </IconButton>
          </Box>
        )}
      </Box>
    </Box>
  );
}

/** Desktop table row — visible on sm+ */
function DesktopRow({ transaction, index, isAdmin, onEdit, onDelete }: TransactionRowProps) {
  const isIncome = transaction.type === 'income';

  return (
    <TableRow
      component={motion.tr}
      initial={{ opacity: 0, x: -8 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.03, duration: 0.3 }}
      sx={{
        display: { xs: 'none', sm: 'table-row' },
        '&:hover': { bgcolor: 'var(--surface)' },
        '& td': { borderBottom: '1px solid var(--border)', py: 1.75, px: 2 },
      }}
    >
      <TableCell>
        <Typography sx={{ fontSize: '13px', color: 'var(--ink2)', whiteSpace: 'nowrap' }}>
          {formatDate(transaction.date)}
        </Typography>
      </TableCell>
      <TableCell>
        <Typography sx={{ fontSize: '14px', fontWeight: 500, color: 'var(--ink)' }}>
          {transaction.description}
        </Typography>
      </TableCell>
      <TableCell>
        <CategoryChip category={transaction.category} />
      </TableCell>
      <TableCell align="right">
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: 0.5 }}>
          {isIncome ? (
            <TrendingUpOutlinedIcon sx={{ fontSize: 15, color: 'var(--color-income)' }} />
          ) : (
            <TrendingDownOutlinedIcon sx={{ fontSize: 15, color: 'var(--color-expense)' }} />
          )}
          <Typography
            sx={{
              fontFamily: '"Plus Jakarta Sans", sans-serif',
              fontWeight: 700,
              fontSize: '14px',
              color: isIncome ? 'var(--color-income)' : 'var(--color-expense)',
            }}
          >
            {isIncome ? '+' : '-'}{formatCurrency(transaction.amount)}
          </Typography>
        </Box>
      </TableCell>
      <TableCell align="right" sx={{ width: 80, pr: 1 }}>
        {isAdmin && (
          <Box sx={{ display: 'flex', gap: 0.25, justifyContent: 'flex-end' }}>
            <Tooltip title="Edit" arrow>
              <IconButton size="small" onClick={() => onEdit(transaction)} sx={{ color: 'var(--ink2)', '&:hover': { color: 'var(--secondary)', bgcolor: 'rgba(245, 158, 11, 0.08)' } }}>
                <EditOutlinedIcon sx={{ fontSize: 17 }} />
              </IconButton>
            </Tooltip>
            <Tooltip title="Delete" arrow>
              <IconButton size="small" onClick={() => onDelete(transaction.id)} sx={{ color: 'var(--ink2)', '&:hover': { color: 'var(--color-expense)', bgcolor: 'var(--color-expense-soft)' } }}>
                <DeleteOutlineOutlinedIcon sx={{ fontSize: 17 }} />
              </IconButton>
            </Tooltip>
          </Box>
        )}
      </TableCell>
    </TableRow>
  );
}

export default function TransactionRow(props: TransactionRowProps) {
  return (
    <>
      <MobileCard {...props} />
      <DesktopRow {...props} />
    </>
  );
}
