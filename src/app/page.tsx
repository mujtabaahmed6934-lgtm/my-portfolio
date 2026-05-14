'use client';

import { AnimatePresence } from 'framer-motion';
import LoadingScreen from '@/components/LoadingScreen';
import ParticleBackground from '@/components/ParticleBackground';
import AnimatedCursor from '@/components/AnimatedCursor';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Skills from '@/components/Skills';
import Projects from '@/components/Projects';
import Experience from '@/components/Experience';
import Education from '@/components/Education';
import Certifications from '@/components/Certifications';
import Languages from '@/components/Languages';
import Interests from '@/components/Interests';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <AnimatePresence>
      <LoadingScreen />
      <main className="relative overflow-hidden bg-dark">
        {/* Particle Background */}
        <ParticleBackground />

        {/* Animated Cursor */}
        <AnimatedCursor />

        {/* Navigation */}
        <Navbar />

        {/* Content */}
        <div className="relative z-10">
          {/* Hero Section */}
          <Hero />

          {/* About Section */}
          <About />

          {/* Skills Section */}
          <Skills />

          {/* Projects Section */}
          <Projects />

          {/* Experience Section */}
          <Experience />

          {/* Education Section */}
          <Education />

          {/* Certifications Section */}
          <Certifications />

          {/* Languages Section */}
          <Languages />

          {/* Interests Section */}
          <Interests />

          {/* Contact Section */}
          <Contact />

          {/* Footer */}
          <Footer />
        </div>
      </main>
    </AnimatePresence>
  );
}
