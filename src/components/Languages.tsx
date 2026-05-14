'use client';

import { motion } from 'framer-motion';
import { useScrollReveal } from '@/hooks/useAnimations';

interface Language {
  id: number;
  name: string;
  proficiency: string;
  level: number;
}

export default function Languages() {
  const ref = useScrollReveal();

  const languages: Language[] = [
    { id: 1, name: 'Urdu', proficiency: 'Native', level: 100 },
    { id: 2, name: 'English', proficiency: 'Proficient', level: 85 },
    { id: 3, name: 'Pashto', proficiency: 'Fluent', level: 90 },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.6 },
    },
  };

  return (
    <section id="languages" ref={ref} className="relative py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {/* Section Title */}
          <motion.div className="text-center mb-12" variants={itemVariants}>
            <h2 className="text-4xl md:text-5xl font-bold font-space-grotesk mb-4 gradient-text">
              Languages
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-neon-blue to-neon-purple mx-auto" />
          </motion.div>

          {/* Languages Grid */}
          <motion.div
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {languages.map((lang) => (
              <motion.div
                key={lang.id}
                className="glass rounded-xl p-6 card-hover group"
                variants={itemVariants}
              >
                <div className="text-center mb-6">
                  <h3 className="text-2xl font-bold text-neon-blue font-space-grotesk mb-2 group-hover:glow-text transition-all">
                    {lang.name}
                  </h3>
                  <p className="text-gray-300 font-poppins">{lang.proficiency}</p>
                </div>

                {/* Proficiency Circle */}
                <div className="relative w-32 h-32 mx-auto">
                  <motion.svg
                    className="w-full h-full transform -rotate-90"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                  >
                    {/* Background Circle */}
                    <circle
                      cx="64"
                      cy="64"
                      r="60"
                      fill="none"
                      stroke="rgba(0, 212, 255, 0.1)"
                      strokeWidth="4"
                    />
                    {/* Progress Circle */}
                    <motion.circle
                      cx="64"
                      cy="64"
                      r="60"
                      fill="none"
                      stroke="url(#gradient)"
                      strokeWidth="4"
                      strokeDasharray={2 * Math.PI * 60}
                      strokeDashoffset={2 * Math.PI * 60 * (1 - lang.level / 100)}
                      initial={{ strokeDashoffset: 2 * Math.PI * 60 }}
                      whileInView={{
                        strokeDashoffset: 2 * Math.PI * 60 * (1 - lang.level / 100),
                      }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.5, ease: 'easeOut' }}
                      strokeLinecap="round"
                    />
                    <defs>
                      <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#00d4ff" />
                        <stop offset="100%" stopColor="#b537f2" />
                      </linearGradient>
                    </defs>
                  </motion.svg>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <motion.span
                      className="text-3xl font-bold text-neon-blue font-space-grotesk"
                      initial={{ opacity: 0 }}
                      whileInView={{ opacity: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: 1.5 }}
                    >
                      {lang.level}%
                    </motion.span>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
