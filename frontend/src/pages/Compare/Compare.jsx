import React, { useEffect, useState } from 'react';
import ErrorMessage from '../../components/ErrorMessage/ErrorMessage';
import LoadingSpinner from '../../components/LoadingSpinner/LoadingSpinner';
import { getCurrentWeather, searchCities } from '../../services/weatherService';

const STORAGE_KEY = 'compareCities';

function CityPicker({ label, value, onChange }) {
  const [query, setQuery] = useState(value || '');
  const [suggestions, setSuggestions] = useState([]);
  const [isFocused, setIsFocused] = useState(false);

  useEffect(() => {
    let active = true;
    const timer = setTimeout(async () => {
      if (query.trim().length < 2) {
        setSuggestions([]);
        return;
      }
      try {
        const result = await searchCities(query.trim());
        if (active) setSuggestions(result);
      } catch {
        if (active) setSuggestions([]);
      }
    }, 250);

    return () => {
      active = false;
      clearTimeout(timer);
    };
  }, [query]);

  return (
    <div className="relative">
      <label className="mb-1 block text-xs text-white/70">{label}</label>
      <input
        className="w-full rounded-xl border border-white/20 bg-white/10 px-3 py-2 text-white outline-none focus:ring-2 focus:ring-white/30"
        value={query}
        onFocus={() => setIsFocused(true)}
        onBlur={() => {
          setTimeout(() => {
            setIsFocused(false);
          }, 150);
        }}
        onChange={(e) => {
          setQuery(e.target.value);
          onChange('');
        }}
        placeholder="Введите город"
      />
      {isFocused && suggestions.length > 0 && (
        <div className="absolute z-20 mt-1 w-full rounded-xl border border-white/20 bg-slate-900/95">
          {suggestions.map((city) => {
            const name = city.state
              ? `${city.name}, ${city.state}, ${city.country}`
              : `${city.name}, ${city.country}`;
            return (
              <button
                key={`${city.name}-${city.lat}-${city.lon}`}
                type="button"
                className="block w-full px-3 py-2 text-left text-xs text-white hover:bg-white/10"
                onClick={() => {
                  setQuery(name);
                  onChange(name);
                  setSuggestions([]);
                }}
              >
                {name}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

const Compare = () => {
  const [cities, setCities] = useState(['Москва', 'Санкт-Петербург']);
  const [weather, setWeather] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed) && parsed.length === 2) {
          setCities(parsed);
        }
      } catch {
        // ignore bad localStorage payload
      }
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cities));
  }, [cities]);

  const loadComparison = async () => {
    if (!cities[0] || !cities[1]) {
      setError('Выберите два города для сравнения');
      return;
    }

    setLoading(true);
    setError(null);
    try {
      const [w1, w2] = await Promise.all([
        getCurrentWeather(cities[0]),
        getCurrentWeather(cities[1]),
      ]);
      setWeather([w1, w2]);
    } catch (err) {
      setError(err.message || 'Не удалось сравнить города');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadComparison();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="container mx-auto px-4 pb-8 text-white">
      <h2 className="mb-4 text-2xl font-bold">Сравнение городов</h2>

      <div className="glass-panel grid gap-3 rounded-2xl p-4 md:grid-cols-2">
        <CityPicker
          label="Город 1"
          value={cities[0]}
          onChange={(value) => setCities([value, cities[1]])}
        />
        <CityPicker
          label="Город 2"
          value={cities[1]}
          onChange={(value) => setCities([cities[0], value])}
        />
        <button
          type="button"
          onClick={loadComparison}
          className="rounded-xl border border-white/20 bg-white/10 px-4 py-2 text-sm hover:bg-white/20 md:col-span-2"
        >
          Сравнить
        </button>
      </div>

      {loading && <LoadingSpinner message="Сравниваем города..." />}
      {error && <ErrorMessage message={error} />}

      {weather.length === 2 && !loading && (
        <div className="glass-panel mt-4 overflow-x-auto rounded-2xl p-4">
          <table className="w-full min-w-[460px] text-sm">
            <thead>
              <tr className="text-left text-white/70">
                <th className="py-2">Показатель</th>
                <th>{weather[0].city}</th>
                <th>{weather[1].city}</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="py-2">Температура</td>
                <td>{weather[0].temperature}°C</td>
                <td>{weather[1].temperature}°C</td>
              </tr>
              <tr>
                <td className="py-2">Влажность</td>
                <td>{weather[0].humidity}%</td>
                <td>{weather[1].humidity}%</td>
              </tr>
              <tr>
                <td className="py-2">Ветер</td>
                <td>{weather[0].windSpeed} m/s</td>
                <td>{weather[1].windSpeed} m/s</td>
              </tr>
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default Compare;
