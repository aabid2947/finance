/**
 * @file providers/AppProviders.tsx
 * @description Composes all application-level providers into a single wrapper.
 * Contains: AppProviders component — wraps children with MUI ThemeProvider,
 * CssBaseline, and BrowserRouter. Single entry point for all context providers.
 */

import { type ReactNode } from 'react';
import { BrowserRouter } from 'react-router-dom';
import { ThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import { theme } from '../config/theme';

interface AppProvidersProps {
  children: ReactNode;
}

export default function AppProviders({ children }: AppProvidersProps) {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <BrowserRouter>{children}</BrowserRouter>
    </ThemeProvider>
  );
}
