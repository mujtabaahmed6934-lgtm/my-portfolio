'use client';

import { motion } from 'framer-motion';
import { useRef } from 'react';
import { useTilt } from '@/hooks/useAnimations';
import { useScrollReveal } from '@/hooks/useAnimations';

interface Project {
  id: number;
  title: string;
  description: string;
  tech: string[];
  github: string;
  live: string;
  icon: string;
}

export default function Projects() {
  const ref = useScrollReveal();

  const projects: Project[] = [
    {
      id: 1,
      title: 'Student Grade Predictor',
      description:
        'An intelligent machine learning model that predicts student performance using advanced regression algorithms. Built with Python and scikit-learn.',
      tech: ['Python', 'NumPy', 'Pandas', 'Matplotlib', 'Scikit-learn'],
      github: '#github',
      live: '#live',
      icon: '📊',
    },
    {
      id: 2,
      title: 'Rule-Based AI Chatbot',
      description:
        'A sophisticated chatbot powered by NLP and rule-based logic to answer university FAQs. Demonstrates natural language processing capabilities.',
      tech: ['Python', 'NLTK', 'JSON', 'Flask'],
      github: '#github',
      live: '#live',
      icon: '🤖',
    },
    {
      id: 3,
      title: 'Responsive Portfolio Website',
      description:
        'A modern, fully responsive portfolio website showcasing design and development skills with smooth animations and glassmorphism UI.',
      tech: ['HTML', 'CSS', 'JavaScript', 'Responsive Design'],
      github: '#github',
      live: '#live',
      icon: '🌐',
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
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  };

  return (
    <section id="projects" ref={ref} className="relative py-20 px-4 sm:px-6 lg:px-8">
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
              Featured Projects
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-neon-blue to-neon-purple mx-auto" />
          </motion.div>

          {/* Projects Grid */}
          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {projects.map((project) => (
              <ProjectCard key={project.id} project={project} variants={itemVariants} />
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

function ProjectCard({
  project,
  variants,
}: {
  project: Project;
  variants: any;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  useTilt(cardRef);

  return (
    <motion.div
      ref={cardRef}
      className="group relative glass rounded-2xl overflow-hidden"
      variants={variants}
      whileHover={{ y: -10 }}
      transition={{ duration: 0.3 }}
    >
      {/* Background Gradient on Hover */}
      <div className="absolute inset-0 bg-gradient-to-br from-neon-blue to-neon-purple opacity-0 group-hover:opacity-5 transition-opacity duration-300" />

      {/* Content */}
      <div className="relative z-10 p-6 h-full flex flex-col justify-between">
        {/* Icon and Title */}
        <div>
          <p className="text-4xl mb-4">{project.icon}</p>
          <h3 className="text-2xl font-bold text-neon-blue mb-3 font-space-grotesk group-hover:glow-text transition-all">
            {project.title}
          </h3>
          <p className="text-gray-300 mb-4 font-poppins leading-relaxed">
            {project.description}
          </p>
        </div>

        {/* Tech Stack */}
        <div className="mb-6">
          <div className="flex flex-wrap gap-2 mb-4">
            {project.tech.map((tech, index) => (
              <motion.span
                key={index}
                className="px-3 py-1 text-xs font-poppins font-medium neon-border rounded-lg"
                whileHover={{ scale: 1.05 }}
              >
                {tech}
              </motion.span>
            ))}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-3">
          <motion.a
            href={project.github}
            className="flex-1 px-4 py-2 btn-neon rounded-lg text-center text-sm font-poppins font-semibold"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            GitHub
          </motion.a>
          <motion.a
            href={project.live}
            className="flex-1 px-4 py-2 btn-gradient rounded-lg text-center text-sm font-poppins font-semibold text-white"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Live Demo
          </motion.a>
        </div>
      </div>

      {/* Animated Border */}
      <motion.div
        className="absolute inset-0 rounded-2xl border-2 border-transparent opacity-0 group-hover:opacity-100"
        style={{
          borderImage: 'linear-gradient(135deg, #00d4ff, #b537f2) 1',
        }}
        initial={{ opacity: 0 }}
        whileHover={{ opacity: 1 }}
      />
    </motion.div>
  );
}
