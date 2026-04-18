import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const Layout = ({ children }) => {
  const [clouds, setClouds] = useState([]);

  useEffect(() => {
    const newClouds = Array.from({ length: 14 }, (_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      top: `${Math.random() * 100}%`,
      delay: Math.random() * 25,
      duration: 45 + Math.random() * 55,
      opacity: 0.08 + Math.random() * 0.18,
      size: 56 + Math.random() * 80,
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
            className="absolute text-white/20"
            initial={{ x: -100, y: cloud.top, opacity: cloud.opacity }}
            animate={{ x: '100vw' }}
            transition={{
              duration: cloud.duration,
              delay: cloud.delay,
              repeat: Infinity,
              ease: 'linear',
            }}
            style={{ left: cloud.left, fontSize: `${cloud.size}px` }}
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

