'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { useScrollReveal } from '@/hooks/useAnimations';

export default function Contact() {
  const ref = useScrollReveal();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate form submission
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
      setFormData({ name: '', email: '', message: '' });
      setTimeout(() => setSubmitted(false), 3000);
    }, 1000);
  };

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
    <section id="contact" ref={ref} className="relative py-20 px-4 sm:px-6 lg:px-8">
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
              Get In Touch
            </h2>
            <p className="text-gray-300 font-poppins mb-4">
              Have a project or want to chat? Feel free to reach out!
            </p>
            <div className="w-20 h-1 bg-gradient-to-r from-neon-blue to-neon-purple mx-auto" />
          </motion.div>

          {/* Contact Container */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Contact Info */}
            <motion.div
              className="space-y-6"
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              {[
                {
                  icon: '📧',
                  label: 'Email',
                  value: 'mujtaba@example.com',
                  href: 'mailto:mujtaba@example.com',
                },
                {
                  icon: '🔗',
                  label: 'GitHub',
                  value: 'github.com/mujtaba',
                  href: '#github',
                },
                {
                  icon: '💼',
                  label: 'LinkedIn',
                  value: 'linkedin.com/in/mujtaba',
                  href: '#linkedin',
                },
              ].map((contact, index) => (
                <motion.a
                  key={index}
                  href={contact.href}
                  className="glass rounded-lg p-4 flex items-start gap-4 card-hover group"
                  variants={itemVariants}
                  whileHover={{ x: 10 }}
                >
                  <span className="text-3xl mt-2">{contact.icon}</span>
                  <div>
                    <p className="text-gray-400 font-poppins text-sm">{contact.label}</p>
                    <p className="text-neon-blue font-space-grotesk font-semibold group-hover:glow-text transition-all">
                      {contact.value}
                    </p>
                  </div>
                </motion.a>
              ))}
            </motion.div>

            {/* Contact Form */}
            <motion.form
              onSubmit={handleSubmit}
              className="glass rounded-2xl p-8 space-y-4"
              variants={itemVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              {/* Name Input */}
              <motion.div variants={itemVariants}>
                <label className="block text-sm font-poppins font-semibold mb-2 text-gray-300">
                  Name
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-lg bg-dark-secondary text-white font-poppins border-2 border-transparent focus:border-neon-blue focus:outline-none transition-colors"
                  placeholder="Your name"
                />
              </motion.div>

              {/* Email Input */}
              <motion.div variants={itemVariants}>
                <label className="block text-sm font-poppins font-semibold mb-2 text-gray-300">
                  Email
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-lg bg-dark-secondary text-white font-poppins border-2 border-transparent focus:border-neon-blue focus:outline-none transition-colors"
                  placeholder="your@email.com"
                />
              </motion.div>

              {/* Message Input */}
              <motion.div variants={itemVariants}>
                <label className="block text-sm font-poppins font-semibold mb-2 text-gray-300">
                  Message
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={4}
                  className="w-full px-4 py-3 rounded-lg bg-dark-secondary text-white font-poppins border-2 border-transparent focus:border-neon-blue focus:outline-none transition-colors resize-none"
                  placeholder="Your message..."
                />
              </motion.div>

              {/* Submit Button */}
              <motion.button
                type="submit"
                disabled={isSubmitting}
                className="w-full btn-gradient px-6 py-3 rounded-lg font-poppins font-semibold text-white disabled:opacity-50"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                {isSubmitting ? (
                  <motion.span
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity }}
                  >
                    Sending...
                  </motion.span>
                ) : (
                  'Send Message'
                )}
              </motion.button>

              {/* Success Message */}
              {submitted && (
                <motion.div
                  className="p-4 rounded-lg bg-green-500/20 border-2 border-green-500 text-green-300 text-center font-poppins"
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                >
                  Message sent successfully! 🎉
                </motion.div>
              )}
            </motion.form>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
