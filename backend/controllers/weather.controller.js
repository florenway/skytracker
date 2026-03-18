import weatherService from '../services/weather.service.js';
import cache from '../utils/cache.util.js';

export const getCurrentWeather = async (req, res, next) => {
  try {
    const { city } = req.query;
    const cacheKey = `weather_${city || 'default'}`;

    let weatherData = cache.get(cacheKey);

    if (!weatherData) {
      weatherData = await weatherService.getCurrentWeather(city);
      cache.set(cacheKey, weatherData, 600); // 10 minutes
    }

    res.json(weatherData);
  } catch (error) {
    next(error);
  }
};

export const getForecast = async (req, res, next) => {
  try {
    const { city } = req.query;
    const cacheKey = `forecast_${city || 'default'}`;

    let forecastData = cache.get(cacheKey);

    if (!forecastData) {
      forecastData = await weatherService.getForecast(city);
      cache.set(cacheKey, forecastData, 600);
    }

    res.json(forecastData);
  } catch (error) {
    next(error);
  }
};

export const getWeatherByCoords = async (req, res, next) => {
  try {
    const { lat, lon } = req.query;
    const cacheKey = `weather_${lat}_${lon}`;

    let weatherData = cache.get(cacheKey);

    if (!weatherData) {
      weatherData = await weatherService.getWeatherByCoords(lat, lon);
      cache.set(cacheKey, weatherData, 600);
    }

    res.json(weatherData);
  } catch (error) {
    next(error);
  }
};

// 👇 НОВЫЙ МЕТОД ДЛЯ ONE CALL API
export const getOneCallData = async (req, res, next) => {
  try {
    const { lat, lon, units = 'metric' } = req.query;
    const cacheKey = `onecall_${lat}_${lon}_${units}`;

    let oneCallData = cache.get(cacheKey);

    if (!oneCallData) {
      oneCallData = await weatherService.getOneCallData(lat, lon, units);
      cache.set(cacheKey, oneCallData, 600); // 10 минут
    }

    res.json(oneCallData);
  } catch (error) {
    next(error);
  }
};

export const searchCities = async (req, res, next) => {
  try {
    const { q } = req.query;

    if (!q || !q.trim()) {
      return res.json([]);
    }

    const cacheKey = `cities_${q.toLowerCase()}`;
    let cities = cache.get(cacheKey);

    if (!cities) {
      cities = await weatherService.searchCities(q.trim());
      cache.set(cacheKey, cities, 600);
    }

    res.json(cities);
  } catch (error) {
    next(error);
  }
};

export const getLocationByIp = async (req, res, next) => {
  try {
    const data = await weatherService.getLocationByIp();
    res.json(data);
  } catch (error) {
    next(error);
  }
};