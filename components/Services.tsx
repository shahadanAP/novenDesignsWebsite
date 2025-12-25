"use client";

import React, { useState, useRef, useEffect } from 'react';
import { ArrowUpRight, Star, ChevronRight, ChevronDown } from 'lucide-react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { useTheme } from './ThemeContext';
import Link from 'next/link';

interface ServiceCardProps {
  icon: string;
  title: string;
  description: string;
  features: string[];
  index: number;
  isActive: boolean;
  onHover: () => void;
  onToggle: () => void;
  isMobile: boolean;
}

const ServiceCard: React.FC<ServiceCardProps> = ({ icon, title, description, features, index, isActive, onHover, onToggle, isMobile }) => {
  const { isDark } = useTheme();
  
  const handleClick = () => {
    if (isMobile) {
      onToggle();
    }
  };
  
  return (
    <motion.div 
      onMouseEnter={!isMobile ? onHover : undefined}
      onClick={handleClick}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className={`relative group cursor-pointer rounded-3xl transition-all duration-500 overflow-hidden ${
        isActive 
          ? isDark ? 'bg-white text-noven-dark' : 'bg-noven-blue text-white'
          : isDark ? 'bg-white/5 text-white hover:bg-white/10' : 'bg-white text-noven-dark hover:shadow-xl border border-gray-100'
      }`}
    >
      <div className="p-6 sm:p-8 md:p-10 relative z-10">
        {/* Icon and Title Row for Mobile */}
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-4 sm:block">
            {/* Icon */}
            <div className={`w-12 h-12 sm:w-16 sm:h-16 rounded-xl sm:rounded-2xl flex items-center justify-center sm:mb-8 transition-all duration-500 overflow-hidden flex-shrink-0 ${
              isActive 
                ? isDark ? 'bg-noven-blue' : 'bg-white/20'
                : isDark ? 'bg-white/10' : 'bg-noven-blue/10'
            }`}>
              <img src={icon} alt={title} className="w-7 h-7 sm:w-10 sm:h-10 object-contain" />
            </div>
            
            {/* Title - Mobile inline */}
            <h3 className={`font-header text-lg sm:hidden font-bold leading-tight ${
              isActive && !isDark ? 'text-white' : ''
            }`}>
              {title}
            </h3>
          </div>
          
          {/* Mobile Dropdown Indicator */}
          <div className={`sm:hidden w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300 flex-shrink-0 ${
            isActive 
              ? isDark ? 'bg-noven-dark text-white' : 'bg-white text-noven-blue'
              : isDark ? 'bg-white/10 text-white' : 'bg-noven-dark/5 text-noven-dark'
          }`}>
            <ChevronDown size={18} className={`transition-transform duration-300 ${isActive ? 'rotate-180' : ''}`} />
          </div>
          
          {/* Desktop Arrow */}
          <div className={`hidden sm:flex absolute top-8 right-8 w-10 h-10 rounded-full items-center justify-center transition-all duration-300 ${
            isActive 
              ? isDark ? 'bg-noven-dark text-white rotate-0' : 'bg-white text-noven-blue rotate-0'
              : isDark ? 'bg-white/10 text-white -rotate-45 group-hover:rotate-0' : 'bg-noven-dark/5 text-noven-dark -rotate-45 group-hover:rotate-0'
          }`}>
            <ArrowUpRight size={18} />
          </div>
        </div>
        
        {/* Title - Desktop */}
        <h3 className={`hidden sm:block font-header text-2xl md:text-3xl font-bold mb-4 leading-tight ${
          isActive && !isDark ? 'text-white' : ''
        }`}>
          {title}
        </h3>
        
        {/* Description */}
        <p className={`mt-4 sm:mt-0 mb-4 sm:mb-6 text-sm sm:text-base leading-relaxed transition-colors ${
          isActive 
            ? isDark ? 'text-gray-600' : 'text-white/80'
            : isDark ? 'text-gray-400' : 'text-noven-gray'
        }`}>
          {description}
        </p>
        
        {/* Features - Animated dropdown */}
        <AnimatePresence>
          {isActive && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="overflow-hidden"
            >
              <div className="space-y-2 sm:space-y-3 pt-2 sm:pt-0">
                {features.map((feature, i) => (
                  <motion.div 
                    key={i} 
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.1 }}
                    className={`flex items-center gap-2 sm:gap-3 text-xs sm:text-sm ${
                      isActive && !isDark ? 'text-white/80' : 'text-gray-500'
                    }`}
                  >
                    <div className={`w-4 h-4 sm:w-5 sm:h-5 rounded-full flex items-center justify-center flex-shrink-0 ${
                      isActive && !isDark ? 'bg-white/20' : 'bg-noven-accent/20'
                    }`}>
                      <ChevronRight size={10} className={isActive && !isDark ? 'text-white' : 'text-noven-accent'} />
                    </div>
                    {feature}
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
};

const Services: React.FC = () => {
  const [activeService, setActiveService] = useState<number | null>(0);
  const [isMobile, setIsMobile] = useState(false);
  const { isDark } = useTheme();

  // Detect mobile on mount and resize
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 640);
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    
    // On mobile, start with no card expanded
    if (window.innerWidth < 640) {
      setActiveService(null);
    }
    
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const handleToggle = (index: number) => {
    setActiveService(prev => prev === index ? null : index);
  };

  const services = [
    {
      icon: "/Assets/customeWesbiteLogo.svg",
      title: "Unique Custom Design",
      description: "No templates. Every pixel is crafted specifically for your brand identity and business goals.",
      features: ["Brand-aligned visuals", "User experience focused", "Conversion optimized layouts"]
    },
    {
      icon: "/Assets/brandIdentityLogo.svg",
      title: "Brand Identity Integration",
      description: "We ensure your website aligns flawlessly with your logo, colors, and brand voice.",
      features: ["Logo integration", "Color palette consistency", "Typography alignment"]
    },
    {
      icon: "/Assets/mobileOptimizationLogo.svg",
      title: "100% Mobile Friendly",
      description: "Flawless experience across all devices. Your site adapts perfectly to any screen size.",
      features: ["Responsive layouts", "Touch-optimized", "Cross-browser tested"]
    },
    {
      icon: "/Assets/SEOLogo.svg",
      title: "SEO Optimized",
      description: "Built from the ground up to rank. We implement best practices for maximum visibility.",
      features: ["Technical SEO", "Schema markup", "Meta optimization"]
    },
    {
      icon: "/Assets/affordability.svg",
      title: "Affordable Excellence",
      description: "Premium quality at competitive rates. High-end design doesn't have to break the bank.",
      features: ["Transparent pricing", "Flexible packages", "No hidden costs"]
    },
    {
      icon: "/Assets/easyToManageLogo.svg",
      title: "Easy to Manage",
      description: "Update your content with confidence using intuitive admin tools. No coding required.",
      features: ["Visual editor", "Content scheduling", "Media management"]
    }
  ];

  const marqueeFeatures = [
    "CUSTOM DESIGN",
    "INTERACTIVE",
    "MOBILE FRIENDLY",
    "ULTRA-FAST",
    "SEO OPTIMIZED",
    "CRO FOCUSED",
    "BUILT-IN CRM",
    "EASY MANAGEMENT"
  ];

  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"]
  });
  
  const parallaxY = useTransform(scrollYProgress, [0, 1], [100, -100]);
  const parallaxY2 = useTransform(scrollYProgress, [0, 1], [50, -50]);

  return (
    <section ref={sectionRef} id="services" className={`py-16 sm:py-24 md:py-32 relative overflow-hidden transition-colors duration-300 ${
      isDark ? 'bg-[#0a0a0f]' : 'bg-noven-light'
    }`}>
      {/* Background Elements */}
      <div className={`absolute top-0 left-0 w-full h-px ${
        isDark ? 'bg-gradient-to-r from-transparent via-white/10 to-transparent' : 'bg-gradient-to-r from-transparent via-noven-blue/10 to-transparent'
      }`} />
      
      {/* Parallax Floating Elements */}
      <motion.div 
        style={{ y: parallaxY }}
        className={`absolute top-1/2 -right-40 w-[600px] h-[600px] rounded-full blur-[150px] pointer-events-none ${
          isDark ? 'bg-noven-purple/10' : 'bg-noven-blue/5'
        }`} 
      />
      <motion.div 
        style={{ y: parallaxY2 }}
        className={`absolute top-1/4 -left-20 w-16 h-16 rounded-full border-2 hidden sm:block ${
          isDark ? 'border-white/10' : 'border-noven-blue/20'
        }`} 
      />
      <motion.div 
        style={{ y: useTransform(scrollYProgress, [0, 1], [-30, 80]) }}
        className={`absolute bottom-1/4 right-20 w-8 h-8 rounded-lg rotate-45 hidden sm:block ${
          isDark ? 'bg-noven-blue/20' : 'bg-noven-blue/10'
        }`} 
      />
      
      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        {/* Header */}
        <div className="max-w-4xl mb-12 sm:mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-center gap-3 sm:gap-4 mb-4 sm:mb-6"
          >
            <div className="w-8 sm:w-12 h-px bg-noven-blue" />
            <span className="text-noven-blue font-mono text-xs sm:text-sm tracking-widest uppercase">What You Get</span>
          </motion.div>
          
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className={`font-header text-3xl sm:text-5xl md:text-7xl font-black uppercase leading-[0.95] sm:leading-[0.9] mb-4 sm:mb-8 ${
              isDark ? 'text-white' : 'text-noven-dark'
            }`}
          >
            Website <span className={`text-stroke ${isDark ? 'text-white/20' : 'text-noven-dark/20'}`}>Design</span><br/>
            That <span className="gradient-text">Stands Out</span>
          </motion.h2>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className={`text-base sm:text-xl max-w-2xl leading-relaxed ${
              isDark ? 'text-gray-400' : 'text-noven-gray'
            }`}
          >
            We don't just design pages — we engineer digital experiences that drive measurable business growth and leave lasting impressions.
          </motion.p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mb-16 sm:mb-20">
          {services.map((service, index) => (
            <ServiceCard 
              key={index} 
              {...service} 
              index={index}
              isActive={activeService === index}
              onHover={() => setActiveService(index)}
              onToggle={() => handleToggle(index)}
              isMobile={isMobile}
            />
          ))}
        </div>

        {/* Feature Marquee - Hidden on small mobile for cleaner look */}
        <div className="relative overflow-hidden py-6 sm:py-10 hidden sm:block">
          <div className={`absolute left-0 top-0 bottom-0 w-20 sm:w-40 z-10 ${
            isDark ? 'bg-gradient-to-r from-[#0a0a0f] to-transparent' : 'bg-gradient-to-r from-noven-light to-transparent'
          }`} />
          <div className={`absolute right-0 top-0 bottom-0 w-20 sm:w-40 z-10 ${
            isDark ? 'bg-gradient-to-l from-[#0a0a0f] to-transparent' : 'bg-gradient-to-l from-noven-light to-transparent'
          }`} />
          
          <div className="flex animate-marquee">
            {[...marqueeFeatures, ...marqueeFeatures].map((feature, i) => (
              <div key={i} className="flex items-center gap-6 sm:gap-12 px-6 sm:px-12 whitespace-nowrap group">
                <span className={`text-2xl sm:text-4xl md:text-6xl font-header font-black uppercase tracking-tighter transition-all duration-300 cursor-pointer ${
                  isDark 
                    ? 'text-white/10 hover:text-noven-blue hover:scale-105' 
                    : 'text-noven-dark/10 hover:text-noven-blue hover:scale-105'
                }`}>
                  {feature}
                </span>
                <Star size={20} className="text-noven-blue sm:w-6 sm:h-6" fill="currentColor" />
              </div>
            ))}
          </div>
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className={`flex flex-col md:flex-row items-center justify-between gap-6 sm:gap-8 pt-10 sm:pt-16 border-t ${
            isDark ? 'border-white/10' : 'border-noven-dark/10'
          }`}
        >
          <div className="text-center md:text-left">
            <p className={`text-sm sm:text-base ${isDark ? 'text-gray-400 mb-2' : 'text-noven-gray mb-2'}`}>Ready to stand out from the competition?</p>
            <h3 className={`text-xl sm:text-2xl font-header font-bold ${isDark ? 'text-white' : 'text-noven-dark'}`}>
              Let's build something amazing together.
            </h3>
          </div>
          <Link href="/pricing">
            <motion.div
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className={`flex items-center gap-2 sm:gap-3 px-6 sm:px-8 py-3 sm:py-4 rounded-full font-bold text-sm sm:text-base transition-colors cursor-pointer ${
                isDark 
                  ? 'bg-white text-noven-dark hover:bg-noven-blue hover:text-white' 
                  : 'bg-noven-blue text-white hover:bg-noven-dark'
              }`}
            >
              View Pricing
              <ArrowUpRight size={16} className="sm:w-[18px] sm:h-[18px]" />
            </motion.div>
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default Services;