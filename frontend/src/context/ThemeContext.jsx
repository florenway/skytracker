import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';

const ThemeContext = createContext(null);

export function ThemeProvider({ children }) {
  const [theme] = useState('dark');

  useEffect(() => {
    const root = document.documentElement;
    const body = document.body;

    root.classList.add('dark');
    if (body) {
      body.style.background =
        'radial-gradient(circle at top, rgba(56, 189, 248, 0.32), transparent 55%), ' +
        'radial-gradient(circle at bottom, rgba(30, 64, 175, 0.5), transparent 60%), ' +
        'radial-gradient(circle at 15% 80%, rgba(147, 51, 234, 0.18), transparent 55%), ' +
        '#020617';
    }
  }, [theme]);

  const toggleTheme = useCallback(() => {}, []);

  const value = useMemo(
    () => ({
      theme,
      toggleTheme,
    }),
    [theme, toggleTheme],
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useThemeContext() {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error('useThemeContext must be used within ThemeProvider');
  }
  return ctx;
}

