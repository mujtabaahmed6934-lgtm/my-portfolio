'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const TYPING_TEXTS = [
  'Machine Learning Enthusiast',
  'AI Developer',
  'Freelance Web Developer',
  'Future AI Researcher',
];

export default function Hero() {
  const [currentText, setCurrentText] = useState('');
  const [textIndex, setTextIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const text = TYPING_TEXTS[textIndex];
    const typingSpeed = isDeleting ? 50 : 100;
    const delay = isDeleting ? 20 : 100;

    const timer = setTimeout(() => {
      if (!isDeleting) {
        if (charIndex < text.length) {
          setCurrentText(text.substring(0, charIndex + 1));
          setCharIndex(charIndex + 1);
        } else {
          setTimeout(() => setIsDeleting(true), 2000);
        }
      } else {
        if (charIndex > 0) {
          setCurrentText(text.substring(0, charIndex - 1));
          setCharIndex(charIndex - 1);
        } else {
          setIsDeleting(false);
          setTextIndex((textIndex + 1) % TYPING_TEXTS.length);
        }
      }
    }, isDeleting ? typingSpeed : delay);

    return () => clearTimeout(timer);
  }, [charIndex, isDeleting, textIndex]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: 'easeOut' },
    },
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center pt-20 px-4 overflow-hidden">
      {/* Animated Background Elements */}
      <motion.div
        className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br from-neon-blue to-neon-purple rounded-full opacity-10 blur-3xl"
        animate={{
          y: [0, 40, 0],
          x: [0, 40, 0],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />
      <motion.div
        className="absolute -bottom-40 -left-40 w-80 h-80 bg-gradient-to-br from-neon-purple to-neon-pink rounded-full opacity-10 blur-3xl"
        animate={{
          y: [0, -40, 0],
          x: [0, -40, 0],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />

      <motion.div
        className="relative z-10 text-center max-w-4xl"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Profile Image with Glow */}
        <motion.div
          className="mb-8 inline-block relative"
          variants={itemVariants}
          whileHover={{ scale: 1.05 }}
        >
          <div className="w-40 h-40 rounded-full bg-gradient-to-br from-neon-blue to-neon-purple p-1 animate-pulse">
            <div className="w-full h-full rounded-full bg-dark-secondary flex items-center justify-center font-space-grotesk text-5xl font-bold gradient-text">
              MA
            </div>
          </div>
          <motion.div
            className="absolute inset-0 rounded-full border-2 border-neon-blue opacity-0"
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.5, 0, 0.5],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
            }}
          />
        </motion.div>

        {/* Name */}
        <motion.h1
          className="text-5xl md:text-7xl font-bold font-space-grotesk mb-4 gradient-text"
          variants={itemVariants}
        >
          Mujtaba Ahmad
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          className="text-xl md:text-2xl text-gray-400 mb-2 font-poppins"
          variants={itemVariants}
        >
          AI Engineer | BS Artificial Intelligence Student
        </motion.p>

        {/* Typing Effect */}
        <motion.div
          className="h-12 mb-8 flex items-center justify-center"
          variants={itemVariants}
        >
          <p className="text-lg md:text-xl text-neon-blue font-poppins">
            {currentText}
            <span className="typing-effect">|</span>
          </p>
        </motion.div>

        {/* Description */}
        <motion.p
          className="text-gray-300 text-lg md:text-xl mb-8 max-w-2xl mx-auto font-poppins leading-relaxed"
          variants={itemVariants}
        >
          Passionate about AI, machine learning, and intelligent systems. Currently exploring cutting-edge technologies
          and building innovative solutions to solve real-world problems.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          className="flex flex-col sm:flex-row gap-4 justify-center mb-12"
          variants={itemVariants}
        >
          {[
            { label: 'View Projects', href: '#projects', style: 'btn-gradient' },
            { label: 'Download CV', href: '#cv', style: 'btn-neon' },
            { label: 'Contact Me', href: '#contact', style: 'btn-neon' },
          ].map((btn) => (
            <motion.a
              key={btn.label}
              href={btn.href}
              className={`${btn.style} px-8 py-3 rounded-lg font-poppins font-semibold text-center transition-all`}
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
            >
              {btn.label}
            </motion.a>
          ))}
        </motion.div>

        {/* Social Icons */}
        <motion.div
          className="flex gap-6 justify-center items-center"
          variants={itemVariants}
        >
          {[
            { icon: '🔗', label: 'GitHub', href: '#github' },
            { icon: '💼', label: 'LinkedIn', href: '#linkedin' },
            { icon: '✉️', label: 'Email', href: 'mailto:mujtaba@example.com' },
          ].map((social) => (
            <motion.a
              key={social.label}
              href={social.href}
              className="w-12 h-12 rounded-full glass flex items-center justify-center text-xl hover:text-neon-blue hover:glow-box"
              whileHover={{ scale: 1.15, y: -5 }}
              whileTap={{ scale: 0.9 }}
            >
              {social.icon}
            </motion.a>
          ))}
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <svg
            className="w-6 h-6 text-neon-blue mx-auto"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 14l-7 7m0 0l-7-7m7 7V3"
            />
          </svg>
        </motion.div>
      </motion.div>
    </section>
  );
}
