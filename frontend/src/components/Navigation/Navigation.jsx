import React from 'react';
import { NavLink } from 'react-router-dom';

const links = [
  { to: '/', label: 'Главная' },
  { to: '/quality', label: 'Качество воздуха' },
  { to: '/uv', label: 'УФ-индекс' },
  { to: '/details', label: 'Детали дня' },
  { to: '/compare', label: 'Сравнение' },
  { to: '/health', label: 'Здоровье' },
];

const baseClass =
  'rounded-xl border px-3 py-2 text-xs font-medium backdrop-blur-xl transition md:text-sm';

const Navigation = () => {
  return (
    <nav className="mb-6">
      <div className="glass-panel flex flex-wrap gap-2 rounded-2xl p-2">
        {links.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            className={({ isActive }) =>
              `${baseClass} ${
                isActive
                  ? 'border-sky-300/60 bg-sky-500/30 text-white'
                  : 'border-white/20 bg-white/10 text-white/80 hover:bg-white/20'
              }`
            }
          >
            {link.label}
          </NavLink>
        ))}
      </div>
    </nav>
  );
};

export default Navigation;
