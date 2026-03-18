import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';

const ThemeContext = createContext(null);
const THEME_KEY = 'skytracker-theme';

function getInitialTheme() {
  if (typeof window === 'undefined') return 'dark';

  try {
    const stored = window.localStorage.getItem(THEME_KEY);
    if (stored === 'light' || stored === 'dark') return stored;
  } catch {
    // ignore
  }

  // Если нет сохраненной темы, по умолчанию возвращаем 'dark'
  return 'dark';
}

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(getInitialTheme);

  useEffect(() => {
    try {
      window.localStorage.setItem(THEME_KEY, theme);
    } catch {
      // ignore
    }

    const root = document.documentElement;
    const body = document.body;

    if (theme === 'dark') {
      root.classList.add('dark');
      if (body) {
        body.style.background =
          'radial-gradient(circle at top, rgba(56, 189, 248, 0.32), transparent 55%), ' +
          'radial-gradient(circle at bottom, rgba(30, 64, 175, 0.5), transparent 60%), ' +
          'radial-gradient(circle at 15% 80%, rgba(147, 51, 234, 0.18), transparent 55%), ' +
          '#020617';
      }
    } else {
      root.classList.remove('dark');
      if (body) {
        body.style.background =
          'radial-gradient(circle at top left, rgba(56, 189, 248, 0.18), transparent 60%), ' +
          'radial-gradient(circle at bottom right, rgba(129, 140, 248, 0.12), transparent 55%), ' +
          '#e5f0ff';
      }
    }
  }, [theme]);

  const toggleTheme = useCallback(
    () => setTheme((current) => (current === 'dark' ? 'light' : 'dark')),
    [],
  );

  const value = useMemo(
    () => ({
      theme,
      toggleTheme,
      isDarkMode: theme === 'dark', // Добавляем isDarkMode для удобства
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