'use client';

import { motion } from 'framer-motion';
import { useScrollReveal } from '@/hooks/useAnimations';

export default function About() {
  const ref = useScrollReveal();

  const stats = [
    { label: '5+', title: 'Projects', icon: '🚀' },
    { label: '2+', title: 'Certifications', icon: '📜' },
    { label: 'Freelance', title: 'Experience', icon: '💼' },
    { label: 'AI', title: 'Enthusiast', icon: '🤖' },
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
    <section id="about" ref={ref} className="relative py-20 px-4 sm:px-6 lg:px-8">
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
              About Me
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-neon-blue to-neon-purple mx-auto" />
          </motion.div>

          {/* Content Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            {/* Left Column - Text */}
            <motion.div className="space-y-6" variants={itemVariants}>
              <p className="text-lg text-gray-300 leading-relaxed font-poppins">
                I&apos;m a 2nd semester AI student at Pak Austria Fachhochschule, passionate about artificial intelligence,
                machine learning, and intelligent systems. I&apos;m fascinated by how AI can solve real-world problems and
                improve people&apos;s lives.
              </p>
              <p className="text-lg text-gray-300 leading-relaxed font-poppins">
                With a strong foundation in programming, mathematics, and data science, I&apos;m constantly exploring new
                technologies and building innovative solutions. I believe in continuous learning and staying updated with
                the latest advancements in AI.
              </p>
              <p className="text-lg text-gray-300 leading-relaxed font-poppins">
                Beyond academics, I freelance as a web developer, combining my passion for technology with practical
                skills to create beautiful and functional digital experiences.
              </p>
            </motion.div>

            {/* Right Column - Image/Visual */}
            <motion.div
              className="glass rounded-2xl p-8 flex items-center justify-center relative overflow-hidden"
              variants={itemVariants}
              whileHover={{ scale: 1.02 }}
            >
              <div className="relative w-full h-64 flex items-center justify-center">
                <motion.div
                  className="absolute w-40 h-40 bg-gradient-to-br from-neon-blue to-neon-purple rounded-lg opacity-20 blur-2xl"
                  animate={{
                    scale: [1, 1.2, 1],
                    rotate: [0, 90, 0],
                  }}
                  transition={{
                    duration: 8,
                    repeat: Infinity,
                  }}
                />
                <div className="relative z-10 text-center">
                  <p className="text-6xl mb-4">🧠</p>
                  <p className="text-xl font-space-grotesk gradient-text font-bold">AI Enthusiast</p>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Stats Cards */}
          <motion.div
            className="grid grid-cols-2 md:grid-cols-4 gap-4"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                className="glass rounded-xl p-6 text-center card-hover group overflow-hidden relative"
                variants={itemVariants}
                whileHover={{ y: -5 }}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-neon-blue to-neon-purple opacity-0 group-hover:opacity-10 transition-opacity" />
                <div className="relative z-10">
                  <p className="text-3xl mb-2">{stat.icon}</p>
                  <p className="text-2xl font-bold text-neon-blue font-space-grotesk">{stat.label}</p>
                  <p className="text-gray-400 text-sm font-poppins">{stat.title}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
