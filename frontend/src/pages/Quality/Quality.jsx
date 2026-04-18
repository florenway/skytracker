import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import LoadingSpinner from '../../components/LoadingSpinner/LoadingSpinner';
import ErrorMessage from '../../components/ErrorMessage/ErrorMessage';
import { getCurrentWeather, getAirPollution } from '../../services/weatherService';
import { DEFAULT_CITY } from '../../utils/constants';

const AQI_LEVELS = {
  1: {
    label: 'Хорошо',
    color: 'bg-green-500/30 border-green-300/60',
    recommendation: 'Можно спокойно гулять и заниматься спортом на улице.',
  },
  2: {
    label: 'Умеренно',
    color: 'bg-yellow-500/30 border-yellow-300/60',
    recommendation: 'Чувствительным людям лучше снизить длительные нагрузки на улице.',
  },
  3: {
    label: 'Нездорово для чувствительных групп',
    color: 'bg-orange-500/30 border-orange-300/60',
    recommendation: 'Детям и людям с астмой стоит ограничить пребывание на открытом воздухе.',
  },
  4: {
    label: 'Плохо',
    color: 'bg-red-500/30 border-red-300/60',
    recommendation: 'Сократите прогулки, по возможности оставайтесь в помещении.',
  },
  5: {
    label: 'Очень плохо',
    color: 'bg-red-700/40 border-red-500/80',
    recommendation: 'Избегайте активности на улице, используйте маску при необходимости.',
  },
};

const componentsMap = [
  { key: 'pm2_5', label: 'PM2.5' },
  { key: 'pm10', label: 'PM10' },
  { key: 'no2', label: 'NO₂' },
  { key: 'so2', label: 'SO₂' },
  { key: 'o3', label: 'O₃' },
  { key: 'co', label: 'CO' },
];

const Quality = () => {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [cityName, setCityName] = useState(DEFAULT_CITY);
  const [air, setAir] = useState(null);

  useEffect(() => {
    const city = localStorage.getItem('lastCity') || DEFAULT_CITY;
    let active = true;

    const load = async () => {
      setLoading(true);
      setError(null);

      try {
        const weather = await getCurrentWeather(city);
        const data = await getAirPollution(weather.coord.lat, weather.coord.lon);
        if (!active) return;
        setCityName(weather.city);
        setAir(data);
      } catch (err) {
        if (!active) return;
        setError(err.message || 'Не удалось загрузить качество воздуха');
      } finally {
        if (active) setLoading(false);
      }
    };

    load();
    return () => {
      active = false;
    };
  }, []);

  if (loading) return <LoadingSpinner message="Загружаем показатели воздуха..." />;
  if (error) return <ErrorMessage message={error} />;
  if (!air) return null;

  const level = AQI_LEVELS[air.aqi] || AQI_LEVELS[3];

  return (
    <div className="container mx-auto px-4 pb-8">
      <motion.div
        className={`glass-panel rounded-3xl border p-6 text-white ${level.color}`}
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h2 className="text-2xl font-bold">Качество воздуха: {cityName}</h2>
        <p className="mt-2 text-4xl font-extrabold">AQI {air.aqi}</p>
        <p className="mt-1 text-sm text-white/80">{level.label}</p>
        <p className="mt-4 rounded-xl bg-black/20 p-3 text-sm">{level.recommendation}</p>
      </motion.div>

      <section className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {componentsMap.map((item) => (
          <div key={item.key} className="glass-panel rounded-2xl p-4 text-white">
            <p className="text-sm text-white/70">{item.label}</p>
            <p className="mt-1 text-2xl font-semibold">
              {Number(air.components[item.key] ?? 0).toFixed(1)} μg/m³
            </p>
          </div>
        ))}
      </section>
    </div>
  );
};

export default Quality;
