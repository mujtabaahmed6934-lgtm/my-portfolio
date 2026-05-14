'use client';

import { motion } from 'framer-motion';
import { useScrollReveal } from '@/hooks/useAnimations';

interface SkillCategory {
  title: string;
  skills: string[];
}

export default function Skills() {
  const ref = useScrollReveal();

  const skillCategories: SkillCategory[] = [
    {
      title: 'Programming',
      skills: ['Python', 'C++', 'JavaScript', 'HTML/CSS'],
    },
    {
      title: 'AI & Data',
      skills: ['NumPy', 'Pandas', 'Scikit-learn', 'Matplotlib', 'Jupyter Notebook'],
    },
    {
      title: 'Tools & Platforms',
      skills: ['Git', 'VS Code', 'Google Colab', 'Jupyter Lab'],
    },
    {
      title: 'Soft Skills',
      skills: ['Problem Solving', 'Communication', 'Teamwork', 'Fast Learner'],
    },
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
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  };

  return (
    <section id="skills" ref={ref} className="relative py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {/* Section Title */}
          <motion.div className="text-center mb-12" variants={itemVariants}>
            <h2 className="text-4xl md:text-5xl font-bold font-space-grotesk mb-4 gradient-text">
              Skills & Expertise
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-neon-blue to-neon-purple mx-auto" />
          </motion.div>

          {/* Skills Grid */}
          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 gap-8"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {skillCategories.map((category, categoryIndex) => (
              <motion.div
                key={categoryIndex}
                className="glass rounded-2xl p-8 card-hover"
                variants={itemVariants}
              >
                {/* Category Title */}
                <h3 className="text-2xl font-bold text-neon-blue mb-6 font-space-grotesk">
                  {category.title}
                </h3>

                {/* Skill Tags */}
                <div className="flex flex-wrap gap-3">
                  {category.skills.map((skill, skillIndex) => (
                    <motion.div
                      key={skillIndex}
                      className="neon-border px-4 py-2 rounded-lg text-sm font-poppins font-medium relative overflow-hidden group"
                      whileHover={{
                        scale: 1.1,
                      }}
                      initial={{ opacity: 0, scale: 0 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{
                        delay: skillIndex * 0.05,
                        duration: 0.3,
                      }}
                    >
                      <div className="absolute inset-0 bg-gradient-to-r from-neon-blue to-neon-purple opacity-0 group-hover:opacity-20 transition-opacity" />
                      <span className="relative z-10">{skill}</span>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Skill Proficiency Section */}
          <motion.div
            className="mt-12 glass rounded-2xl p-8"
            variants={itemVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <h3 className="text-2xl font-bold text-neon-blue mb-8 font-space-grotesk">
              Proficiency Levels
            </h3>

            <div className="space-y-6">
              {[
                { name: 'Python', level: 85 },
                { name: 'JavaScript/TypeScript', level: 75 },
                { name: 'Machine Learning', level: 80 },
                { name: 'Data Analysis', level: 78 },
              ].map((proficiency, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <div className="flex justify-between mb-2 font-poppins">
                    <span className="font-semibold">{proficiency.name}</span>
                    <span className="text-neon-blue font-bold">{proficiency.level}%</span>
                  </div>
                  <div className="progress-bar">
                    <motion.div
                      className="progress-fill"
                      initial={{ width: 0 }}
                      whileInView={{ width: `${proficiency.level}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.5, ease: 'easeOut' }}
                    />
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
