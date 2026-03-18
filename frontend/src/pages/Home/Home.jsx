import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { toast } from 'react-hot-toast';
import SearchBar from '../../components/SearchBar/SearchBar';
import CurrentWeather from '../../components/CurrentWeather/CurrentWeather';
import Forecast from '../../components/Forecast/Forecast';
import WeatherDetails from '../../components/WeatherDetails/WeatherDetails';
import LoadingSpinner from '../../components/LoadingSpinner/LoadingSpinner';
import ErrorMessage from '../../components/ErrorMessage/ErrorMessage';
import ThemeToggle from '../../components/ThemeToggle/ThemeToggle';
import useWeather from '../../hooks/useWeather';
import useGeolocation from '../../hooks/useGeolocation';
import { DEFAULT_CITY } from '../../utils/constants';
import { getLocationByIp } from '../../services/weatherService';

const Home = () => {
  const [city, setCity] = useState(() => {
    return localStorage.getItem('lastCity') || DEFAULT_CITY;
  });
  const [unit, setUnit] = useState('celsius');
  const { weather, forecast, loading, error, fetchWeather, fetchForecast } =
    useWeather();
  const {
    latitude,
    longitude,
    error: geoError,
    loading: geoLoading,
    requestLocation,
  } = useGeolocation();

  useEffect(() => {
    if (latitude && longitude) {
      fetchWeather(null, latitude, longitude);
      fetchForecast(null, latitude, longitude);
    } else if (city) {
      fetchWeather(city);
      fetchForecast(city);
    }
  }, [city, latitude, longitude, fetchWeather, fetchForecast]);

  useEffect(() => {
    if (error || geoError) {
      toast.error(error || geoError);
    }
  }, [error, geoError]);

  const handleSearch = (newCity) => {
    setCity(newCity);
    localStorage.setItem('lastCity', newCity);
  };

  const handleUseLocation = async () => {
    try {
      const coords = await requestLocation();
      if (coords) {
        setCity('');
        fetchWeather(null, coords.latitude, coords.longitude);
        fetchForecast(null, coords.latitude, coords.longitude);
      }
    } catch {
      // Если геолокация через браузер не сработала — пробуем по IP
      try {
        const ipData = await getLocationByIp();
        if (ipData && ipData.city) {
          setCity(ipData.city);
          localStorage.setItem('lastCity', ipData.city);
          fetchWeather(ipData.city);
          fetchForecast(ipData.city);
        }
      } catch {
        // окончательный фоллбек — ошибка уже отобразится через toast
      }
    }
  };

  const toggleUnit = () => {
    setUnit((prev) => (prev === 'celsius' ? 'fahrenheit' : 'celsius'));
  };

  const getBackgroundGradient = () => {
    if (!weather) return 'bg-gradient-to-br from-blue-400 to-purple-600';

    const weatherId = weather.weather.id;

    if (weatherId >= 200 && weatherId < 300)
      // Thunderstorm
      return 'bg-gradient-to-br from-gray-900 to-purple-900';
    if (weatherId >= 300 && weatherId < 600)
      // Rain
      return 'bg-gradient-to-br from-gray-700 to-blue-800';
    if (weatherId >= 600 && weatherId < 700)
      // Snow
      return 'bg-gradient-to-br from-blue-200 to-gray-300';
    if (weatherId >= 800 && weatherId < 900)
      // Clear
      return 'bg-gradient-to-br from-orange-400 to-blue-500';

    return 'bg-gradient-to-br from-gray-400 to-gray-600';
  };

  return (
    <motion.div
      className={`min-h-screen transition-colors duration-1000 ${getBackgroundGradient()}`}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8 flex items-center justify-between">
          <motion.h1
            className="text-4xl font-bold text-white"
            initial={{ y: -50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            SkyTracker
          </motion.h1>
          <div className="flex gap-4">
            <button
              type="button"
              onClick={toggleUnit}
              className="rounded-lg bg-white/10 px-4 py-2 text-white backdrop-blur-lg transition-colors hover:bg-white/20"
            >
              °{unit === 'celsius' ? 'C' : 'F'}
            </button>
            <ThemeToggle />
          </div>
        </div>

        <SearchBar onSearch={handleSearch} onUseLocation={handleUseLocation} />

        <AnimatePresence mode="wait">
          {loading ? (
            <LoadingSpinner />
          ) : error ? (
            <ErrorMessage message={error} />
          ) : weather && forecast ? (
            <motion.div
              key="content"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
            >
              <CurrentWeather weather={weather} unit={unit} />
              <Forecast forecast={forecast} unit={unit} />
              <WeatherDetails weather={weather} />
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>
    </motion.div>
  );
};

export default Home;

