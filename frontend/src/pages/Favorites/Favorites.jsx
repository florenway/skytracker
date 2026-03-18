import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import useWeather from '../../hooks/useWeather';
import LoadingSpinner from '../../components/LoadingSpinner/LoadingSpinner';
import ErrorMessage from '../../components/ErrorMessage/ErrorMessage';
import { useThemeContext } from '../../context/ThemeContext';
import toast from 'react-hot-toast';

const Favorites = () => {
  const { weatherData, loading, error, unit, getWeatherByCity } = useWeather();
  const { theme } = useThemeContext();
  const [favorites, setFavorites] = useState([]);
  const [favoritesData, setFavoritesData] = useState([]);
  const [updating, setUpdating] = useState(false);

  // Загрузка избранного из localStorage
  useEffect(() => {
    const saved = localStorage.getItem('favoriteCities');
    if (saved) {
      setFavorites(JSON.parse(saved));
    }
  }, []);

  // Загрузка данных для избранных городов
  useEffect(() => {
    if (favorites.length > 0) {
      loadFavoritesData();
    }
  }, [favorites]);

  const loadFavoritesData = async () => {
    setUpdating(true);
    const data = [];
    for (const city of favorites) {
      try {
        const result = await getWeatherByCity(city, true);
        data.push(result);
      } catch (error) {
        console.error(`Error loading ${city}:`, error);
        toast.error(`Ошибка загрузки ${city}`);
      }
    }
    setFavoritesData(data);
    setUpdating(false);
  };

  const addToFavorites = (city) => {
    if (!city) return;
    
    if (favorites.includes(city)) {
      toast.error('Город уже в избранном');
      return;
    }

    const newFavorites = [...favorites, city];
    setFavorites(newFavorites);
    localStorage.setItem('favoriteCities', JSON.stringify(newFavorites));
    toast.success(`${city} добавлен в избранное`);
  };

  const removeFromFavorites = (city) => {
    const newFavorites = favorites.filter(c => c !== city);
    setFavorites(newFavorites);
    setFavoritesData(favoritesData.filter(d => d.name !== city));
    localStorage.setItem('favoriteCities', JSON.stringify(newFavorites));
    toast.success(`${city} удален из избранного`);
  };

  const updateAll = () => {
    loadFavoritesData();
    toast.success('Данные обновлены');
  };

  const tempUnit = unit === 'celsius' ? '°C' : '°F';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="space-y-6"
    >
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-gray-800 dark:text-white">
          Избранные города
        </h1>
        
        {favorites.length > 0 && (
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={updateAll}
            disabled={updating}
            className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors disabled:opacity-50"
          >
            {updating ? 'Обновление...' : '🔄 Обновить все'}
          </motion.button>
        )}
      </div>

      {updating && <LoadingSpinner />}
      {error && <ErrorMessage message={error} />}

      {favorites.length === 0 ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center py-16 bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm rounded-2xl shadow-xl border border-gray-200 dark:border-gray-700"
        >
          <span className="text-7xl block mb-4">⭐</span>
          <h3 className="text-2xl font-semibold text-gray-800 dark:text-white mb-2">
            Список избранного пуст
          </h3>
          <p className="text-gray-600 dark:text-gray-400 mb-6">
            Добавляйте города в избранное, чтобы быстро следить за погодой
          </p>
          <Link
            to="/"
            className="inline-block px-6 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
          >
            Найти города
          </Link>
        </motion.div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence>
            {favoritesData.map((data, index) => (
              <motion.div
                key={data.id || index}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                whileHover={{ scale: 1.02 }}
                className="bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm rounded-2xl shadow-xl p-6 border border-gray-200 dark:border-gray-700"
              >
                <div className="flex justify-between items-start mb-4">
                  <Link 
                    to={`/?city=${data.name}`}
                    className="text-2xl font-bold text-gray-800 dark:text-white hover:text-blue-500 dark:hover:text-blue-400 transition-colors"
                  >
                    {data.name}
                  </Link>
                  <button
                    onClick={() => removeFromFavorites(data.name)}
                    className="text-gray-400 hover:text-red-500 transition-colors"
                  >
                    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                    </svg>
                  </button>
                </div>

                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center">
                    <img 
                      src={`https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`}
                      alt={data.weather[0].description}
                      className="w-16 h-16"
                    />
                    <div className="ml-2">
                      <span className="text-3xl font-bold text-gray-800 dark:text-white">
                        {Math.round(data.main.temp)}{tempUnit}
                      </span>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        {data.weather[0].description}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3 text-sm">
                  <div className="p-2 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
                    <span className="text-gray-600 dark:text-gray-400">💧 Влажность</span>
                    <div className="font-semibold text-gray-800 dark:text-white">
                      {data.main.humidity}%
                    </div>
                  </div>
                  <div className="p-2 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
                    <span className="text-gray-600 dark:text-gray-400">💨 Ветер</span>
                    <div className="font-semibold text-gray-800 dark:text-white">
                      {data.wind.speed} м/с
                    </div>
                  </div>
                </div>

                <Link
                  to={`/?city=${data.name}`}
                  className="mt-4 block text-center py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
                >
                  Подробнее
                </Link>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      )}
    </motion.div>
  );
};

export default Favorites;