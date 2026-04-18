import express from 'express';
import { query, validationResult } from 'express-validator';
import {
  getCurrentWeather,
  getForecast,
  getWeatherByCoords,
  searchCities,
  getLocationByIp,
  getAirPollution,
} from '../controllers/weather.controller.js';

const router = express.Router();

const validate = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  next();
};

router.get(
  '/weather',
  [query('city').optional().isString().trim().notEmpty(), validate],
  getCurrentWeather,
);

router.get(
  '/forecast',
  [query('city').optional().isString().trim().notEmpty(), validate],
  getForecast,
);

router.get(
  '/weather/coords',
  [
    query('lat').isFloat({ min: -90, max: 90 }),
    query('lon').isFloat({ min: -180, max: 180 }),
    validate,
  ],
  getWeatherByCoords,
);

router.get(
  '/cities',
  [query('q').isString().trim().notEmpty(), validate],
  searchCities,
);

router.get('/ip-location', getLocationByIp);

router.get(
  '/air-pollution',
  [
    query('lat').isFloat({ min: -90, max: 90 }),
    query('lon').isFloat({ min: -180, max: 180 }),
    validate,
  ],
  getAirPollution,
);

export default router;

