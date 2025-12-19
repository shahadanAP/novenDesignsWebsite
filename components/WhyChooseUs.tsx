"use client";

import React, { useRef } from 'react';
import { PenTool, DollarSign, ShieldCheck, Smartphone, Search, Users, Check, ArrowRight } from 'lucide-react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useTheme } from './ThemeContext';

const WhyChooseUs: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const processRef = useRef<HTMLDivElement>(null);
  const { isDark } = useTheme();
  
  // Scroll progress for the process section specifically
  const { scrollYProgress } = useScroll({
    target: processRef,
    offset: ["start center", "end center"]
  });

  // Ball vertical position - moves down as you scroll
  const ballY = useTransform(scrollYProgress, [0, 1], ['5%', '90%']);
  
  // Ball horizontal position - oscillates left to right
  const ballX = useTransform(
    scrollYProgress, 
    [0, 0.2, 0.4, 0.6, 0.8, 1], 
    ['10%', '90%', '10%', '90%', '10%', '90%']
  );

  const processSteps = [
    {
      number: "1",
      weAction: "submit sitemap + wireframe",
      youAction: "approve sitemap + wireframe",
    },
    {
      number: "2", 
      weAction: "design homepage",
      youAction: "review + feedback",
    },
    {
      number: "3",
      weAction: "revise + design inner pages",
      youAction: "approve design",
    },
    {
      number: "4",
      weAction: "develop website",
      youAction: "review website",
    },
    {
      number: "5",
      weAction: "launch!",
      youAction: "celebrate 🎉",
    }
  ];

  const features = [
    {
      icon: PenTool,
      title: "Unique Custom Design",
      desc: "No templates. Every pixel is crafted specifically for your brand identity and business goals."
    },
    {
      icon: ShieldCheck,
      title: "Brand Identity Integration",
      desc: "We ensure your website aligns flawlessly with your logo, colors, and brand voice."
    },
    {
      icon: Smartphone,
      title: "100% Mobile Friendly",
      desc: "Flawless experience across all devices. Your site adapts perfectly to any screen size."
    },
    {
      icon: Search,
      title: "SEO Optimized",
      desc: "Built from the ground up to rank. We implement best practices for maximum visibility."
    },
    {
      icon: DollarSign,
      title: "Affordable Excellence",
      desc: "Premium quality at competitive rates. High-end design doesn't have to break the bank."
    },
    {
      icon: Users,
      title: "Easy to Manage",
      desc: "Update your content with confidence using intuitive admin tools. No coding required."
    }
  ];

  // Parallax transforms
  const parallaxY1 = useTransform(scrollYProgress, [0, 1], [0, -150]);
  const parallaxY2 = useTransform(scrollYProgress, [0, 1], [0, 100]);
  const parallaxY3 = useTransform(scrollYProgress, [0, 1], [50, -80]);
  const parallaxRotate = useTransform(scrollYProgress, [0, 1], [0, 45]);

  return (
    <section ref={containerRef} className={`py-24 md:py-32 overflow-hidden relative transition-colors duration-300 ${
      isDark ? 'bg-[#0a0a0f]' : 'bg-white'
    }`} id="why-us">
      {/* Background Gradient */}
      <div className={`absolute inset-0 ${
        isDark 
          ? 'bg-gradient-to-b from-[#12121a] via-[#0a0a0f] to-[#0a0a0f]'
          : 'bg-gradient-to-b from-gray-50 via-white to-white'
      }`} />
      
      {/* Parallax Floating Elements */}
      <motion.div 
        style={{ y: parallaxY1 }}
        className={`absolute top-40 -right-20 w-60 h-60 rounded-full border-2 pointer-events-none ${
          isDark ? 'border-noven-blue/10' : 'border-noven-blue/20'
        }`}
      />
      <motion.div 
        style={{ y: parallaxY2, rotate: parallaxRotate }}
        className={`absolute top-1/3 -left-10 w-32 h-32 rounded-3xl pointer-events-none ${
          isDark ? 'bg-noven-blue/10' : 'bg-noven-blue/5'
        }`}
      />
      <motion.div 
        style={{ y: parallaxY3 }}
        className={`absolute bottom-1/4 right-1/4 w-8 h-8 rounded-full pointer-events-none ${
          isDark ? 'bg-noven-accent/30' : 'bg-noven-accent/20'
        }`}
      />
      <motion.div 
        style={{ y: useTransform(scrollYProgress, [0, 1], [-30, 80]) }}
        className={`absolute top-1/2 left-1/4 w-4 h-4 rounded-full pointer-events-none ${
          isDark ? 'bg-noven-blue/40' : 'bg-noven-blue/30'
        }`}
      />
      <motion.div 
        style={{ y: useTransform(scrollYProgress, [0, 1], [0, -60]), rotate: useTransform(scrollYProgress, [0, 1], [0, -30]) }}
        className={`absolute bottom-40 right-20 w-20 h-20 rounded-2xl border-2 pointer-events-none ${
          isDark ? 'border-white/5' : 'border-noven-dark/10'
        }`}
      />
      
      <div className="container mx-auto px-6 relative z-10">
        {/* Our Process Section */}
        <div className="mb-32">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-center gap-4 mb-6"
          >
            <div className="w-12 h-px bg-noven-blue" />
            <span className="text-noven-blue font-mono text-sm tracking-widest uppercase">Our Process</span>
          </motion.div>
          
          {/* Large OUR PROCESS Text */}
          <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-8 mb-16">
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className={`font-header text-6xl md:text-8xl lg:text-9xl font-black uppercase leading-[0.85] ${
                isDark ? 'text-white' : 'text-noven-dark'
              }`}
            >
              OUR<br/>PRO<br/>CESS
            </motion.h2>
            
            {/* What to expect button */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="md:mt-8"
            >
              <a href="#contact" className="inline-flex items-center gap-2 bg-noven-blue text-white px-8 py-4 rounded-lg font-medium hover:bg-noven-dark transition-colors">
                what to expect?
              </a>
            </motion.div>
          </div>

          {/* Ping Pong Process */}
          <div 
            ref={processRef}
            className={`relative rounded-3xl overflow-hidden py-8 px-4 md:px-8 ${
              isDark ? 'bg-[#16161f]' : 'bg-gray-100'
            }`}
          >
            {/* YOU / WE Labels */}
            <div className="flex justify-between px-4 md:px-12 mb-4">
              <div className="bg-noven-accent text-noven-dark font-bold py-3 px-6 md:px-8 rounded-full text-xs md:text-sm uppercase tracking-wider">
                YOU
              </div>
              <div className={`font-bold py-3 px-6 md:px-8 rounded-full text-xs md:text-sm uppercase tracking-wider ${
                isDark ? 'bg-white text-noven-dark' : 'bg-white text-noven-dark shadow-sm'
              }`}>
                WE
              </div>
            </div>

            {/* Tic-Tac-Toe Grid with Bouncing Ball */}
            <div className="relative min-h-[500px] md:min-h-[600px]">
              {/* The bouncing ball that follows scroll */}
              <motion.div
                className="absolute w-8 h-8 md:w-10 md:h-10 rounded-full bg-noven-blue z-20 shadow-lg shadow-noven-blue/50 pointer-events-none"
                style={{
                  top: ballY,
                  left: ballX,
                  x: '-50%',
                  y: '-50%',
                }}
              />
              
              {/* Zigzag dashed path */}
              <svg className="absolute inset-0 w-full h-full pointer-events-none" preserveAspectRatio="none" viewBox="0 0 100 100">
                <path
                  d="M 10 10 L 90 26 L 10 42 L 90 58 L 10 74 L 90 90"
                  fill="none"
                  stroke={isDark ? "rgba(67, 155, 214, 0.3)" : "rgba(67, 155, 214, 0.25)"}
                  strokeWidth="0.5"
                  strokeDasharray="2 2"
                />
              </svg>

              {/* Process Steps */}
              {processSteps.map((step, index) => {
                const isClientSide = index % 2 === 0; // Alternates: YOU (left), WE (right)
                const topPosition = `${10 + index * 16}%`; // Spread steps vertically
                
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: isClientSide ? -30 : 30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-50px" }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="absolute w-full"
                    style={{ top: topPosition }}
                  >
                    <div className={`flex items-center ${isClientSide ? 'justify-start' : 'justify-end'}`}>
                      <div className={`flex items-center gap-3 md:gap-4 ${isClientSide ? 'flex-row pl-4 md:pl-8' : 'flex-row-reverse pr-4 md:pr-8'}`}>
                        {/* Step Number */}
                        <span className={`text-5xl md:text-7xl lg:text-8xl font-header font-black ${
                          isDark ? 'text-white/10' : 'text-noven-dark/10'
                        }`}>
                          {step.number}
                        </span>
                        
                        {/* Dot indicator */}
                        <div className={`w-4 h-4 md:w-5 md:h-5 rounded-full flex-shrink-0 ${
                          isClientSide 
                            ? 'bg-noven-accent' 
                            : isDark ? 'bg-white' : 'bg-noven-dark'
                        }`} />
                        
                        {/* Action text */}
                        <div className={`max-w-[150px] md:max-w-[200px] ${isClientSide ? 'text-left' : 'text-right'}`}>
                          <p className={`text-sm md:text-base lg:text-lg font-medium leading-tight ${
                            isDark ? 'text-white' : 'text-noven-dark'
                          }`}>
                            {isClientSide ? step.youAction : step.weAction}
                          </p>
                        </div>
                      </div>
                    </div>
                    
                    {/* Secondary action on opposite side */}
                    <div className={`absolute top-0 ${isClientSide ? 'right-4 md:right-8' : 'left-4 md:left-8'}`}>
                      <p className={`text-xs md:text-sm ${
                        isDark ? 'text-gray-600' : 'text-gray-400'
                      } ${isClientSide ? 'text-right' : 'text-left'}`}>
                        {isClientSide ? step.weAction : step.youAction}
                      </p>
                    </div>
                  </motion.div>
                );
              })}

              {/* Center vertical line */}
              <div className={`absolute left-1/2 top-0 bottom-0 w-px transform -translate-x-1/2 ${
                isDark ? 'bg-white/10' : 'bg-gray-200'
              }`} />
            </div>
          </div>
        </div>

        {/* Why Choose Us Section */}
        <div className="flex flex-col lg:flex-row gap-16 lg:gap-24">
          {/* Left Side - Sticky Header */}
          <div className="lg:w-2/5">
            <div className="lg:sticky lg:top-32">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="flex items-center gap-4 mb-6"
              >
                <div className="w-12 h-px bg-noven-blue" />
                <span className="text-noven-blue font-mono text-sm tracking-widest uppercase">Why Us</span>
              </motion.div>
              
              <motion.h2
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className={`font-header text-5xl md:text-6xl font-black uppercase leading-[0.9] mb-8 ${
                  isDark ? 'text-white' : 'text-noven-dark'
                }`}
              >
                Why Choose<br/>
                <span className="gradient-text">Noven?</span>
              </motion.h2>

              {/* Guarantee Box */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className={`gradient-border rounded-2xl p-8 ${
                  isDark ? 'bg-noven-dark' : 'bg-white'
                }`}
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-full bg-noven-accent/20 flex items-center justify-center">
                    <Check size={18} className="text-noven-accent" />
                  </div>
                  <span className="text-noven-accent font-mono text-sm">100% GUARANTEE</span>
                </div>
                <h3 className={`text-2xl font-header font-bold mb-4 ${
                  isDark ? 'text-white' : 'text-noven-dark'
                }`}>
                  Risk-free, love it or money back.
                </h3>
                <p className={`leading-relaxed ${
                  isDark ? 'text-gray-400' : 'text-noven-gray'
                }`}>
                  We're so confident in our work that we offer a full refund if you're not completely satisfied with the initial design concepts.
                </p>
              </motion.div>

              {/* CTA */}
              <motion.a
                href="#contact"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className={`inline-flex items-center gap-3 mt-8 px-8 py-4 rounded-full font-bold transition-colors ${
                  isDark 
                    ? 'bg-white text-noven-dark hover:bg-noven-blue hover:text-white'
                    : 'bg-noven-blue text-white hover:bg-noven-dark'
                }`}
              >
                Start Your Project
                <ArrowRight size={18} />
              </motion.a>
            </div>
          </div>

          {/* Right Side - Features Grid */}
          <div className="lg:w-3/5">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {features.map((feature, index) => {
                const Icon = feature.icon;
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    whileHover={{ scale: 1.03, y: -8 }}
                    className={`group relative rounded-2xl p-8 transition-all duration-300 border cursor-pointer overflow-hidden ${
                      isDark 
                        ? 'bg-[#16161f] hover:bg-noven-blue border-white/5 hover:border-noven-blue'
                        : 'bg-white hover:bg-noven-blue border-gray-100 hover:border-noven-blue hover:shadow-2xl hover:shadow-noven-blue/20'
                    }`}
                  >
                    {/* Icon - Extra Extra Large */}
                    <div className={`w-24 h-24 rounded-2xl flex items-center justify-center mb-6 transition-all duration-300 ${
                      isDark 
                        ? 'bg-noven-blue/20 group-hover:bg-white/20'
                        : 'bg-noven-blue/10 group-hover:bg-white/20'
                    }`}>
                      <Icon size={48} strokeWidth={1.5} className={`transition-colors duration-300 ${
                        isDark 
                          ? 'text-noven-blue group-hover:text-white'
                          : 'text-noven-blue group-hover:text-white'
                      }`} />
                    </div>
                    
                    {/* Content */}
                    <h3 className={`font-header text-xl font-bold mb-3 transition-colors duration-300 ${
                      isDark 
                        ? 'text-white group-hover:text-white'
                        : 'text-noven-dark group-hover:text-white'
                    }`}>
                      {feature.title}
                    </h3>
                    <p className={`text-sm leading-relaxed transition-colors duration-300 ${
                      isDark 
                        ? 'text-gray-400 group-hover:text-white/80'
                        : 'text-noven-gray group-hover:text-white/80'
                    }`}>
                      {feature.desc}
                    </p>

                    {/* Hover Arrow */}
                    <div className={`absolute top-6 right-6 w-12 h-12 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 bg-white/20`}>
                      <ArrowRight size={20} className="text-white" />
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;