import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { FiSearch, FiStar } from 'react-icons/fi';
import { searchCities } from '../../services/weatherService';

const FAVORITES_KEY = 'favoriteCities';
const MAX_FAVORITES = 6;

const SearchBar = ({ onSearch, onUseLocation, currentCity }) => {
  const [query, setQuery] = useState('');
  const [suggestions, setSuggestions] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [favorites, setFavorites] = useState(() => {
    try {
      const raw = localStorage.getItem(FAVORITES_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed.slice(0, MAX_FAVORITES) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    let active = true;

    const fetchSuggestions = async () => {
      const trimmed = query.trim();
      if (trimmed.length < 2) {
        setSuggestions([]);
        return;
      }

      setIsLoading(true);
      setError(null);

      try {
        const result = await searchCities(trimmed);
        if (!active) return;
        setSuggestions(result);
      } catch (err) {
        if (!active) return;
        // eslint-disable-next-line no-console
        console.error('Ошибка автодополнения городов:', err);
        setError('Не удалось загрузить подсказки');
        setSuggestions([]);
      } finally {
        if (active) {
          setIsLoading(false);
        }
      }
    };

    const timeoutId = setTimeout(fetchSuggestions, 300);

    return () => {
      active = false;
      clearTimeout(timeoutId);
    };
  }, [query]);

  useEffect(() => {
    localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
  }, [favorites]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (query.trim()) {
      onSearch(query.trim());
      setQuery('');
      setSuggestions([]);
    }
  };

  const handleSelectSuggestion = (city) => {
    const name = city.state
      ? `${city.name}, ${city.state}, ${city.country}`
      : `${city.name}, ${city.country}`;
    setQuery(name);
    onSearch(name);
    setSuggestions([]);
  };

  const handleAddFavorite = () => {
    const target = (query.trim() || currentCity || '').trim();
    if (!target) return;

    setFavorites((prev) => {
      const cleaned = prev.filter((item) => item.toLowerCase() !== target.toLowerCase());
      return [target, ...cleaned].slice(0, MAX_FAVORITES);
    });
  };

  return (
    <div className="mx-auto mb-8 max-w-2xl">
      <motion.form
        onSubmit={handleSubmit}
        className="relative flex flex-col gap-3 md:flex-row"
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.2 }}
      >
        <div className="relative flex-1">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Найдите город..."
            className="w-full rounded-2xl border border-white/20 bg-white/10 px-6 py-4 pl-14 pr-14 text-white backdrop-blur-lg placeholder:text-white/50 focus:outline-none focus:ring-2 focus:ring-white/30 transition-all"
          />
          <FiSearch className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 transform text-xl text-white/50" />
          <button
            type="button"
            onClick={handleAddFavorite}
            className="absolute right-3 top-1/2 -translate-y-1/2 rounded-lg p-2 text-white/70 transition hover:bg-white/10 hover:text-yellow-300"
            aria-label="Добавить в избранное"
            title="Добавить в избранное"
          >
            <FiStar />
          </button>

          {query.trim().length >= 2 && (suggestions.length > 0 || isLoading || error) && (
            <div className="absolute z-20 mt-2 w-full rounded-2xl border border-white/15 bg-slate-900/95 text-sm text-white shadow-2xl backdrop-blur-xl">
              {isLoading && (
                <div className="px-4 py-2 text-xs text-slate-400">
                  Загружаем подсказки...
                </div>
              )}
              {!isLoading && error && (
                <div className="px-4 py-2 text-xs text-red-400">{error}</div>
              )}
              {!isLoading &&
                !error &&
                suggestions.map((city) => (
                  <button
                    key={`${city.name}-${city.lat}-${city.lon}`}
                    type="button"
                    className="flex w-full flex-col px-4 py-2 text-left text-xs hover:bg-white/10"
                    onClick={() => handleSelectSuggestion(city)}
                  >
                    <span className="font-medium">
                      {city.name}
                      {city.state ? `, ${city.state}` : ''}
                    </span>
                    <span className="text-[11px] text-slate-400">
                      {city.country} · {city.lat.toFixed(2)}, {city.lon.toFixed(2)}
                    </span>
                  </button>
                ))}
              {!isLoading && !error && suggestions.length === 0 && (
                <div className="px-4 py-2 text-xs text-slate-500">
                  Подсказок не найдено
                </div>
              )}
            </div>
          )}
        </div>

        {onUseLocation && (
          <button
            type="button"
            onClick={onUseLocation}
            className="h-[52px] rounded-2xl border border-white/20 bg-white/10 px-4 text-sm text-white backdrop-blur-lg transition hover:bg-white/20"
          >
            Моё местоположение
          </button>
        )}
      </motion.form>

      {favorites.length > 0 && (
        <div className="mt-3 flex flex-wrap gap-2">
          {favorites.map((favorite) => (
            <button
              key={favorite}
              type="button"
              onClick={() => onSearch(favorite)}
              className="rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs text-white/85 transition hover:bg-white/20"
              title={favorite}
            >
              {favorite}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default SearchBar;

