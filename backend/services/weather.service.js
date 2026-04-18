import axios from 'axios';
import dotenv from 'dotenv';

dotenv.config();

const API_KEY = process.env.OPENWEATHER_API_KEY;
const BASE_URL = process.env.OPENWEATHER_API_URL;
const GEO_BASE_URL = 'https://api.openweathermap.org';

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

  async getAirPollution(lat, lon) {
    try {
      const response = await axios.get(`${BASE_URL}/air_pollution`, {
        params: {
          lat,
          lon,
          appid: API_KEY,
        },
      });

      return this.formatAirPollution(response.data, lat, lon);
    } catch (error) {
      throw this.handleError(error);
    }
  }

  formatCurrentWeather(data) {
    return {
      id: data.id,
      city: data.name,
      country: data.sys.country,
      coord: {
        lat: data.coord.lat,
        lon: data.coord.lon,
      },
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
    const hourly = [];

    data.list.forEach((item) => {
      const date = new Date(item.dt * 1000).toLocaleDateString();

      hourly.push({
        date: item.dt,
        temp: Math.round(item.main.temp),
        weather: {
          main: item.weather[0].main,
          description: item.weather[0].description,
          icon: item.weather[0].icon,
          id: item.weather[0].id,
        },
        humidity: item.main.humidity,
        windSpeed: item.wind.speed,
        clouds: item.clouds.all,
        pop: item.pop ?? 0,
        rain: item.rain?.['3h'] ?? 0,
      });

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
      hourly,
    };
  }

  formatAirPollution(data, lat, lon) {
    const first = data?.list?.[0];
    const components = first?.components || {};

    return {
      lat: Number(lat),
      lon: Number(lon),
      timestamp: first?.dt || null,
      aqi: first?.main?.aqi || null,
      components: {
        pm2_5: components.pm2_5 ?? null,
        pm10: components.pm10 ?? null,
        no2: components.no2 ?? null,
        so2: components.so2 ?? null,
        o3: components.o3 ?? null,
        co: components.co ?? null,
      },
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

