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

// 👇 НОВЫЙ МЕТОД ДЛЯ ONE CALL API
export async function getOneCallData(lat, lon, units = 'metric') {
  try {
    const response = await api.get('/onecall', {
      params: { 
        lat, 
        lon,
        units: units === 'celsius' ? 'metric' : 'imperial'
      }
    });
    return response.data;
  } catch (error) {
    console.error('One Call API error:', error);
    return null;
  }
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