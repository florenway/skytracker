import React, { useEffect, useMemo, useState } from 'react';
import LoadingSpinner from '../../components/LoadingSpinner/LoadingSpinner';
import ErrorMessage from '../../components/ErrorMessage/ErrorMessage';
import { getForecast } from '../../services/weatherService';
import { DEFAULT_CITY } from '../../utils/constants';

const Details = () => {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [forecast, setForecast] = useState(null);

  useEffect(() => {
    const city = localStorage.getItem('lastCity') || DEFAULT_CITY;
    let active = true;

    const load = async () => {
      try {
        const data = await getForecast(city);
        if (!active) return;
        setForecast(data);
      } catch (err) {
        if (!active) return;
        setError(err.message || 'Не удалось загрузить почасовой прогноз');
      } finally {
        if (active) setLoading(false);
      }
    };

    load();
    return () => {
      active = false;
    };
  }, []);

  const next24 = useMemo(() => {
    if (!forecast?.hourly) return [];
    const now = Math.floor(Date.now() / 1000);
    return forecast.hourly.filter((item) => item.date >= now).slice(0, 8);
  }, [forecast]);

  if (loading) return <LoadingSpinner message="Готовим детальный прогноз..." />;
  if (error) return <ErrorMessage message={error} />;

  return (
    <div className="container mx-auto px-4 pb-8">
      <h2 className="mb-4 text-2xl font-bold text-white">
        Прогноз на 24 часа: {forecast?.city}
      </h2>

      <div className="flex gap-3 overflow-x-auto pb-2">
        {next24.map((item) => (
          <div
            key={item.date}
            className="glass-panel min-w-[180px] rounded-2xl p-4 text-white"
          >
            <p className="text-sm text-white/70">
              {new Date(item.date * 1000).toLocaleTimeString('ru-RU', {
                hour: '2-digit',
                minute: '2-digit',
              })}
            </p>
            <p className="mt-2 text-2xl font-semibold">{item.temp}°C</p>
            <p className="text-xs text-white/70">{item.weather.description}</p>
            <p className="mt-3 text-sm">Ветер: {item.windSpeed} m/s</p>
            <p className="text-sm">Осадки: {Math.round(item.pop * 100)}%</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Details;
