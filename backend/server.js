import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import dotenv from 'dotenv';
import morgan from 'morgan';

import weatherRoutes from './routes/weather.routes.js';
import errorMiddleware from './middleware/error.middleware.js';
import rateLimiter from './middleware/rateLimiter.middleware.js';
import loggerMiddleware from './middleware/logger.middleware.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(helmet());
app.use(cors({
  origin: process.env.CORS_ORIGIN || 'http://localhost:5173',
  credentials: true
}));
app.use(express.json());
app.use(morgan('combined'));
app.use(loggerMiddleware);
app.use(rateLimiter);

// Routes
app.use('/api/weather', weatherRoutes);

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

// Error handling
app.use(errorMiddleware);

app.listen(PORT, () => {
  console.log(`🚀 SkyTracker backend running on port ${PORT}`);
});