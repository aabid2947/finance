/**
 * @file components/transactions/TransactionFilters.tsx
 * @description Filter controls bar for the transactions section.
 */

import Box from '@mui/material/Box';
import FormControl from '@mui/material/FormControl';
import Select from '@mui/material/Select';
import MenuItem from '@mui/material/MenuItem';
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup';
import ToggleButton from '@mui/material/ToggleButton';
import Typography from '@mui/material/Typography';
import Chip from '@mui/material/Chip';
import IconButton from '@mui/material/IconButton';
import Tooltip from '@mui/material/Tooltip';
import RestartAltOutlinedIcon from '@mui/icons-material/RestartAltOutlined';
import { motion } from 'framer-motion';
import { useTransactionStore } from '../../store/useTransactionStore';
import { CATEGORIES } from '../../constants/categories';
import { SearchInput } from '../common';
import type { TransactionCategory, TransactionType } from '../../types';

export default function TransactionFilters() {
  const filter = useTransactionStore((s) => s.filter);
  const setFilter = useTransactionStore((s) => s.setFilter);
  const resetFilters = useTransactionStore((s) => s.resetFilters);
  const hasActiveFilters = filter.search !== '' || filter.category !== 'all' || filter.type !== 'all';

  return (
    <Box
      component={motion.div}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      sx={{
        display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 2,
        p: { xs: 2, md: 2.5 }, bgcolor: 'var(--glass)', backdropFilter: 'blur(12px)',
        border: '1px solid var(--border)', borderRadius: 3,
      }}
    >
      <SearchInput value={filter.search} onChange={(search) => setFilter({ search })} />

      <FormControl size="small" sx={{ minWidth: 160 }}>
        <Select
          value={filter.category}
          onChange={(e) => setFilter({ category: e.target.value as TransactionCategory | 'all' })}
          sx={{
            fontSize: '14px', bgcolor: 'var(--paper)', borderRadius: 2,
            '& .MuiOutlinedInput-notchedOutline': { borderColor: 'var(--border)' },
            '&:hover .MuiOutlinedInput-notchedOutline': { borderColor: 'var(--ink2)' },
            '&.Mui-focused .MuiOutlinedInput-notchedOutline': { borderColor: 'var(--primary)', borderWidth: '1px' },
          }}
        >
          <MenuItem value="all"><Typography sx={{ fontSize: '14px', color: 'var(--ink2)' }}>All Categories</Typography></MenuItem>
          {CATEGORIES.map((cat) => <MenuItem key={cat} value={cat}><Typography sx={{ fontSize: '14px' }}>{cat}</Typography></MenuItem>)}
        </Select>
      </FormControl>

      <ToggleButtonGroup
        value={filter.type} exclusive
        onChange={(_, val) => val && setFilter({ type: val as TransactionType | 'all' })}
        size="small"
        sx={{
          bgcolor: 'var(--paper)', border: '1px solid var(--border)', borderRadius: 2,
          '& .MuiToggleButtonGroup-grouped': {
            border: 'none', borderRadius: '8px !important', px: 2, py: 0.625,
            fontWeight: 600, fontSize: '13px', textTransform: 'none', color: 'var(--ink2)',
            '&.Mui-selected': { bgcolor: 'var(--ink)', color: 'var(--paper)', '&:hover': { bgcolor: 'var(--ink)' } },
            '&:focus-visible': { outline: '2px solid var(--primary)', outlineOffset: '1px', zIndex: 1 },
          },
        }}
      >
        <ToggleButton value="all">All</ToggleButton>
        <ToggleButton value="income">Income</ToggleButton>
        <ToggleButton value="expense">Expense</ToggleButton>
      </ToggleButtonGroup>

      <Box sx={{ flex: 1 }} />

      {hasActiveFilters && (
        <Box component={motion.div} initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <Chip label="Filters active" size="small" sx={{ fontWeight: 600, fontSize: '11px', bgcolor: 'var(--primary-soft)', color: 'var(--primary)', height: 24 }} />
          <Tooltip title="Reset all filters" arrow>
            <IconButton size="small" onClick={resetFilters} sx={{ color: 'var(--ink2)', '&:hover': { color: 'var(--primary)' } }}>
              <RestartAltOutlinedIcon sx={{ fontSize: 18 }} />
            </IconButton>
          </Tooltip>
        </Box>
      )}
    </Box>
  );
}
