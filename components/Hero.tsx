"use client";

import React, { useRef } from 'react';
import { ArrowRight, ArrowDown, Star, Play } from 'lucide-react';
import { motion, useScroll, useTransform, useMotionValue, useSpring } from 'framer-motion';
import { useTheme } from './ThemeContext';

const Hero: React.FC = () => {
  const { isDark } = useTheme();
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const yReverse = useTransform(scrollYProgress, [0, 1], [0, -100]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.5], [1, 0.9]);
  const rotate = useTransform(scrollYProgress, [0, 1], [0, 10]);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothMouseX = useSpring(mouseX, { stiffness: 50, damping: 20 });
  const smoothMouseY = useSpring(mouseY, { stiffness: 50, damping: 20 });

  const handleMouseMove = (e: React.MouseEvent) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left - rect.width / 2) / 50;
    const y = (e.clientY - rect.top - rect.height / 2) / 50;
    mouseX.set(x);
    mouseY.set(y);
  };

  const features = [
    'Custom Design',
    'Interactive',
    'Mobile-First',
    'Ultra-Fast',
    'SEO Ready',
    'CRM Built-in',
  ];

  const textVariants = {
    hidden: { opacity: 0, y: 60 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: i * 0.1 + 0.3,
        duration: 0.8,
        ease: [0.22, 1, 0.36, 1]
      }
    })
  };

  return (
    <section 
      ref={containerRef}
      className={`relative min-h-screen flex items-center overflow-hidden transition-colors duration-300 ${
        isDark ? 'bg-[#0a0a0f]' : 'bg-white'
      }`}
      onMouseMove={handleMouseMove}
    >
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Gradient Orbs with Parallax */}
        <motion.div 
          style={{ x: smoothMouseX, y: smoothMouseY }}
          className={`absolute top-1/4 left-1/4 w-[600px] h-[600px] rounded-full blur-[120px] animate-blob ${
            isDark ? 'bg-noven-blue/20' : 'bg-noven-blue/10'
          }`}
        />
        <motion.div 
          style={{ x: useTransform(smoothMouseX, v => -v), y: useTransform(smoothMouseY, v => -v) }}
          className={`absolute bottom-1/4 right-1/4 w-[500px] h-[500px] rounded-full blur-[120px] animate-blob animation-delay-2000 ${
            isDark ? 'bg-noven-purple/20' : 'bg-noven-accent/10'
          }`}
        />
        
        {/* Parallax Floating Elements */}
        <motion.div
          style={{ y: yReverse }}
          className={`absolute top-20 right-20 w-20 h-20 rounded-full border-2 ${
            isDark ? 'border-white/10' : 'border-noven-blue/20'
          }`}
        />
        <motion.div
          style={{ y: useTransform(scrollYProgress, [0, 1], [0, 150]), rotate }}
          className={`absolute bottom-40 left-20 w-32 h-32 rounded-2xl ${
            isDark ? 'bg-noven-blue/10' : 'bg-noven-blue/5'
          }`}
        />
        <motion.div
          style={{ y: useTransform(scrollYProgress, [0, 1], [0, -80]) }}
          className={`absolute top-1/3 right-1/4 w-4 h-4 rounded-full ${
            isDark ? 'bg-noven-accent/40' : 'bg-noven-accent/30'
          }`}
        />
        <motion.div
          style={{ y: useTransform(scrollYProgress, [0, 1], [0, 120]) }}
          className={`absolute bottom-1/3 left-1/3 w-6 h-6 rounded-full ${
            isDark ? 'bg-noven-blue/40' : 'bg-noven-blue/30'
          }`}
        />
        
        {/* Grid Pattern */}
        <motion.div 
          style={{ y: useTransform(scrollYProgress, [0, 1], [0, 50]) }}
          className={`absolute inset-0 bg-[linear-gradient(rgba(67,155,214,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(67,155,214,0.03)_1px,transparent_1px)] bg-[size:60px_60px] ${
            isDark ? 'opacity-50' : 'opacity-100'
          }`} 
        />
      </div>

      <motion.div style={{ y, opacity, scale }} className="container mx-auto px-6 relative z-10 pt-32 pb-20">
        <div className="max-w-6xl mx-auto">
          {/* Main Headline - Styled like the reference */}
          <div className="text-center mb-12">
            {/* ITS NOT JUST A */}
            <div className="overflow-hidden">
              <motion.h1
                custom={0}
                variants={textVariants}
                initial="hidden"
                animate="visible"
                className={`font-header text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black uppercase tracking-[0.2em] mb-2 ${
                  isDark ? 'text-white' : 'text-noven-dark'
                }`}
              >
                ITS NOT JUST A
              </motion.h1>
            </div>
            
            {/* WEBSITE - Large with gradient */}
            <div className="overflow-hidden">
              <motion.h1
                custom={1}
                variants={textVariants}
                initial="hidden"
                animate="visible"
                className={`font-header text-6xl sm:text-7xl md:text-8xl lg:text-[9rem] font-black uppercase leading-[0.9] tracking-[0.1em] mb-2 ${
                  isDark ? 'text-white' : 'text-noven-dark'
                }`}
              >
                WEBSITE
              </motion.h1>
            </div>
            
            {/* IT YOUR */}
            <div className="overflow-hidden">
              <motion.h1
                custom={2}
                variants={textVariants}
                initial="hidden"
                animate="visible"
                className={`font-header text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black uppercase tracking-[0.2em] mb-2 ${
                  isDark ? 'text-white' : 'text-noven-dark'
                }`}
              >
                IT YOUR
              </motion.h1>
            </div>
            
            {/* ONLINE IDENTITY - Large gradient text */}
            <div className="overflow-hidden">
              <motion.h1
                custom={3}
                variants={textVariants}
                initial="hidden"
                animate="visible"
                className="font-header text-5xl sm:text-6xl md:text-7xl lg:text-[8rem] font-black uppercase leading-[0.9] tracking-[0.05em]"
              >
                <span className="gradient-text">ONLINE IDENTITY</span>
              </motion.h1>
            </div>
          </div>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.6 }}
            className={`text-base md:text-lg text-center max-w-xl mx-auto mb-10 ${
              isDark ? 'text-noven-blue' : 'text-noven-blue'
            }`}
          >
            We design, build, and elevate your online identity
          </motion.p>

          {/* Interactive Card - Similar to reference image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1, duration: 0.6 }}
            className="flex justify-center mb-16"
          >
            <motion.a
              href="#contact"
              whileHover={{ scale: 1.05, rotate: -2 }}
              whileTap={{ scale: 0.95 }}
              className="relative bg-noven-blue text-white px-8 sm:px-12 md:px-16 py-6 sm:py-8 md:py-10 rounded-2xl shadow-xl shadow-noven-blue/30"
            >
              <p className="font-mono text-base sm:text-lg md:text-xl tracking-[0.2em] sm:tracking-[0.3em] leading-relaxed text-center">
                lets build your<br/>
                identity
              </p>
              {/* Animated Click here labels orbiting around the box */}
              <motion.span 
                animate={{ 
                  x: [0, 20, 0, -20, 0],
                  y: [0, -5, 0, -5, 0],
                }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className={`absolute -top-8 left-1/2 -translate-x-1/2 text-xs font-mono whitespace-nowrap ${isDark ? 'text-gray-400' : 'text-noven-gray'}`}
              >
                click here ↓
              </motion.span>
              <motion.span 
                animate={{ 
                  y: [0, 20, 0, -20, 0],
                  x: [0, 5, 0, 5, 0],
                }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                className={`absolute -left-16 sm:-left-20 top-1/2 -translate-y-1/2 text-xs font-mono whitespace-nowrap ${isDark ? 'text-gray-400' : 'text-noven-gray'}`}
              >
                click here →
              </motion.span>
              <motion.span 
                animate={{ 
                  y: [0, -20, 0, 20, 0],
                  x: [0, -5, 0, -5, 0],
                }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 2 }}
                className={`absolute -right-16 sm:-right-20 top-1/2 -translate-y-1/2 text-xs font-mono whitespace-nowrap ${isDark ? 'text-gray-400' : 'text-noven-gray'}`}
              >
                ← click here
              </motion.span>
              <motion.span 
                animate={{ 
                  x: [0, -20, 0, 20, 0],
                  y: [0, 5, 0, 5, 0],
                }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 3 }}
                className={`absolute -bottom-8 left-1/2 -translate-x-1/2 text-xs font-mono whitespace-nowrap ${isDark ? 'text-gray-400' : 'text-noven-gray'}`}
              >
                ↑ click here
              </motion.span>
            </motion.a>
          </motion.div>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2, duration: 0.6 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16"
          >
            <motion.a
              href="#contact"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className={`group relative overflow-hidden px-10 py-5 rounded-full font-bold text-lg flex items-center gap-3 transition-shadow ${
                isDark 
                  ? 'bg-white text-noven-dark hover:shadow-[0_0_40px_rgba(67,155,214,0.3)]' 
                  : 'bg-noven-blue text-white hover:shadow-[0_0_40px_rgba(67,155,214,0.3)]'
              }`}
            >
              <span className="relative z-10">Start Your Project</span>
              <ArrowRight className="group-hover:translate-x-1 transition-transform relative z-10" />
            </motion.a>
            <motion.a
              href="#portfolio"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className={`group flex items-center gap-3 px-8 py-5 rounded-full transition-all ${
                isDark 
                  ? 'text-gray-300 hover:text-white border border-white/20 hover:border-white/40' 
                  : 'text-noven-dark hover:text-noven-blue border border-noven-dark/20 hover:border-noven-blue/40'
              }`}
            >
              <div className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors ${
                isDark 
                  ? 'bg-white/10 group-hover:bg-white/20' 
                  : 'bg-noven-dark/5 group-hover:bg-noven-blue/10'
              }`}>
                <Play size={16} className="ml-0.5" />
              </div>
              <span className="font-medium">View Our Work</span>
            </motion.a>
          </motion.div>

          {/* Features Marquee */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2, duration: 0.6 }}
            className="relative overflow-hidden py-6"
          >
            <div className={`absolute left-0 top-0 bottom-0 w-20 z-10 ${
              isDark 
                ? 'bg-gradient-to-r from-noven-dark to-transparent' 
                : 'bg-gradient-to-r from-white to-transparent'
            }`} />
            <div className={`absolute right-0 top-0 bottom-0 w-20 z-10 ${
              isDark 
                ? 'bg-gradient-to-l from-noven-dark to-transparent' 
                : 'bg-gradient-to-l from-white to-transparent'
            }`} />
            <div className="flex animate-marquee">
              {[...features, ...features, ...features].map((feature, i) => (
                <div key={i} className="flex items-center gap-8 px-8 whitespace-nowrap">
                  <span className={`text-sm font-mono uppercase tracking-widest ${
                    isDark ? 'text-gray-500' : 'text-noven-gray/60'
                  }`}>{feature}</span>
                  <Star size={12} className="text-noven-blue" fill="currentColor" />
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.4, duration: 0.6 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4"
        >
          <span className={`text-xs font-mono uppercase tracking-widest ${
            isDark ? 'text-gray-500' : 'text-noven-gray/60'
          }`}>Scroll to explore</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className={`w-6 h-10 rounded-full border-2 flex items-start justify-center p-2 ${
              isDark ? 'border-white/20' : 'border-noven-dark/20'
            }`}
          >
            <motion.div className="w-1 h-2 bg-noven-blue rounded-full" />
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Hero;