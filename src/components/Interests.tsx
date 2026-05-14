'use client';

import { motion } from 'framer-motion';
import { useScrollReveal } from '@/hooks/useAnimations';

interface Interest {
  id: number;
  name: string;
  icon: string;
}

export default function Interests() {
  const ref = useScrollReveal();

  const interests: Interest[] = [
    { id: 1, name: 'Machine Learning', icon: '🤖' },
    { id: 2, name: 'NLP', icon: '💬' },
    { id: 3, name: 'Computer Vision', icon: '👁️' },
    { id: 4, name: 'Open Source', icon: '🔓' },
    { id: 5, name: 'Competitive Coding', icon: '⚡' },
    { id: 6, name: 'Data Science', icon: '📊' },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.5, y: 20 },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  };

  return (
    <section id="interests" ref={ref} className="relative py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {/* Section Title */}
          <motion.div className="text-center mb-12" variants={itemVariants}>
            <h2 className="text-4xl md:text-5xl font-bold font-space-grotesk mb-4 gradient-text">
              Interests & Passions
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-neon-blue to-neon-purple mx-auto" />
          </motion.div>

          {/* Interests Tags */}
          <motion.div
            className="flex flex-wrap gap-4 justify-center"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {interests.map((interest, index) => (
              <motion.div
                key={interest.id}
                className="neon-border px-6 py-3 rounded-full font-poppins font-semibold text-sm md:text-base cursor-pointer group relative overflow-hidden"
                variants={itemVariants}
                whileHover={{
                  scale: 1.1,
                  y: -5,
                }}
                animate={{
                  y: [0, -10, 0],
                }}
                transition={{
                  duration: 3 + index * 0.3,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
              >
                {/* Background Animation */}
                <div className="absolute inset-0 bg-gradient-to-r from-neon-blue to-neon-purple opacity-0 group-hover:opacity-20 transition-opacity" />

                {/* Content */}
                <motion.span
                  className="relative z-10 flex items-center gap-2"
                  whileHover={{ x: 5 }}
                >
                  <span className="text-lg">{interest.icon}</span>
                  <span>{interest.name}</span>
                </motion.span>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
