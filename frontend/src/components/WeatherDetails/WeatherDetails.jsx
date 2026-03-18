import React from 'react';
import { motion } from 'framer-motion';
import { FiWind, FiDroplet, FiTrendingUp } from 'react-icons/fi';

const WeatherDetails = ({ weather }) => {
  if (!weather) return null;

  return (
    <section className="mt-6 grid gap-4 md:grid-cols-3">
      <motion.div
        className="glass-panel rounded-2xl p-4 text-white"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div className="mb-2 flex items-center gap-2 text-sm text-white/70">
          <FiDroplet />
          <span>Влажность</span>
        </div>
        <p className="text-2xl font-semibold">{weather.humidity}%</p>
      </motion.div>

      <motion.div
        className="glass-panel rounded-2xl p-4 text-white"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div className="mb-2 flex items-center gap-2 text-sm text-white/70">
          <FiTrendingUp />
          <span>Давление</span>
        </div>
        <p className="text-2xl font-semibold">{weather.pressure} hPa</p>
      </motion.div>

      <motion.div
        className="glass-panel rounded-2xl p-4 text-white"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div className="mb-2 flex items-center gap-2 text-sm text-white/70">
          <FiWind />
          <span>Ветер</span>
        </div>
        <p className="text-2xl font-semibold">{weather.windSpeed} m/s</p>
      </motion.div>
    </section>
  );
};

export default WeatherDetails;

