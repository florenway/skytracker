import React from 'react';
import { motion } from 'framer-motion';
import { FiMoon, FiSun } from 'react-icons/fi';
import { useTheme } from '../../hooks/useTheme';

const ThemeToggle = () => {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <motion.button
      type="button"
      onClick={toggleTheme}
      className="glass-panel flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-slate-100 transition hover:border-sky-400 hover:text-sky-300"
      whileTap={{ scale: 0.9 }}
      aria-label="Переключить тему"
    >
      {isDark ? <FiMoon /> : <FiSun />}
    </motion.button>
  );
};

export default ThemeToggle;

