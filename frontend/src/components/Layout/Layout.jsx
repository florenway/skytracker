import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useTheme } from '../../hooks/useTheme';

const Layout = ({ children }) => {
  const { theme } = useTheme();
  const [clouds, setClouds] = useState([]);

  useEffect(() => {
    // Create animated clouds
    const newClouds = Array.from({ length: 5 }, (_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      top: `${Math.random() * 30}%`,
      delay: Math.random() * 20,
      duration: 60 + Math.random() * 40,
      opacity: 0.1 + Math.random() * 0.2,
    }));
    setClouds(newClouds);
  }, []);

  return (
    <div className="min-h-screen transition-colors duration-700">
      {/* Animated background clouds */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        {clouds.map((cloud) => (
          <motion.div
            key={cloud.id}
            className="absolute text-9xl text-white/20"
            initial={{ x: -100, y: cloud.top, opacity: cloud.opacity }}
            animate={{ x: '100vw' }}
            transition={{
              duration: cloud.duration,
              delay: cloud.delay,
              repeat: Infinity,
              ease: 'linear',
            }}
            style={{ left: cloud.left }}
          >
            ☁️
          </motion.div>
        ))}
      </div>

      {/* Main content */}
      <div className="relative z-10">{children}</div>
    </div>
  );
};

export default Layout;

