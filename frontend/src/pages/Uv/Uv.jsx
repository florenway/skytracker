import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import LoadingSpinner from '../../components/LoadingSpinner/LoadingSpinner';
import ErrorMessage from '../../components/ErrorMessage/ErrorMessage';
import { getCurrentWeather } from '../../services/weatherService';
import { DEFAULT_CITY } from '../../utils/constants';

function estimateUv(weather) {
  const now = new Date();
  const month = now.getMonth() + 1;
  const hour = now.getHours();
  const isDaytime = hour >= 7 && hour <= 18;
  if (!isDaytime) return 0;

  let score = 2;
  if (month >= 5 && month <= 8) score += 3;
  else if (month === 4 || month === 9) score += 2;
  else score += 1;

  const clouds = weather.clouds ?? 50;
  if (clouds <= 20) score += 3;
  else if (clouds <= 50) score += 2;
  else if (clouds <= 80) score += 1;

  if (weather.temperature >= 30) score += 2;
  else if (weather.temperature >= 24) score += 1;

  return Math.min(11, score);
}

function getUvMeta(uv) {
  if (uv <= 2) {
    return {
      title: 'Низкий',
      color: 'border-green-300/60 bg-green-500/30',
      tips: 'Защита минимальная, но солнцезащитные очки в ясный день полезны.',
    };
  }
  if (uv <= 5) {
    return {
      title: 'Умеренный',
      color: 'border-yellow-300/60 bg-yellow-500/30',
      tips: 'Нанесите SPF 30+, особенно если планируете долго быть на улице.',
    };
  }
  if (uv <= 7) {
    return {
      title: 'Высокий',
      color: 'border-orange-300/60 bg-orange-500/30',
      tips: 'Носите головной убор, избегайте солнца в часы пик 11:00-16:00.',
    };
  }
  return {
    title: 'Очень высокий',
    color: 'border-red-400/70 bg-red-600/30',
    tips: 'Ограничьте пребывание под солнцем и обновляйте SPF каждые 2 часа.',
  };
}

const Uv = () => {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [weather, setWeather] = useState(null);

  useEffect(() => {
    const city = localStorage.getItem('lastCity') || DEFAULT_CITY;
    let active = true;

    const load = async () => {
      try {
        const data = await getCurrentWeather(city);
        if (!active) return;
        setWeather(data);
      } catch (err) {
        if (!active) return;
        setError(err.message || 'Не удалось оценить УФ-индекс');
      } finally {
        if (active) setLoading(false);
      }
    };

    load();
    return () => {
      active = false;
    };
  }, []);

  if (loading) return <LoadingSpinner message="Оцениваем УФ-индекс..." />;
  if (error) return <ErrorMessage message={error} />;
  if (!weather) return null;

  const uv = estimateUv(weather);
  const meta = getUvMeta(uv);

  return (
    <div className="container mx-auto px-4 pb-8">
      <motion.div
        className={`glass-panel rounded-3xl border p-6 text-white ${meta.color}`}
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h2 className="text-2xl font-bold">УФ-индекс (оценка): {weather.city}</h2>
        <p className="mt-2 text-5xl font-extrabold">{uv}</p>
        <p className="mt-1 text-sm text-white/80">{meta.title}</p>
        <p className="mt-4 rounded-xl bg-black/20 p-3 text-sm">{meta.tips}</p>
      </motion.div>

      <p className="mt-4 text-xs text-white/70">
        Расчёт примерный и основан на времени суток, сезоне, облачности и температуре.
      </p>
    </div>
  );
};

export default Uv;
