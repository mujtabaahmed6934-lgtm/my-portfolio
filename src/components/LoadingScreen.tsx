'use client';

import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';

export default function LoadingScreen() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 2500);
    return () => clearTimeout(timer);
  }, []);

  if (!isLoading) return null;

  const containerVariants = {
    hidden: { opacity: 1 },
    exit: {
      opacity: 0,
      transition: { duration: 0.6, ease: 'easeInOut' },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.5 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.6 },
    },
  };

  return (
    <motion.div
      className="fixed inset-0 bg-gradient-to-br from-dark via-dark-secondary to-[#0f1b4e] flex items-center justify-center z-[9999]"
      variants={containerVariants}
      initial="hidden"
      exit="exit"
    >
      {/* Animated Background */}
      <motion.div
        className="absolute inset-0 overflow-hidden"
        animate={{
          background: [
            'radial-gradient(ellipse at 20% 50%, rgba(0, 212, 255, 0.1) 0%, transparent 50%)',
            'radial-gradient(ellipse at 80% 50%, rgba(181, 55, 242, 0.1) 0%, transparent 50%)',
            'radial-gradient(ellipse at 20% 50%, rgba(0, 212, 255, 0.1) 0%, transparent 50%)',
          ],
        }}
        transition={{ duration: 6, repeat: Infinity }}
      />

      {/* Loading Content */}
      <motion.div
        className="relative z-10 text-center space-y-8"
        variants={itemVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Logo */}
        <motion.div
          className="text-6xl font-bold font-space-grotesk"
          animate={{
            scale: [1, 1.1, 1],
            y: [0, -10, 0],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
          }}
        >
          <span className="gradient-text">M</span>
          <span className="text-neon-blue">.A</span>
        </motion.div>

        {/* Orbiting Circles */}
        <div className="w-32 h-32 mx-auto relative">
          {[0, 120, 240].map((angle, index) => (
            <motion.div
              key={index}
              className="absolute w-4 h-4 rounded-full bg-gradient-to-br from-neon-blue to-neon-purple"
              style={{
                left: '50%',
                top: '50%',
              }}
              animate={{
                rotate: 360,
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: 'linear',
              }}
            >
              <motion.div
                className="absolute -translate-x-1/2 -translate-y-1/2"
                style={{
                  left: `${Math.cos((angle * Math.PI) / 180) * 40}px`,
                  top: `${Math.sin((angle * Math.PI) / 180) * 40}px`,
                }}
              >
                <div className="w-4 h-4 rounded-full bg-neon-blue" />
              </motion.div>
            </motion.div>
          ))}
        </div>

        {/* Loading Text */}
        <motion.div
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <p className="text-neon-blue font-poppins font-semibold text-lg">
            Loading Portfolio...
          </p>
        </motion.div>

        {/* Progress Bar */}
        <div className="w-48 h-1 bg-gray-700 rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-gradient-to-r from-neon-blue to-neon-purple rounded-full"
            animate={{ width: ['0%', '100%'] }}
            transition={{ duration: 2, ease: 'easeInOut' }}
          />
        </div>
      </motion.div>
    </motion.div>
  );
}
