/**
 * @file components/common/CategoryChip.tsx
 * @description Color-coded category label chip.
 * Contains: CategoryChip component — MUI Chip with category-specific color.
 */

import Chip from '@mui/material/Chip';
import Box from '@mui/material/Box';
import { CATEGORY_COLORS } from '../../constants/colors';

interface CategoryChipProps {
  category: string;
  size?: 'small' | 'medium';
  showDot?: boolean;
  onClick?: () => void;
  selected?: boolean;
}

export default function CategoryChip({
  category,
  size = 'small',
  showDot = true,
  onClick,
  selected = false,
}: CategoryChipProps) {
  const color = CATEGORY_COLORS[category] || '#94A3B8';

  return (
    <Chip
      label={
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75 }}>
          {showDot && (
            <Box
              sx={{
                width: 6,
                height: 6,
                borderRadius: '50%',
                bgcolor: color,
                flexShrink: 0,
                boxShadow: selected ? `0 0 6px ${color}` : 'none',
                transition: 'box-shadow 0.2s ease',
              }}
            />
          )}
          {category}
        </Box>
      }
      size={size}
      onClick={onClick}
      sx={{
        fontWeight: 500,
        fontSize: '12px',
        bgcolor: selected ? `${color}18` : `${color}0D`,
        color: color,
        border: `1px solid ${selected ? `${color}40` : `${color}1A`}`,
        height: size === 'small' ? 26 : 30,
        cursor: onClick ? 'pointer' : 'default',
        transition: 'all 0.2s ease',
        '&:hover': onClick
          ? {
              bgcolor: `${color}18`,
              border: `1px solid ${color}40`,
              boxShadow: `0 2px 8px ${color}15`,
            }
          : {},
        '& .MuiChip-label': { px: 1 },
      }}
    />
  );
}
