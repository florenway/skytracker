import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiAlertTriangle } from 'react-icons/fi';

const ErrorMessage = ({ message }) => {
  if (!message) return null;

  return (
    <AnimatePresence>
      <motion.div
        key="error"
        className="mt-4 flex items-start gap-2 rounded-2xl border border-red-500/30 bg-red-500/10 px-3 py-2 text-sm text-red-200 backdrop-blur-xl"
        initial={{ opacity: 0, y: -4 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -4 }}
        transition={{ duration: 0.2 }}
      >
        <FiAlertTriangle className="mt-0.5 shrink-0 text-red-400" />
        <p>{message}</p>
      </motion.div>
    </AnimatePresence>
  );
};

export default ErrorMessage;

