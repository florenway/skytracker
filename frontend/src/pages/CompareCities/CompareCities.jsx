import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import useWeather from '../../hooks/useWeather';
import SearchBar from '../../components/SearchBar/SearchBar';
import LoadingSpinner from '../../components/LoadingSpinner/LoadingSpinner';
import ErrorMessage from '../../components/ErrorMessage/ErrorMessage';
import { useThemeContext } from '../../context/ThemeContext';
import toast from 'react-hot-toast';

const CompareCities = () => {
  const { weatherData, loading, error, unit, getWeatherByCity } = useWeather();
  const { theme } = useThemeContext();
  const [cities, setCities] = useState([]);
  const [comparisonData, setComparisonData] = useState([]);
  const [comparing, setComparing] = useState(false);

  const addCity = async (cityName) => {
    if (cities.length >= 3) {
      toast.error('Можно сравнить не более 3 городов');
      return;
    }

    if (cities.includes(cityName)) {
      toast.error('Этот город уже добавлен');
      return;
    }

    setCities([...cities, cityName]);
    await fetchCityData(cityName);
  };

  const fetchCityData = async (cityName) => {
    try {
      const data = await getWeatherByCity(cityName, true);
      setComparisonData(prev => [...prev, data]);
    } catch (error) {
      toast.error(`Ошибка загрузки данных для ${cityName}`);
    }
  };

  const removeCity = (index) => {
    setCities(cities.filter((_, i) => i !== index));
    setComparisonData(comparisonData.filter((_, i) => i !== index));
  };

  const clearAll = () => {
    setCities([]);
    setComparisonData([]);
  };

  const tempUnit = unit === 'celsius' ? '°C' : '°F';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="space-y-6"
    >
      <h1 className="text-3xl font-bold text-gray-800 dark:text-white">
        Сравнение городов
      </h1>

      {/* Поиск и добавление городов */}
      <div className="bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm rounded-2xl shadow-xl p-6 border border-gray-200 dark:border-gray-700">
        <div className="flex flex-col md:flex-row gap-4 items-start md:items-center">
          <div className="flex-1 w-full">
            <SearchBar onSearch={addCity} placeholder="Введите город для сравнения..." />
          </div>
          {cities.length > 0 && (
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={clearAll}
              className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors"
            >
              Очистить все
            </motion.button>
          )}
        </div>

        {/* Выбранные города */}
        {cities.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-2">
            {cities.map((city, index) => (
              <motion.span
                key={index}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                exit={{ scale: 0 }}
                className="inline-flex items-center px-3 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-300 rounded-full"
              >
                {city}
                <button
                  onClick={() => removeCity(index)}
                  className="ml-2 text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-200"
                >
                  ×
                </button>
              </motion.span>
            ))}
          </div>
        )}
      </div>

      {/* Сравнение */}
      {comparisonData.length > 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {comparisonData.map((data, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.02 }}
              className="bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm rounded-2xl shadow-xl p-6 border border-gray-200 dark:border-gray-700"
            >
              <div className="flex justify-between items-start mb-4">
                <h2 className="text-2xl font-bold text-gray-800 dark:text-white">
                  {data.name}
                </h2>
                <span className="text-4xl">
                  <img 
                    src={`https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`}
                    alt={data.weather[0].description}
                    className="w-12 h-12"
                  />
                </span>
              </div>

              <div className="text-center mb-6">
                <span className="text-5xl font-bold text-gray-800 dark:text-white">
                  {Math.round(data.main.temp)}{tempUnit}
                </span>
                <p className="text-gray-600 dark:text-gray-400 mt-1">
                  {data.weather[0].description}
                </p>
              </div>

              <div className="space-y-3">
                <div className="flex justify-between p-2 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
                  <span className="text-gray-600 dark:text-gray-400">Ощущается</span>
                  <span className="font-semibold text-gray-800 dark:text-white">
                    {Math.round(data.main.feels_like)}{tempUnit}
                  </span>
                </div>
                
                <div className="flex justify-between p-2 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
                  <span className="text-gray-600 dark:text-gray-400">Влажность</span>
                  <span className="font-semibold text-gray-800 dark:text-white">
                    {data.main.humidity}%
                  </span>
                </div>
                
                <div className="flex justify-between p-2 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
                  <span className="text-gray-600 dark:text-gray-400">Ветер</span>
                  <span className="font-semibold text-gray-800 dark:text-white">
                    {data.wind.speed} м/с
                  </span>
                </div>
                
                <div className="flex justify-between p-2 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
                  <span className="text-gray-600 dark:text-gray-400">Давление</span>
                  <span className="font-semibold text-gray-800 dark:text-white">
                    {data.main.pressure} гПа
                  </span>
                </div>
              </div>

              {/* Индикатор "лидера" по температуре */}
              {comparisonData.length > 1 && (
                <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
                  <div className="text-sm text-gray-600 dark:text-gray-400">
                    {Math.round(data.main.temp) === Math.max(...comparisonData.map(d => d.main.temp)) && (
                      <span className="text-red-500">🔥 Самый теплый</span>
                    )}
                    {Math.round(data.main.temp) === Math.min(...comparisonData.map(d => d.main.temp)) && (
                      <span className="text-blue-500">❄️ Самый холодный</span>
                    )}
                  </div>
                </div>
              )}
            </motion.div>
          ))}
        </motion.div>
      )}

      {cities.length === 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center py-12 bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm rounded-2xl shadow-xl border border-gray-200 dark:border-gray-700"
        >
          <span className="text-6xl block mb-4">🌍</span>
          <h3 className="text-xl font-semibold text-gray-800 dark:text-white mb-2">
            Добавьте города для сравнения
          </h3>
          <p className="text-gray-600 dark:text-gray-400">
            Вы можете сравнить до 3 городов одновременно
          </p>
        </motion.div>
      )}
    </motion.div>
  );
};

export default CompareCities;