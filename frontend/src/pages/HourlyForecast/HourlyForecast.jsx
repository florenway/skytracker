import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import useWeather from '../../hooks/useWeather';
import LoadingSpinner from '../../components/LoadingSpinner/LoadingSpinner';
import ErrorMessage from '../../components/ErrorMessage/ErrorMessage';

const HourlyForecast = () => {
  const { weather, forecast, loading, error, unit, fetchWeather } = useWeather();
  const [hourlyData, setHourlyData] = useState([]);
  const [selectedDay, setSelectedDay] = useState(0);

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
      // forecast.list содержит данные с шагом 3 часа на 5 дней (40 точек)
      const next24Hours = forecast.list.slice(0, 8); // 8 * 3 = 24 часа
      
      const formatted = next24Hours.map((item) => {
        const date = new Date(item.dt * 1000);
        const hours = date.getHours();
        const day = date.toLocaleDateString('ru-RU', { weekday: 'short' });
        
        return {
          time: hours === 0 ? '00:00' : `${hours}:00`,
          fullTime: date.toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' }),
          temp: Math.round(item.main.temp),
          feels_like: Math.round(item.main.feels_like),
          humidity: item.main.humidity,
          wind_speed: item.wind.speed,
          pop: item.pop ? Math.round(item.pop * 100) : 0,
          weather: item.weather[0],
          dt: item.dt,
        };
      });
      
      setHourlyData(formatted);
    }
  }, [forecast]);

  // Группировка данных по дням для переключения
  const getDaysData = () => {
    if (!forecast?.list) return [];
    
    const days = [];
    let currentDay = '';
    let dayData = [];
    
    forecast.list.forEach((item) => {
      const date = new Date(item.dt * 1000);
      const dayKey = date.toLocaleDateString('ru-RU');
      
      if (currentDay !== dayKey) {
        if (dayData.length > 0) {
          days.push(dayData);
        }
        currentDay = dayKey;
        dayData = [item];
      } else {
        dayData.push(item);
      }
    });
    
    if (dayData.length > 0) {
      days.push(dayData);
    }
    
    return days;
  };

  if (loading) return <LoadingSpinner />;
  if (error) return <ErrorMessage message={error} />;
  if (!forecast) return <LoadingSpinner />;

  const tempUnit = unit === 'celsius' ? '°C' : '°F';
  const daysData = getDaysData();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="space-y-6"
    >
      <h1 className="text-3xl font-bold text-gray-800 dark:text-white">
        Почасовой прогноз (шаг 3 часа)
      </h1>

      {/* График температуры на 24 часа */}
      <div className="bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm rounded-2xl shadow-xl p-6">
        <h2 className="text-xl font-semibold mb-4 text-gray-800 dark:text-white">
          Температура на 24 часа
        </h2>
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={hourlyData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
              <XAxis 
                dataKey="time" 
                stroke="#6B7280"
                tick={{ fill: '#6B7280', fontSize: 12 }}
              />
              <YAxis 
                stroke="#6B7280"
                tick={{ fill: '#6B7280' }}
                unit={tempUnit}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#1F2937',
                  border: 'none',
                  borderRadius: '0.5rem',
                  color: '#F3F4F6',
                }}
                labelFormatter={(label) => `Время: ${label}`}
                formatter={(value, name) => {
                  if (name === 'temp') return [`${value}${tempUnit}`, 'Температура'];
                  if (name === 'feels_like') return [`${value}${tempUnit}`, 'Ощущается'];
                  return [value, name];
                }}
              />
              <Line
                type="monotone"
                dataKey="temp"
                stroke="#3B82F6"
                strokeWidth={2}
                dot={false}
                name="temp"
              />
              <Line
                type="monotone"
                dataKey="feels_like"
                stroke="#10B981"
                strokeWidth={2}
                dot={false}
                name="feels_like"
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Кнопки выбора дня */}
      {daysData.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {daysData.map((_, index) => (
            <button
              key={index}
              onClick={() => setSelectedDay(index)}
              className={`px-4 py-2 rounded-lg transition-colors ${
                selectedDay === index
                  ? 'bg-blue-500 text-white'
                  : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600'
              }`}
            >
              {index === 0 ? 'Сегодня' : `День ${index + 1}`}
            </button>
          ))}
        </div>
      )}

      {/* Почасовые данные */}
      <div className="bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm rounded-2xl shadow-xl p-6">
        <h2 className="text-xl font-semibold mb-4 text-gray-800 dark:text-white">
          Детальный прогноз
        </h2>

        <div className="overflow-x-auto">
          <div className="flex space-x-4 min-w-max pb-4">
            {daysData[selectedDay]?.map((item, index) => {
              const date = new Date(item.dt * 1000);
              const time = date.toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' });
              
              return (
                <div
                  key={index}
                  className="flex flex-col items-center p-4 bg-gray-50 dark:bg-gray-700 rounded-lg min-w-[100px]"
                >
                  <span className="text-sm font-medium text-gray-600 dark:text-gray-300">
                    {time}
                  </span>
                  <img
                    src={`https://openweathermap.org/img/wn/${item.weather[0].icon}.png`}
                    alt={item.weather[0].description}
                    className="w-12 h-12"
                  />
                  <span className="text-xl font-bold text-gray-800 dark:text-white">
                    {Math.round(item.main.temp)}{tempUnit}
                  </span>
                  <span className="text-xs text-gray-500 dark:text-gray-400">
                    Ощущается: {Math.round(item.main.feels_like)}{tempUnit}
                  </span>
                  <div className="mt-2 text-xs space-y-1">
                    <div className="flex items-center space-x-1">
                      <span>💧 {item.main.humidity}%</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <span>💨 {item.wind.speed} м/с</span>
                    </div>
                    {item.pop > 0 && (
                      <div className="flex items-center space-x-1">
                        <span>🌧️ {Math.round(item.pop * 100)}%</span>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Информация о бесплатном API */}
      <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4 text-sm text-blue-800 dark:text-blue-300">
        <p>📡 Данные предоставлены бесплатным OpenWeather API (обновление каждые 3 часа)</p>
      </div>
    </motion.div>
  );
};

export default HourlyForecast;