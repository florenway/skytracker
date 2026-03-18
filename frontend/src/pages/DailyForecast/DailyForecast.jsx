import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import useWeather from '../../hooks/useWeather';
import LoadingSpinner from '../../components/LoadingSpinner/LoadingSpinner';
import ErrorMessage from '../../components/ErrorMessage/ErrorMessage';

const DailyForecast = () => {
  const { weather, forecast, loading, error, unit, fetchWeather } = useWeather();
  const [dailyData, setDailyData] = useState([]);

  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          fetchWeather(null, position.coords.latitude, position.coords.longitude);
        },
        () => {
          fetchWeather('Moscow');
        }
      );
    } else {
      fetchWeather('Moscow');
    }
  }, []);

  useEffect(() => {
    if (forecast?.list) {
      // Группируем 3-часовые данные по дням
      const dailyMap = new Map();
      
      forecast.list.forEach((item) => {
        const date = new Date(item.dt * 1000);
        const dayKey = date.toLocaleDateString('ru-RU');
        const dayName = date.toLocaleDateString('ru-RU', { weekday: 'long' });
        
        if (!dailyMap.has(dayKey)) {
          dailyMap.set(dayKey, {
            dt: item.dt,
            dayName,
            date: dayKey,
            temps: [],
            weather: item.weather[0],
            humidity: [],
            wind_speed: [],
            pop: [],
          });
        }
        
        const day = dailyMap.get(dayKey);
        day.temps.push(item.main.temp);
        day.humidity.push(item.main.humidity);
        day.wind_speed.push(item.wind.speed);
        if (item.pop) day.pop.push(item.pop);
      });

      // Преобразуем Map в массив и вычисляем средние/мин/макс
      const daily = Array.from(dailyMap.values()).map((day) => ({
        ...day,
        temp: {
          min: Math.round(Math.min(...day.temps)),
          max: Math.round(Math.max(...day.temps)),
          avg: Math.round(day.temps.reduce((a, b) => a + b, 0) / day.temps.length),
        },
        humidity: Math.round(day.humidity.reduce((a, b) => a + b, 0) / day.humidity.length),
        wind_speed: Math.round(day.wind_speed.reduce((a, b) => a + b, 0) / day.wind_speed.length * 10) / 10,
        pop: day.pop.length > 0 ? Math.round(day.pop.reduce((a, b) => a + b, 0) / day.pop.length * 100) : 0,
      }));

      setDailyData(daily.slice(0, 5)); // Показываем 5 дней
    }
  }, [forecast]);

  if (loading) return <LoadingSpinner />;
  if (error) return <ErrorMessage message={error} />;
  if (!forecast) return <LoadingSpinner />;

  const tempUnit = unit === 'celsius' ? '°C' : '°F';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="space-y-6"
    >
      <h1 className="text-3xl font-bold text-gray-800 dark:text-white">
        5-дневный прогноз
      </h1>

      <div className="bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm rounded-2xl shadow-xl overflow-hidden">
        <div className="divide-y divide-gray-200 dark:divide-gray-700">
          {dailyData.map((day, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className="p-4 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
            >
              <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
                {/* День недели и дата */}
                <div className="md:col-span-2">
                  <div className="font-semibold text-gray-800 dark:text-white">
                    {day.dayName}
                  </div>
                  <div className="text-sm text-gray-500 dark:text-gray-400">
                    {new Date(day.dt * 1000).toLocaleDateString('ru-RU', { 
                      day: 'numeric', 
                      month: 'long' 
                    })}
                  </div>
                </div>

                {/* Иконка и описание погоды */}
                <div className="md:col-span-2 flex items-center space-x-3">
                  <img
                    src={`https://openweathermap.org/img/wn/${day.weather.icon}.png`}
                    alt={day.weather.description}
                    className="w-12 h-12"
                  />
                  <div className="text-sm text-gray-600 dark:text-gray-400 capitalize">
                    {day.weather.description}
                  </div>
                </div>

                {/* Температура */}
                <div className="md:col-span-2">
                  <div className="flex items-center space-x-4">
                    <div>
                      <span className="text-sm text-gray-500 dark:text-gray-400">Мин</span>
                      <div className="text-lg font-semibold text-blue-500">
                        {day.temp.min}{tempUnit}
                      </div>
                    </div>
                    <div>
                      <span className="text-sm text-gray-500 dark:text-gray-400">Макс</span>
                      <div className="text-lg font-semibold text-red-500">
                        {day.temp.max}{tempUnit}
                      </div>
                    </div>
                    <div>
                      <span className="text-sm text-gray-500 dark:text-gray-400">Средняя</span>
                      <div className="text-lg font-semibold text-green-500">
                        {day.temp.avg}{tempUnit}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Детали */}
                <div className="md:col-span-3 grid grid-cols-3 gap-2 text-sm">
                  <div>
                    <div className="text-gray-500 dark:text-gray-400">💧 Влажность</div>
                    <div className="font-medium text-gray-800 dark:text-white">
                      {day.humidity}%
                    </div>
                  </div>
                  <div>
                    <div className="text-gray-500 dark:text-gray-400">💨 Ветер</div>
                    <div className="font-medium text-gray-800 dark:text-white">
                      {day.wind_speed} м/с
                    </div>
                  </div>
                  <div>
                    <div className="text-gray-500 dark:text-gray-400">🌧️ Осадки</div>
                    <div className="font-medium text-gray-800 dark:text-white">
                      {day.pop}%
                    </div>
                  </div>
                </div>

                {/* Визуализация температуры (прогресс-бар) */}
                <div className="md:col-span-3">
                  <div className="relative h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                    <div 
                      className="absolute h-full bg-gradient-to-r from-blue-500 to-red-500 rounded-full"
                      style={{ 
                        width: `${((day.temp.max - day.temp.min) / 20) * 100}%`,
                        left: `${((day.temp.min - 0) / 30) * 100}%`
                      }}
                    />
                  </div>
                  <div className="flex justify-between mt-1 text-xs text-gray-500 dark:text-gray-400">
                    <span>{day.temp.min}{tempUnit}</span>
                    <span>{day.temp.max}{tempUnit}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Информация о бесплатном API */}
      <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4 text-sm text-blue-800 dark:text-blue-300">
        <p>📡 5-дневный прогноз с шагом 3 часа.</p>
      </div>
    </motion.div>
  );
};

export default DailyForecast;