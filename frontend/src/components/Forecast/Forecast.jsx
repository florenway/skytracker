import React from 'react';
import { motion } from 'framer-motion';

const Forecast = ({ forecast, unit }) => {
  if (!forecast || !forecast.daily) return null;

  const convertTemp = (value) =>
    unit === 'celsius' ? value : Math.round((value * 9) / 5 + 32);

  return (
    <section className="mt-4 grid gap-4 md:grid-cols-5">
      {forecast.daily.map((item) => (
        <motion.div
          key={item.date}
          className="glass-panel rounded-2xl p-4 text-center text-white"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25 }}
        >
          <p className="text-sm text-white/70">
            {new Date(item.date * 1000).toLocaleDateString()}
          </p>
          <p className="mt-2 text-lg font-semibold">
            {convertTemp(item.temp.max)}° / {convertTemp(item.temp.min)}°
          </p>
          <p className="mt-1 text-xs text-white/60">
            {item.weather.description}
          </p>
        </motion.div>
      ))}
    </section>
  );
};

export default Forecast;

