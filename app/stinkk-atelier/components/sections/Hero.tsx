import React from 'react';
import { motion } from 'framer-motion';

const Hero = () => {
  return (
    <section className="hero">
      <motion.div
        className="hero-content"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <h1 className="hero-title">NOT MADE TO FIT IN.</h1>
        <p className="hero-subtitle">Luxury Streetwear. Crafted for those who create their own standard.</p>
        <a href="/projects" className="btn-enter">ENTER THE ATELIER</a>
      </motion.div>
      <motion.div
        className="hero-image"
        initial={{ scale: 1.1 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1 }}
      >
        <img src="/images/hero-image.jpg" alt="Cinematic Lifestyle" />
      </motion.div>
    </section>
  );
};

export default Hero;