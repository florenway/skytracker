import { useState, useCallback } from 'react';
import {
  getCurrentWeather,
  getForecast,
  getWeatherByCoords,
} from '../services/weatherService';

const useWeather = () => {
  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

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

  return {
    weather,
    forecast,
    loading,
    error,
    fetchWeather,
    fetchForecast,
  };
};

export default useWeather;

