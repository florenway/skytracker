import React, { useEffect, useState } from 'react';
import LoadingSpinner from '../../components/LoadingSpinner/LoadingSpinner';
import ErrorMessage from '../../components/ErrorMessage/ErrorMessage';
import { getCurrentWeather } from '../../services/weatherService';
import { DEFAULT_CITY } from '../../utils/constants';

function buildHealthCards(weather) {
  const cards = [];
  const isRain = weather.weather.id >= 500 && weather.weather.id < 700;
  const isSunny = weather.weather.id === 800;
  const isHot = weather.temperature >= 29;
  const isColdWindy = weather.temperature <= 6 && weather.windSpeed >= 6;

  cards.push({
    title: 'Зонт',
    value: isRain ? 'Нужен' : 'Не обязателен',
    tip: isRain ? 'Ожидается дождь, захватите зонт или дождевик.' : 'Сильных осадков не ожидается.',
  });

  cards.push({
    title: 'Риск солнечного удара',
    value: isSunny && isHot ? 'Высокий' : 'Низкий',
    tip:
      isSunny && isHot
        ? 'Избегайте длительного солнца и пейте больше воды.'
        : 'Критических рисков перегрева нет.',
  });

  cards.push({
    title: 'Риск простуды',
    value: isColdWindy ? 'Повышенный' : 'Умеренный',
    tip: isColdWindy
      ? 'Лучше надеть шапку/шарф: холодно и ветрено.'
      : 'Обычная защита по сезону будет достаточной.',
  });

  const clothing =
    weather.temperature >= 24
      ? 'Лёгкая одежда, головной убор, вода.'
      : weather.temperature >= 12
        ? 'Лонгслив/ветровка и удобная обувь.'
        : 'Тёплая куртка, многослойная одежда.';

  cards.push({
    title: 'Одежда',
    value: 'Рекомендация',
    tip: clothing,
  });

  const comfort = !isRain && weather.temperature >= 14 && weather.temperature <= 26 && weather.windSpeed < 7;
  cards.push({
    title: 'Комфорт для прогулки',
    value: comfort ? 'Комфортно' : 'Условно',
    tip: comfort
      ? 'Хорошая погода для долгой прогулки.'
      : 'Лучше сократить прогулку или выбрать подходящую экипировку.',
  });

  return cards;
}

const Health = () => {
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
        setError(err.message || 'Не удалось сформировать рекомендации');
      } finally {
        if (active) setLoading(false);
      }
    };

    load();
    return () => {
      active = false;
    };
  }, []);

  if (loading) return <LoadingSpinner message="Готовим рекомендации для здоровья..." />;
  if (error) return <ErrorMessage message={error} />;
  if (!weather) return null;

  const cards = buildHealthCards(weather);

  return (
    <div className="container mx-auto px-4 pb-8 text-white">
      <h2 className="mb-4 text-2xl font-bold">Погода и здоровье: {weather.city}</h2>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {cards.map((card) => (
          <div key={card.title} className="glass-panel rounded-2xl p-4">
            <p className="text-xs text-white/70">{card.title}</p>
            <p className="mt-1 text-xl font-semibold">{card.value}</p>
            <p className="mt-2 text-sm text-white/80">{card.tip}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Health;
