'use client';

import { motion } from 'framer-motion';
import { useScrollReveal } from '@/hooks/useAnimations';

interface EducationItem {
  id: number;
  degree: string;
  institution: string;
  period: string;
  details: string;
  icon: string;
}

export default function Education() {
  const ref = useScrollReveal();

  const education: EducationItem[] = [
    {
      id: 1,
      degree: 'BS Artificial Intelligence',
      institution: 'Pak Austria Fachhochschule',
      period: '2023 – Present',
      details: 'Currently in 2nd semester, focusing on AI, machine learning, and intelligent systems.',
      icon: '🤖',
    },
    {
      id: 2,
      degree: 'FSc Pre-Engineering',
      institution: 'College',
      period: '2021 – 2023',
      details: 'Completed pre-engineering studies with focus on Physics, Chemistry, and Mathematics.',
      icon: '📚',
    },
    {
      id: 3,
      degree: 'Matriculation (Science)',
      institution: 'School',
      period: '2019 – 2021',
      details: 'Completed matriculation in science stream with strong grades in technical subjects.',
      icon: '🎓',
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
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  };

  return (
    <section id="education" ref={ref} className="relative py-20 px-4 sm:px-6 lg:px-8">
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
              Education
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-neon-blue to-neon-purple mx-auto" />
          </motion.div>

          {/* Education Timeline */}
          <motion.div
            className="space-y-6"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {education.map((edu) => (
              <motion.div
                key={edu.id}
                className="glass rounded-xl p-6 md:p-8 card-hover border-l-4 border-neon-blue relative overflow-hidden"
                variants={itemVariants}
                whileHover={{ x: 10, scale: 1.02 }}
              >
                {/* Background Effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-neon-blue to-transparent opacity-0 group-hover:opacity-5 transition-opacity" />

                <div className="relative z-10 flex flex-col md:flex-row md:items-start gap-6">
                  {/* Icon */}
                  <motion.div
                    className="text-4xl flex-shrink-0"
                    whileHover={{ scale: 1.2, rotate: 10 }}
                  >
                    {edu.icon}
                  </motion.div>

                  {/* Content */}
                  <div className="flex-grow">
                    <h3 className="text-2xl font-bold text-neon-blue mb-2 font-space-grotesk">
                      {edu.degree}
                    </h3>
                    <p className="text-lg text-gray-300 mb-1 font-poppins font-semibold">
                      {edu.institution}
                    </p>
                    <p className="text-sm text-neon-blue/70 mb-3 font-poppins">{edu.period}</p>
                    <p className="text-gray-300 font-poppins leading-relaxed">{edu.details}</p>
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
