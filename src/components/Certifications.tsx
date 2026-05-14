'use client';

import { motion } from 'framer-motion';
import { useScrollReveal } from '@/hooks/useAnimations';

interface Certification {
  id: number;
  title: string;
  issuer: string;
  date: string;
  icon: string;
}

export default function Certifications() {
  const ref = useScrollReveal();

  const certifications: Certification[] = [
    {
      id: 1,
      title: 'Python for Everybody',
      issuer: 'Coursera',
      date: '2023',
      icon: '🐍',
    },
    {
      id: 2,
      title: 'Introduction to Machine Learning',
      issuer: 'Google & Kaggle',
      date: '2024',
      icon: '🤖',
    },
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
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.6 },
    },
  };

  return (
    <section id="certifications" ref={ref} className="relative py-20 px-4 sm:px-6 lg:px-8">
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
              Certifications
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-neon-blue to-neon-purple mx-auto" />
          </motion.div>

          {/* Certifications Grid */}
          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 gap-6"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {certifications.map((cert) => (
              <motion.div
                key={cert.id}
                className="glass rounded-xl p-8 card-hover group relative overflow-hidden"
                variants={itemVariants}
                whileHover={{ y: -10 }}
              >
                {/* Animated Background */}
                <div className="absolute inset-0 bg-gradient-to-br from-neon-blue to-neon-purple opacity-0 group-hover:opacity-10 transition-opacity" />

                {/* Content */}
                <div className="relative z-10 text-center">
                  <motion.p
                    className="text-5xl mb-4"
                    whileHover={{ rotate: 360, scale: 1.2 }}
                    transition={{ duration: 0.6 }}
                  >
                    {cert.icon}
                  </motion.p>
                  <h3 className="text-2xl font-bold text-neon-blue mb-2 font-space-grotesk group-hover:glow-text transition-all">
                    {cert.title}
                  </h3>
                  <p className="text-gray-300 mb-2 font-poppins">{cert.issuer}</p>
                  <p className="text-sm text-neon-blue/70 font-poppins">{cert.date}</p>
                </div>

                {/* Border Animation */}
                <motion.div
                  className="absolute inset-0 rounded-xl border-2 border-transparent opacity-0 group-hover:opacity-100"
                  style={{
                    borderImage: 'linear-gradient(135deg, #00d4ff, #b537f2) 1',
                  }}
                  initial={{ opacity: 0 }}
                  whileHover={{ opacity: 1 }}
                />
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
