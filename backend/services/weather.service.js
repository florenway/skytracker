import axios from 'axios';
import dotenv from 'dotenv';

dotenv.config();

const API_KEY = process.env.OPENWEATHER_API_KEY;
const BASE_URL = process.env.OPENWEATHER_API_URL;
const GEO_BASE_URL = 'https://api.openweathermap.org';
const ONE_CALL_URL = 'https://api.openweathermap.org/data/3.0/onecall';

class WeatherService {
  async getCurrentWeather(city = 'London') {
    try {
      const response = await axios.get(`${BASE_URL}/weather`, {
        params: {
          q: city,
          appid: API_KEY,
          units: 'metric',
          lang: 'ru',
        },
      });

      return this.formatCurrentWeather(response.data);
    } catch (error) {
      throw this.handleError(error);
    }
  }

  async getForecast(city = 'London') {
    try {
      const response = await axios.get(`${BASE_URL}/forecast`, {
        params: {
          q: city,
          appid: API_KEY,
          units: 'metric',
          cnt: 40,
          lang: 'ru',
        },
      });

      return this.formatForecast(response.data);
    } catch (error) {
      throw this.handleError(error);
    }
  }

  async getWeatherByCoords(lat, lon) {
    try {
      const response = await axios.get(`${BASE_URL}/weather`, {
        params: {
          lat,
          lon,
          appid: API_KEY,
          units: 'metric',
          lang: 'ru',
        },
      });

      return this.formatCurrentWeather(response.data);
    } catch (error) {
      throw this.handleError(error);
    }
  }

  // 👇 НОВЫЙ МЕТОД ДЛЯ ONE CALL API
  async getOneCallData(lat, lon, units = 'metric') {
    try {
      const response = await axios.get(ONE_CALL_URL, {
        params: {
          lat,
          lon,
          appid: API_KEY,
          units,
          lang: 'ru',
          exclude: 'minutely,alerts', // Исключаем ненужные данные для экономии запросов
        },
      });

      return this.formatOneCallData(response.data, units);
    } catch (error) {
      console.error('One Call API error:', error.response?.data || error.message);
      throw this.handleError(error);
    }
  }

  async searchCities(query) {
    try {
      const response = await axios.get(`${GEO_BASE_URL}/geo/1.0/direct`, {
        params: {
          q: query,
          limit: 5,
          appid: API_KEY,
        },
      });

      return response.data.map((item) => ({
        name: item.name,
        country: item.country,
        state: item.state,
        lat: item.lat,
        lon: item.lon,
      }));
    } catch (error) {
      throw this.handleError(error);
    }
  }

  async getLocationByIp() {
    try {
      const response = await axios.get('https://ipapi.co/json/', {
        timeout: 5000,
      });

      return {
        ip: response.data.ip,
        city: response.data.city,
        country: response.data.country_name,
        latitude: response.data.latitude,
        longitude: response.data.longitude,
      };
    } catch (error) {
      throw this.handleError(error);
    }
  }

  // 👇 НОВЫЙ МЕТОД ФОРМАТИРОВАНИЯ ДЛЯ ONE CALL API
  formatOneCallData(data, units = 'metric') {
    const tempUnit = units === 'metric' ? '°C' : '°F';
    
    return {
      lat: data.lat,
      lon: data.lon,
      timezone: data.timezone,
      current: data.current ? {
        dt: data.current.dt,
        sunrise: data.current.sunrise,
        sunset: data.current.sunset,
        temp: Math.round(data.current.temp),
        feels_like: Math.round(data.current.feels_like),
        pressure: data.current.pressure,
        humidity: data.current.humidity,
        uvi: data.current.uvi,
        clouds: data.current.clouds,
        visibility: data.current.visibility,
        wind_speed: data.current.wind_speed,
        wind_deg: data.current.wind_deg,
        weather: {
          main: data.current.weather[0].main,
          description: data.current.weather[0].description,
          icon: data.current.weather[0].icon,
          id: data.current.weather[0].id,
        },
      } : null,
      hourly: data.hourly ? data.hourly.slice(0, 48).map(hour => ({
        dt: hour.dt,
        temp: Math.round(hour.temp),
        feels_like: Math.round(hour.feels_like),
        pressure: hour.pressure,
        humidity: hour.humidity,
        uvi: hour.uvi,
        clouds: hour.clouds,
        visibility: hour.visibility,
        wind_speed: hour.wind_speed,
        wind_deg: hour.wind_deg,
        pop: hour.pop ? Math.round(hour.pop * 100) : 0,
        weather: {
          main: hour.weather[0].main,
          description: hour.weather[0].description,
          icon: hour.weather[0].icon,
          id: hour.weather[0].id,
        },
      })) : [],
      daily: data.daily ? data.daily.slice(0, 8).map(day => ({
        dt: day.dt,
        sunrise: day.sunrise,
        sunset: day.sunset,
        moonrise: day.moonrise,
        moonset: day.moonset,
        moon_phase: day.moon_phase,
        temp: {
          day: Math.round(day.temp.day),
          min: Math.round(day.temp.min),
          max: Math.round(day.temp.max),
          night: Math.round(day.temp.night),
          eve: Math.round(day.temp.eve),
          morn: Math.round(day.temp.morn),
        },
        feels_like: {
          day: Math.round(day.feels_like.day),
          night: Math.round(day.feels_like.night),
          eve: Math.round(day.feels_like.eve),
          morn: Math.round(day.feels_like.morn),
        },
        pressure: day.pressure,
        humidity: day.humidity,
        wind_speed: day.wind_speed,
        wind_deg: day.wind_deg,
        weather: {
          main: day.weather[0].main,
          description: day.weather[0].description,
          icon: day.weather[0].icon,
          id: day.weather[0].id,
        },
        clouds: day.clouds,
        pop: day.pop ? Math.round(day.pop * 100) : 0,
        uvi: day.uvi,
      })) : [],
    };
  }

  formatCurrentWeather(data) {
    return {
      id: data.id,
      city: data.name,
      country: data.sys.country,
      temperature: Math.round(data.main.temp),
      feelsLike: Math.round(data.main.feels_like),
      humidity: data.main.humidity,
      pressure: data.main.pressure,
      windSpeed: data.wind.speed,
      windDeg: data.wind.deg,
      weather: {
        main: data.weather[0].main,
        description: data.weather[0].description,
        icon: data.weather[0].icon,
        id: data.weather[0].id,
      },
      clouds: data.clouds.all,
      visibility: data.visibility,
      sunrise: data.sys.sunrise,
      sunset: data.sys.sunset,
      timestamp: data.dt,
      timezone: data.timezone,
    };
  }

  formatForecast(data) {
    const daily = [];
    const seen = new Set();

    data.list.forEach((item) => {
      const date = new Date(item.dt * 1000).toLocaleDateString();

      if (!seen.has(date)) {
        seen.add(date);
        daily.push({
          date: item.dt,
          temp: {
            min: Math.round(item.main.temp_min),
            max: Math.round(item.main.temp_max),
          },
          weather: {
            main: item.weather[0].main,
            description: item.weather[0].description,
            icon: item.weather[0].icon,
            id: item.weather[0].id,
          },
          humidity: item.main.humidity,
          windSpeed: item.wind.speed,
        });
      }
    });

    return {
      city: data.city.name,
      country: data.city.country,
      daily: daily.slice(0, 5),
    };
  }

  handleError(error) {
    if (error.response) {
      return {
        status: error.response.status,
        message: error.response.data.message || 'Weather API error',
      };
    }
    return {
      status: 500,
      message: 'Internal server error',
    };
  }
}

export default new WeatherService();