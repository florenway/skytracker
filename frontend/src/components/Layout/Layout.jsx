import React, { useEffect, useState } from 'react';
import { Link, NavLink, Outlet } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useTheme } from '../../hooks/useTheme';
import ThemeToggle from '../ThemeToggle/ThemeToggle';

const Layout = () => {
  const { isDarkMode } = useTheme();
  const [clouds, setClouds] = useState([]);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    // Create animated clouds
    const newClouds = Array.from({ length: 5 }, (_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      top: `${Math.random() * 30}%`,
      delay: Math.random() * 20,
      duration: 60 + Math.random() * 40,
      opacity: 0.1 + Math.random() * 0.2,
    }));
    setClouds(newClouds);
  }, []);

  // Закрывать меню при изменении размера окна (для десктопа)
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 768) {
        setIsMenuOpen(false);
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const navItems = [
    { path: '/', label: 'Главная' },
    { path: '/hourly', label: 'Почасовой' },
    { path: '/daily', label: '5 дней' },
    { path: '/compare', label: 'Сравнение' },
    { path: '/favorites', label: 'Избранное' },
    { path: '/news', label: 'Новости' },
    { path: '/settings', label: 'Настройки' },
    { path: '/about', label: 'О проекте' },
  ];

  // Градиенты в зависимости от темы
  const headerGradient = isDarkMode 
    ? 'from-gray-800 to-gray-900' 
    : 'from-blue-400 to-blue-600';
  
  const textColor = isDarkMode ? 'text-gray-100' : 'text-white';

  return (
    <div className="min-h-screen transition-colors duration-700">
      {/* Animated background clouds */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        {clouds.map((cloud) => (
          <motion.div
            key={cloud.id}
            className="absolute text-9xl text-white/20"
            initial={{ x: -100, y: cloud.top, opacity: cloud.opacity }}
            animate={{ x: '100vw' }}
            transition={{
              duration: cloud.duration,
              delay: cloud.delay,
              repeat: Infinity,
              ease: 'linear',
            }}
            style={{ left: cloud.left }}
          >
            ☁️
          </motion.div>
        ))}
      </div>

      {/* Хедер с динамическим градиентом */}
      <header className={`relative z-10 bg-gradient-to-r ${headerGradient} shadow-lg`}>
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            {/* Логотип */}
            <Link to="/" className="flex items-center space-x-2">
              <span className="text-2xl">🌤️</span>
              <span className={`text-xl font-bold ${textColor}`}>
                SkyTracker
              </span>
            </Link>

            {/* Десктоп навигация */}
            <nav className="hidden md:flex items-center space-x-4">
              {navItems.map((item) => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  className={({ isActive }) =>
                    `px-3 py-2 rounded-md text-sm font-medium transition-all duration-300 ${
                      textColor
                    } ${
                      isActive
                        ? isDarkMode 
                          ? 'bg-gray-700/50 shadow-lg' 
                          : 'bg-white/20 shadow-lg'
                        : isDarkMode
                          ? 'hover:bg-gray-700/30'
                          : 'hover:bg-white/10'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
              <ThemeToggle />
            </nav>

            {/* Мобильное меню кнопка */}
            <div className="flex items-center space-x-2 md:hidden">
              <ThemeToggle />
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className={`p-2 rounded-md ${textColor} ${
                  isDarkMode ? 'hover:bg-gray-700/30' : 'hover:bg-white/10'
                }`}
              >
                <svg
                  className="w-6 h-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  {isMenuOpen ? (
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M6 18L18 6M6 6l12 12"
                    />
                  ) : (
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M4 6h16M4 12h16M4 18h16"
                    />
                  )}
                </svg>
              </button>
            </div>
          </div>

          {/* Мобильное меню */}
          {isMenuOpen && (
            <nav className={`md:hidden py-4 border-t ${
              isDarkMode ? 'border-gray-700' : 'border-white/20'
            }`}>
              <div className="flex flex-col space-y-2">
                {navItems.map((item) => (
                  <NavLink
                    key={item.path}
                    to={item.path}
                    onClick={() => setIsMenuOpen(false)}
                    className={({ isActive }) =>
                      `px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                        textColor
                      } ${
                        isActive
                          ? isDarkMode 
                            ? 'bg-gray-700/50' 
                            : 'bg-white/20'
                          : isDarkMode
                            ? 'hover:bg-gray-700/30'
                            : 'hover:bg-white/10'
                      }`
                    }
                  >
                    {item.label}
                  </NavLink>
                ))}
              </div>
            </nav>
          )}
        </div>
      </header>

      {/* Main content */}
      <div className="relative z-10">
        <Outlet />
      </div>

      
      
    </div>
  );
};

export default Layout;