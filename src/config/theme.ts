/**
 * @file config/theme.ts
 * @description MUI theme configuration — finance dashboard design system.
 * Navy/indigo primary, cool grays, Plus Jakarta Sans + Inter typography,
 * soft rounded cards, clean professional aesthetic.
 */

import { createTheme } from '@mui/material/styles';
import { COLORS } from '../constants/colors';
import { FONTS } from '../constants/typography';

export const theme = createTheme({
  palette: {
    mode: 'light',
    background: {
      default: COLORS.paper,
      paper: COLORS.paper2,
    },
    primary: { main: COLORS.primary },
    secondary: { main: COLORS.secondary },
    text: {
      primary: COLORS.ink,
      secondary: COLORS.ink2,
    },
    success: { main: COLORS.income },
    error: { main: COLORS.expense },
  },
  typography: {
    fontFamily: FONTS.body,
    h1: {
      fontFamily: FONTS.display,
      fontWeight: 800,
      letterSpacing: '-0.5px',
    },
    h2: {
      fontFamily: FONTS.display,
      fontWeight: 700,
      letterSpacing: '-0.3px',
    },
    h3: {
      fontFamily: FONTS.heading,
      fontWeight: 700,
    },
    h4: {
      fontFamily: FONTS.heading,
      fontWeight: 600,
      letterSpacing: '0.2px',
    },
    h5: {
      fontFamily: FONTS.heading,
      fontWeight: 600,
    },
    h6: {
      fontFamily: FONTS.heading,
      fontWeight: 600,
    },
    button: {
      fontFamily: FONTS.heading,
      fontWeight: 600,
      letterSpacing: '0.3px',
      textTransform: 'none' as const,
    },
    overline: {
      fontFamily: FONTS.heading,
      fontWeight: 600,
      letterSpacing: '0.8px',
    },
  },
  shape: {
    borderRadius: 12,
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        body: {
          backgroundColor: COLORS.paper,
          color: COLORS.ink,
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          background: COLORS.glass,
          backdropFilter: 'blur(12px)',
          border: `1px solid ${COLORS.border}`,
          borderRadius: 16,
          boxShadow: '0 1px 3px rgba(15, 23, 42, 0.04), 0 1px 2px rgba(15, 23, 42, 0.06)',
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 10,
          textTransform: 'none' as const,
          fontWeight: 600,
          padding: '10px 24px',
        },
        containedPrimary: {
          boxShadow: '0 1px 3px rgba(59, 82, 229, 0.20)',
          '&:hover': {
            boxShadow: '0 8px 25px rgba(59, 82, 229, 0.25)',
          },
        },
        outlined: {
          borderColor: COLORS.border,
          color: COLORS.ink,
          '&:hover': {
            borderColor: COLORS.primary,
            color: COLORS.primary,
            backgroundColor: COLORS.primarySoft,
          },
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundImage: 'none',
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: {
          borderRadius: 8,
        },
      },
    },
  },
});
