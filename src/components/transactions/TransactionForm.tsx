/**
 * @file components/transactions/TransactionForm.tsx
 * @description Add/Edit transaction form (admin role only).
 */

import { useState, useEffect } from 'react';
import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import DialogActions from '@mui/material/DialogActions';
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';
import FormControl from '@mui/material/FormControl';
import InputLabel from '@mui/material/InputLabel';
import Select from '@mui/material/Select';
import MenuItem from '@mui/material/MenuItem';
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup';
import ToggleButton from '@mui/material/ToggleButton';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import InputAdornment from '@mui/material/InputAdornment';
import type { Transaction, TransactionType, TransactionCategory } from '../../types';
import { useTransactionStore } from '../../store/useTransactionStore';
import { INCOME_CATEGORIES, EXPENSE_CATEGORIES } from '../../constants/categories';

interface TransactionFormProps {
  open: boolean;
  onClose: () => void;
  editTransaction?: Transaction | null;
}

const defaultForm = {
  date: new Date().toISOString().split('T')[0],
  amount: '',
  category: '' as TransactionCategory | '',
  type: 'expense' as TransactionType,
  description: '',
};

export default function TransactionForm({ open, onClose, editTransaction }: TransactionFormProps) {
  const addTransaction = useTransactionStore((s) => s.addTransaction);
  const editTransactionAction = useTransactionStore((s) => s.editTransaction);
  const [form, setForm] = useState(defaultForm);
  const isEditing = !!editTransaction;
  const availableCategories = form.type === 'income' ? INCOME_CATEGORIES : EXPENSE_CATEGORIES;

  useEffect(() => {
    if (editTransaction) {
      setForm({ date: editTransaction.date, amount: editTransaction.amount.toString(), category: editTransaction.category, type: editTransaction.type, description: editTransaction.description });
    } else {
      setForm(defaultForm);
    }
  }, [editTransaction, open]);

  const handleSubmit = () => {
    const amount = parseFloat(form.amount);
    if (!form.date || !amount || !form.category || !form.description) return;
    if (isEditing && editTransaction) {
      editTransactionAction(editTransaction.id, { date: form.date, amount, category: form.category as TransactionCategory, type: form.type, description: form.description });
    } else {
      addTransaction({ id: `t-${Date.now()}`, date: form.date, amount, category: form.category as TransactionCategory, type: form.type, description: form.description });
    }
    onClose();
  };

  const inputSx = {
    '& .MuiOutlinedInput-root': {
      fontSize: '14px', bgcolor: 'var(--paper)', borderRadius: 2,
      '& fieldset': { borderColor: 'var(--border)' },
      '&:hover fieldset': { borderColor: 'var(--ink2)' },
      '&.Mui-focused fieldset': { borderColor: 'var(--primary)', borderWidth: '1px' },
    },
    '& .MuiInputLabel-root': { fontSize: '14px' },
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth
      PaperProps={{ sx: { bgcolor: 'var(--paper2)', backgroundImage: 'none', border: '1px solid var(--border)', borderRadius: 3, boxShadow: '0 20px 50px rgba(15, 23, 42, 0.15)' } }}
    >
      <DialogTitle sx={{ pb: 1 }}>
        <Typography sx={{ fontFamily: '"Plus Jakarta Sans", sans-serif', fontWeight: 700, fontSize: '17px', color: 'var(--ink)' }}>
          {isEditing ? 'Edit Transaction' : 'Add Transaction'}
        </Typography>
      </DialogTitle>

      <DialogContent sx={{ display: 'flex', flexDirection: 'column', gap: 2.5, pt: '12px !important' }}>
        {/* Type toggle */}
        <Box>
          <Typography sx={{ fontSize: '12px', fontWeight: 600, color: 'var(--ink2)', mb: 1 }}>Type</Typography>
          <ToggleButtonGroup value={form.type} exclusive onChange={(_, val) => { if (val) setForm((f) => ({ ...f, type: val, category: '' })); }} fullWidth size="small"
            sx={{
              bgcolor: 'var(--paper)', border: '1px solid var(--border)', borderRadius: 2,
              '& .MuiToggleButtonGroup-grouped': {
                border: 'none', borderRadius: '8px !important', py: 1,
                fontWeight: 600, fontSize: '13px', textTransform: 'none', color: 'var(--ink2)',
                '&.Mui-selected[value="income"]': { bgcolor: 'var(--color-income)', color: '#fff', '&:hover': { bgcolor: 'var(--color-income)' } },
                '&.Mui-selected[value="expense"]': { bgcolor: 'var(--color-expense)', color: '#fff', '&:hover': { bgcolor: 'var(--color-expense)' } },
              },
            }}
          >
            <ToggleButton value="income">Income</ToggleButton>
            <ToggleButton value="expense">Expense</ToggleButton>
          </ToggleButtonGroup>
        </Box>

        <Box sx={{ display: 'flex', gap: 2 }}>
          <TextField label="Amount" type="number" value={form.amount} onChange={(e) => setForm((f) => ({ ...f, amount: e.target.value }))} fullWidth
            slotProps={{ input: { startAdornment: <InputAdornment position="start"><Typography sx={{ color: 'var(--ink2)', fontSize: '14px' }}>$</Typography></InputAdornment> } }}
            sx={inputSx}
          />
          <TextField label="Date" type="date" value={form.date} onChange={(e) => setForm((f) => ({ ...f, date: e.target.value }))} fullWidth
            slotProps={{ inputLabel: { shrink: true } }} sx={inputSx}
          />
        </Box>

        <FormControl fullWidth size="small">
          <InputLabel sx={{ fontSize: '14px' }}>Category</InputLabel>
          <Select value={form.category} label="Category" onChange={(e) => setForm((f) => ({ ...f, category: e.target.value as TransactionCategory }))}
            sx={{ fontSize: '14px', borderRadius: 2, bgcolor: 'var(--paper)',
              '& .MuiOutlinedInput-notchedOutline': { borderColor: 'var(--border)' },
              '&:hover .MuiOutlinedInput-notchedOutline': { borderColor: 'var(--ink2)' },
              '&.Mui-focused .MuiOutlinedInput-notchedOutline': { borderColor: 'var(--primary)', borderWidth: '1px' },
            }}
          >
            {availableCategories.map((cat) => <MenuItem key={cat} value={cat}>{cat}</MenuItem>)}
          </Select>
        </FormControl>

        <TextField label="Description" value={form.description} onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))} fullWidth multiline rows={2} sx={inputSx} />
      </DialogContent>

      <DialogActions sx={{ px: 3, pb: 3 }}>
        <Button onClick={onClose} variant="outlined" sx={{ px: 3 }}>Cancel</Button>
        <Button onClick={handleSubmit} variant="contained" color="primary" sx={{ px: 4 }}>
          {isEditing ? 'Save Changes' : 'Add Transaction'}
        </Button>
      </DialogActions>
    </Dialog>
  );
}
