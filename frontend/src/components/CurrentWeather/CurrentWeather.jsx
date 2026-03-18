import React from 'react';
import { motion } from 'framer-motion';
import { format } from 'date-fns';
import { ru } from 'date-fns/locale';

const CurrentWeather = ({ weather, unit }) => {
  const temperature =
    unit === 'celsius'
      ? weather.temperature
      : Math.round((weather.temperature * 9) / 5 + 32);

  const feelsLike =
    unit === 'celsius'
      ? weather.feelsLike
      : Math.round((weather.feelsLike * 9) / 5 + 32);

  const getWeatherIcon = (iconCode) =>
    `https://openweathermap.org/img/wn/${iconCode}@4x.png`;

  return (
    <motion.div
      className="mb-8 rounded-3xl border border-white/20 bg-white/10 p-8 backdrop-blur-xl"
      whileHover={{ scale: 1.02 }}
      transition={{ type: 'spring', stiffness: 300 }}
    >
      <div className="flex flex-col items-center justify-between md:flex-row">
        <div className="mb-6 text-center text-white md:mb-0 md:text-left">
          <h2 className="mb-2 text-4xl font-bold">
            {weather.city}, {weather.country}
          </h2>
          <p className="text-lg text-white/70">
            {format(new Date(weather.timestamp * 1000), 'd MMMM yyyy, EEEE', {
              locale: ru,
            })}
          </p>
          <p className="text-white/70">{weather.weather.description}</p>
        </div>

        <div className="flex items-center gap-8">
          <img
            src={getWeatherIcon(weather.weather.icon)}
            alt={weather.weather.description}
            className="h-24 w-24 drop-shadow-lg"
          />
          <div className="text-center">
            <motion.div
              className="text-7xl font-bold text-white"
              key={temperature}
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: 'spring' }}
            >
              {temperature}°{unit === 'celsius' ? 'C' : 'F'}
            </motion.div>
            <p className="mt-2 text-white/70">
              Ощущается как {feelsLike}°{unit === 'celsius' ? 'C' : 'F'}
            </p>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default CurrentWeather;

