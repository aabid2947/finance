/**
 * @file components/common/SearchInput.tsx
 * @description Reusable search input with debounce.
 * Contains: SearchInput component — TextField with animated search icon,
 * debounced onChange handler, clear button, and focus accent border.
 */

import { useState, useEffect, useRef } from 'react';
import TextField from '@mui/material/TextField';
import InputAdornment from '@mui/material/InputAdornment';
import IconButton from '@mui/material/IconButton';
import Box from '@mui/material/Box';
import SearchOutlinedIcon from '@mui/icons-material/SearchOutlined';
import CloseOutlinedIcon from '@mui/icons-material/CloseOutlined';
import { motion, AnimatePresence } from 'framer-motion';

interface SearchInputProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  debounceMs?: number;
  fullWidth?: boolean;
}

export default function SearchInput({
  value,
  onChange,
  placeholder = 'Search transactions...',
  debounceMs = 300,
  fullWidth = false,
}: SearchInputProps) {
  const [local, setLocal] = useState(value);
  const [focused, setFocused] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => {
    setLocal(value);
  }, [value]);

  const handleChange = (val: string) => {
    setLocal(val);
    clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => onChange(val), debounceMs);
  };

  const handleClear = () => {
    setLocal('');
    onChange('');
  };

  return (
    <Box sx={{ position: 'relative', minWidth: fullWidth ? '100%' : 260 }}>
      <TextField
        size="small"
        value={local}
        onChange={(e) => handleChange(e.target.value)}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        placeholder={placeholder}
        fullWidth
        slotProps={{
          input: {
            startAdornment: (
              <InputAdornment position="start">
                <motion.div
                  animate={{
                    scale: focused ? 1.1 : 1,
                    color: focused ? 'var(--primary)' : 'var(--ink2)',
                  }}
                  transition={{ duration: 0.2 }}
                  style={{ display: 'flex', alignItems: 'center' }}
                >
                  <SearchOutlinedIcon sx={{ fontSize: 18 }} />
                </motion.div>
              </InputAdornment>
            ),
            endAdornment: (
              <AnimatePresence>
                {local && (
                  <InputAdornment position="end">
                    <motion.div
                      initial={{ opacity: 0, scale: 0.6 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.6 }}
                      transition={{ duration: 0.15 }}
                    >
                      <IconButton
                        size="small"
                        onClick={handleClear}
                        edge="end"
                        sx={{
                          color: 'var(--ink2)',
                          width: 26,
                          height: 26,
                          '&:hover': {
                            color: 'var(--primary)',
                            bgcolor: 'var(--primary-soft)',
                          },
                        }}
                      >
                        <CloseOutlinedIcon sx={{ fontSize: 15 }} />
                      </IconButton>
                    </motion.div>
                  </InputAdornment>
                )}
              </AnimatePresence>
            ),
          },
        }}
        sx={{
          '& .MuiOutlinedInput-root': {
            fontSize: '14px',
            bgcolor: 'var(--paper)',
            borderRadius: 2,
            transition: 'box-shadow 0.2s ease',
            '& fieldset': {
              borderColor: 'var(--border)',
              transition: 'border-color 0.2s ease',
            },
            '&:hover fieldset': { borderColor: 'var(--ink2)' },
            '&.Mui-focused': {
              boxShadow: '0 0 0 3px var(--primary-glow)',
              '& fieldset': {
                borderColor: 'var(--primary)',
                borderWidth: '1px',
              },
            },
          },
        }}
      />
    </Box>
  );
}
