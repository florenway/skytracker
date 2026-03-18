import React from 'react';
import { motion } from 'framer-motion';

const LoadingSpinner = ({ message = 'Загружаем данные о погоде...' }) => (
  <div className="flex flex-col items-center justify-center py-10 text-slate-200">
    <motion.div
      className="mb-4 h-10 w-10 rounded-full border-2 border-sky-400 border-t-transparent"
      animate={{ rotate: 360 }}
      transition={{ repeat: Infinity, duration: 0.8, ease: 'linear' }}
    />
    <p className="text-sm text-slate-300">{message}</p>
  </div>
);

export default LoadingSpinner;

