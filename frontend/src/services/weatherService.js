import { api } from './api';

export async function getCurrentWeather(city) {
  const params = city ? { city } : {};
  return api.get('/weather', { params });
}

export async function getForecast(city) {
  const params = city ? { city } : {};
  return api.get('/forecast', { params });
}

export async function getWeatherByCoords(lat, lon) {
  return api.get('/weather/coords', {
    params: { lat, lon },
  });
}

export async function searchCities(query) {
  if (!query || !query.trim()) return [];

  return api.get('/cities', {
    params: { q: query.trim() },
  });
}

export async function getLocationByIp() {
  return api.get('/ip-location');
}

export async function getAirPollution(lat, lon) {
  return api.get('/air-pollution', {
    params: { lat, lon },
  });
}

