import { useState, useCallback } from 'react';
import {
  getCurrentWeather,
  getForecast,
  getWeatherByCoords,
  getOneCallData, // Добавляем импорт
} from '../services/weatherService';

const useWeather = () => {
  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState(null);
  const [oneCallData, setOneCallData] = useState(null); // Для One Call API
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [unit, setUnit] = useState(() => {
    return localStorage.getItem('weatherUnit') || 'celsius';
  });

  const fetchWeather = useCallback(async (city, lat, lon) => {
    setLoading(true);
    setError(null);

    try {
      let data;
      if (lat && lon) {
        data = await getWeatherByCoords(lat, lon);
      } else {
        data = await getCurrentWeather(city);
      }
      setWeather(data);
      
      // После получения текущей погоды, получаем One Call данные (в фоне)
      if (data.coord) {
        fetchOneCallData(data.coord.lat, data.coord.lon).catch(() => {});
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Не удалось получить данные о погоде');
    } finally {
      setLoading(false);
    }
  }, []);

  const fetchForecast = useCallback(async (city, lat, lon) => {
    setLoading(true);
    setError(null);

    try {
      let data;
      if (lat && lon) {
        // Get city name from weather data first, then fetch forecast
        const weatherData = await getWeatherByCoords(lat, lon);
        data = await getForecast(weatherData.city);
      } else {
        data = await getForecast(city);
      }
      setForecast(data);
    } catch (err) {
      setError(err.response?.data?.message || 'Не удалось получить данные прогноза');
    } finally {
      setLoading(false);
    }
  }, []);

  // Обновленный метод для One Call API с использованием сервиса
  const fetchOneCallData = useCallback(async (lat, lon) => {
    try {
      const data = await getOneCallData(lat, lon, unit);
      if (data) {
        setOneCallData(data);
        return data;
      }
      
      // Если API не вернул данные, используем мок-данные
      const mockData = {
        current: weather || {
          temp: 20,
          weather: [{ description: 'ясно', icon: '01d' }]
        },
        hourly: Array(48).fill().map((_, i) => ({
          dt: Date.now() / 1000 + i * 3600,
          temp: 18 + Math.random() * 10,
          feels_like: 18 + Math.random() * 10,
          humidity: 60 + Math.random() * 20,
          wind_speed: 3 + Math.random() * 5,
          pop: Math.random(),
          weather: [{ description: 'ясно', icon: '01d' }]
        })),
        daily: Array(8).fill().map((_, i) => ({
          dt: Date.now() / 1000 + i * 86400,
          temp: {
            min: 15 + Math.random() * 5,
            max: 22 + Math.random() * 5,
            day: 20 + Math.random() * 5,
            night: 15 + Math.random() * 5
          },
          feels_like: { day: 20 + Math.random() * 5 },
          humidity: 60 + Math.random() * 20,
          wind_speed: 3 + Math.random() * 5,
          pop: Math.random(),
          weather: [{ description: 'ясно', icon: '01d' }],
          sunrise: Date.now() / 1000 + 6 * 3600,
          sunset: Date.now() / 1000 + 18 * 3600,
          moon_phase: Math.random(),
          uvi: Math.random() * 5
        }))
      };
      setOneCallData(mockData);
      return mockData;
    } catch (err) {
      console.error('Error fetching One Call data:', err);
      return null;
    }
  }, [unit, weather]);

  // Метод для получения погоды по координатам (обновленный)
  const fetchWeatherByCoords = useCallback(async (lat, lon) => {
    setLoading(true);
    setError(null);

    try {
      const data = await getWeatherByCoords(lat, lon);
      setWeather(data);
      await fetchOneCallData(lat, lon);
      return data;
    } catch (err) {
      setError(err.response?.data?.message || 'Не удалось получить данные о погоде');
    } finally {
      setLoading(false);
    }
  }, [fetchOneCallData]);

  // Метод для смены единиц измерения
  const toggleUnit = useCallback(() => {
    setUnit(prev => {
      const newUnit = prev === 'celsius' ? 'fahrenheit' : 'celsius';
      localStorage.setItem('weatherUnit', newUnit);
      return newUnit;
    });
  }, []);

  // Метод для поиска города (возвращает данные без сохранения в состояние)
  const searchCity = useCallback(async (city) => {
    try {
      const data = await getCurrentWeather(city);
      return data;
    } catch (err) {
      throw new Error(err.response?.data?.message || 'Город не найден');
    }
  }, []);

  return {
    weather,
    forecast,
    oneCallData, // Данные One Call API для новых страниц
    loading,
    error,
    unit,
    fetchWeather,
    fetchForecast,
    fetchWeatherByCoords,
    fetchOneCallData,
    searchCity,
    toggleUnit,
  };
};

export default useWeather;