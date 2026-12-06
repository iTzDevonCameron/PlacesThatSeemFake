'use client';

import { createContext, useContext, useMemo, useState, type ReactNode } from 'react';
import { createTheme, ThemeProvider, CssBaseline, type PaletteMode } from '@mui/material';

interface ThemeContextValue {
  mode: PaletteMode;
  toggleColorMode: () => void;
}

const ThemeContext = createContext<ThemeContextValue | undefined>(undefined);

export function ThemeContextProvider({ children }: { children: ReactNode }) {
  const [mode, setMode] = useState<PaletteMode>('dark');

  const toggleColorMode = () => {
    setMode((currentMode) => (currentMode === 'light' ? 'dark' : 'light'));
  };

  const theme = useMemo(
    () =>
      createTheme({
        palette: {
          mode,
          primary: {
            main: '#63C7B2',
          },
          secondary: {
            main: '#FFD5C2',
          },
          background:
            mode === 'light'
              ? { default: '#f5f7fa', paper: '#ffffff' }
              : { default: '#0B0F14', paper: '#141B22' },
          text:
            mode === 'light'
              ? { primary: '#141B22', secondary: '#64748B' }
              : { primary: '#E8EDF2', secondary: '#94A3B8' },
          divider: mode === 'light' ? '#E2E8F0' : '#263539',
        },
        typography: {
          fontFamily: 'Inria Sans, sans-serif',
          button: {
            textTransform: 'none',
            fontWeight: 600,
          },
        },
        shape: {
          borderRadius: 8,
        },
      }),
    [mode],
  );

  const contextValue = useMemo(
    () => ({ mode, toggleColorMode }),
    [mode],
  );

  return (
    <ThemeContext.Provider value={contextValue}>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        {children}
      </ThemeProvider>
    </ThemeContext.Provider>
  );
}

export function useThemeContext() {
  const context = useContext(ThemeContext);

  if (!context) {
    throw new Error('useThemeContext must be used within ThemeContextProvider');
  }

  return context;
}