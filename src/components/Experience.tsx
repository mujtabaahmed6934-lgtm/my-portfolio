'use client';

import { motion } from 'framer-motion';
import { useScrollReveal } from '@/hooks/useAnimations';

interface ExperienceItem {
  id: number;
  title: string;
  company: string;
  period: string;
  description: string[];
  icon: string;
}

export default function Experience() {
  const ref = useScrollReveal();

  const experiences: ExperienceItem[] = [
    {
      id: 1,
      title: 'Freelance Web Developer',
      company: 'Self-Employed',
      period: '2023 – Present',
      description: [
        'Designed and developed responsive websites for local businesses',
        'Handled deployment and managed hosting infrastructure',
        'Implemented modern UI/UX designs with animations and glassmorphism',
      ],
      icon: '💻',
    },
    {
      id: 2,
      title: 'Peer Tutor',
      company: 'Pak Austria Fachhochschule',
      period: '2024 – Present',
      description: [
        'Assisted students in programming and mathematics courses',
        'Mentored students on problem-solving approaches',
        'Conducted coding sessions and algorithm reviews',
      ],
      icon: '👨‍🎓',
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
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
    <section id="experience" ref={ref} className="relative py-20 px-4 sm:px-6 lg:px-8">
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
              Experience
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-neon-blue to-neon-purple mx-auto" />
          </motion.div>

          {/* Timeline */}
          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-neon-blue via-neon-purple to-neon-pink opacity-20" />

            {/* Experience Items */}
            <motion.div
              className="space-y-8"
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              {experiences.map((exp, index) => (
                <motion.div
                  key={exp.id}
                  className={`relative flex flex-col md:flex-row md:gap-8 ${
                    index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                  }`}
                  variants={itemVariants}
                >
                  {/* Timeline Dot */}
                  <motion.div
                    className="absolute left-0 md:left-1/2 top-6 w-8 h-8 -translate-x-1/2 flex items-center justify-center z-10"
                    whileHover={{ scale: 1.2 }}
                  >
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-neon-blue to-neon-purple p-1">
                      <div className="w-full h-full rounded-full bg-dark-secondary flex items-center justify-center text-lg">
                        {exp.icon}
                      </div>
                    </div>
                  </motion.div>

                  {/* Content */}
                  <motion.div
                    className="ml-16 md:ml-0 md:w-1/2 glass rounded-xl p-6 card-hover"
                    whileHover={{ scale: 1.02 }}
                  >
                    {/* Header */}
                    <div className="mb-4">
                      <h3 className="text-2xl font-bold text-neon-blue font-space-grotesk">
                        {exp.title}
                      </h3>
                      <p className="text-gray-400 font-poppins">{exp.company}</p>
                      <p className="text-sm text-neon-blue/70 font-poppins mt-1">{exp.period}</p>
                    </div>

                    {/* Description */}
                    <ul className="space-y-2 font-poppins text-gray-300">
                      {exp.description.map((item, i) => (
                        <motion.li
                          key={i}
                          className="flex gap-2"
                          initial={{ opacity: 0, x: -10 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true }}
                          transition={{ delay: i * 0.1 }}
                        >
                          <span className="text-neon-blue mt-1">▸</span>
                          <span>{item}</span>
                        </motion.li>
                      ))}
                    </ul>
                  </motion.div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
