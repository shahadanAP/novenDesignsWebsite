"use client";

import React, { useRef, useState, useEffect } from 'react';
import { Check, ArrowRight, Sparkles, PartyPopper, Zap, Trophy, Clock, Heart, Shield, Star, TrendingUp, Award } from 'lucide-react';
import { motion, useScroll, useTransform, useMotionValueEvent } from 'framer-motion';
import { useTheme } from './ThemeContext';

const WhyChooseUs: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const processRef = useRef<HTMLDivElement>(null);
  const { isDark } = useTheme();
  const [showCelebration, setShowCelebration] = useState(false);
  
  // Scroll progress for the process section specifically
  const { scrollYProgress } = useScroll({
    target: processRef,
    offset: ["start center", "end center"]
  });

  // Track scroll progress and trigger celebration at the end
  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    // Show celebration only when near the end of process section (between 0.85 and 0.98)
    if (latest > 0.85 && latest < 0.98 && !showCelebration) {
      setShowCelebration(true);
    } else if (latest < 0.8 || latest >= 0.98) {
      setShowCelebration(false);
    }
  });

  // Ball vertical position - moves down as you scroll
  const ballY = useTransform(scrollYProgress, [0, 1], ['3%', '95%']);
  
  // Ball horizontal position - oscillates left to right for 7 steps
  const ballX = useTransform(
    scrollYProgress, 
    [0, 0.14, 0.28, 0.42, 0.56, 0.70, 0.85, 1], 
    ['10%', '90%', '10%', '90%', '10%', '90%', '10%', '90%']
  );

  const processSteps = [
    {
      number: "1",
      weAction: "receive your inquiry",
      youAction: "reach out to us",
    },
    {
      number: "2", 
      weAction: "schedule a meeting",
      youAction: "pick a date & time",
    },
    {
      number: "3",
      weAction: "discuss your vision",
      youAction: "share your ideas",
    },
    {
      number: "4",
      weAction: "build your website",
      youAction: "sit back & relax",
    },
    {
      number: "5",
      weAction: "show you the website",
      youAction: "request any changes",
    },
    {
      number: "6",
      weAction: "make revisions",
      youAction: "approve final design",
    },
    {
      number: "7",
      weAction: "launch your site!",
      youAction: "celebrate 🎉",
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
    }`}>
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
        <div id="our-process" className="mb-32 scroll-mt-24">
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
              <a href="/contact" className="inline-flex items-center gap-2 bg-noven-blue text-white px-8 py-4 rounded-lg font-medium hover:bg-noven-dark transition-colors">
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
            <div className="relative min-h-[700px] md:min-h-[850px]">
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
                  d="M 10 7 L 90 20 L 10 33 L 90 46 L 10 59 L 90 72 L 10 85 L 90 95"
                  fill="none"
                  stroke={isDark ? "rgba(67, 155, 214, 0.3)" : "rgba(67, 155, 214, 0.25)"}
                  strokeWidth="0.5"
                  strokeDasharray="2 2"
                />
              </svg>

              {/* Process Steps */}
              {processSteps.map((step, index) => {
                const isClientSide = index % 2 === 0; // Alternates: YOU (left), WE (right)
                const topPosition = `${5 + index * 13}%`; // Spread steps vertically for 7 steps
                const isLastStep = index === processSteps.length - 1;
                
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

              {/* Celebration Popup */}
              {showCelebration && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.5, y: 20 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.5 }}
                  className="fixed inset-0 flex items-center justify-center z-50 pointer-events-none"
                >
                  <div className={`relative px-8 py-6 rounded-3xl shadow-2xl ${
                    isDark ? 'bg-[#1a1a2e] border border-white/10' : 'bg-white border border-gray-100'
                  }`}>
                    {/* Confetti particles */}
                    {[...Array(12)].map((_, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 1, x: 0, y: 0 }}
                        animate={{ 
                          opacity: 0, 
                          x: (Math.random() - 0.5) * 200, 
                          y: (Math.random() - 0.5) * 200,
                          rotate: Math.random() * 360
                        }}
                        transition={{ duration: 1.5, delay: i * 0.05, repeat: Infinity, repeatDelay: 1 }}
                        className={`absolute top-1/2 left-1/2 w-3 h-3 rounded-full ${
                          ['bg-noven-blue', 'bg-noven-accent', 'bg-green-400', 'bg-pink-400', 'bg-yellow-400', 'bg-purple-400'][i % 6]
                        }`}
                      />
                    ))}
                    <div className="flex items-center gap-4">
                      <motion.div
                        animate={{ rotate: [0, -10, 10, -10, 0] }}
                        transition={{ duration: 0.5, repeat: Infinity, repeatDelay: 1 }}
                      >
                        <PartyPopper className="w-10 h-10 text-noven-accent" />
                      </motion.div>
                      <div>
                        <h3 className={`text-2xl font-bold ${
                          isDark ? 'text-white' : 'text-noven-dark'
                        }`}>Website Launched!</h3>
                        <p className={`text-sm ${
                          isDark ? 'text-gray-400' : 'text-gray-500'
                        }`}>Time to celebrate your success! 🎉</p>
                      </div>
                      <motion.div
                        animate={{ rotate: [0, 10, -10, 10, 0] }}
                        transition={{ duration: 0.5, repeat: Infinity, repeatDelay: 1, delay: 0.25 }}
                      >
                        <Sparkles className="w-10 h-10 text-yellow-400" />
                      </motion.div>
                    </div>
                  </div>
                </motion.div>
              )}
            </div>
          </div>
        </div>

        {/* Why Choose Us Section - Redesigned */}
        <div id="why-us" className="scroll-mt-24">
          {/* Section Header */}
          <div className="text-center max-w-4xl mx-auto mb-16">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="flex items-center justify-center gap-3 mb-6"
            >
              <div className="w-12 h-px bg-noven-accent" />
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-noven-accent/10 text-noven-accent text-xs font-semibold tracking-wider">
                <Trophy size={14} />
                THE NOVEN DIFFERENCE
              </span>
              <div className="w-12 h-px bg-noven-accent" />
            </motion.div>
            
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className={`font-header text-4xl sm:text-5xl md:text-6xl font-black uppercase leading-tight mb-6 ${
                isDark ? 'text-white' : 'text-noven-dark'
              }`}
            >
              Why Businesses <span className="gradient-text">Trust Us</span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className={`text-lg sm:text-xl max-w-2xl mx-auto ${
                isDark ? 'text-gray-400' : 'text-noven-gray'
              }`}
            >
              We don't just build websites—we create digital experiences that convert visitors into customers and drive measurable growth.
            </motion.p>
          </div>

          {/* Stats Grid */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="flex flex-wrap justify-center gap-4 md:gap-6 mb-16"
          >
            {[
              { value: '100%', label: 'Client Satisfaction', icon: Heart },
              { value: '24h', label: 'Response Time', icon: Zap },
              { value: '3x', label: 'Avg. Sales Boost', icon: TrendingUp },
            ].map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4 + i * 0.1 }}
                whileHover={{ scale: 1.05, y: -5 }}
                className={`text-center p-6 rounded-2xl transition-all w-full sm:w-auto sm:min-w-[200px] ${
                  isDark 
                    ? 'bg-gradient-to-br from-white/5 to-white/[0.02] border border-white/10 hover:border-noven-blue/50' 
                    : 'bg-gradient-to-br from-white to-gray-50 border border-gray-100 hover:border-noven-blue/50 hover:shadow-xl'
                }`}
              >
                <div className={`w-12 h-12 mx-auto mb-3 rounded-xl flex items-center justify-center ${
                  isDark ? 'bg-noven-blue/20' : 'bg-noven-blue/10'
                }`}>
                  <stat.icon size={24} className="text-noven-blue" />
                </div>
                <div className={`text-3xl md:text-4xl font-black mb-1 ${
                  isDark ? 'text-white' : 'text-noven-dark'
                }`}>
                  {stat.value}
                </div>
                <div className={`text-xs md:text-sm font-medium ${
                  isDark ? 'text-gray-400' : 'text-noven-gray'
                }`}>
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Key Differentiators Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
            {[
              {
                icon: Zap,
                title: 'Lightning Fast Delivery',
                description: 'Your website ready in 2-3 weeks, not months. We move fast without sacrificing quality.',
                highlight: '3x faster than agencies'
              },
              {
                icon: Shield,
                title: '100% Money-Back Guarantee',
                description: 'Not satisfied with initial concepts? Full refund, no questions asked. Your success is our reputation.',
                highlight: 'Zero risk for you'
              },
              {
                icon: Heart,
                title: 'Built for Your Success',
                description: 'Every pixel is designed to convert. We focus on what matters: growing your business.',
                highlight: 'ROI-focused design'
              },
              {
                icon: Clock,
                title: 'Unlimited Revisions',
                description: 'Perfect is the only acceptable outcome. We refine until you are absolutely thrilled.',
                highlight: 'No revision limits'
              },
              {
                icon: Star,
                title: 'Premium Support',
                description: '24/7 response time with direct access to your designer. No middlemen, just results.',
                highlight: 'Always here for you'
              },
              {
                icon: Trophy,
                title: 'Award-Winning Design',
                description: 'Modern, eye-catching designs that make your competitors jealous and customers excited.',
                highlight: 'Stand out instantly'
              },
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 * index }}
                whileHover={{ y: -8, scale: 1.02 }}
                className={`group relative p-6 md:p-8 rounded-3xl transition-all duration-300 overflow-hidden ${
                  isDark 
                    ? 'bg-gradient-to-br from-white/5 to-white/[0.02] hover:from-noven-blue/20 hover:to-noven-accent/10 border border-white/10 hover:border-noven-blue/50' 
                    : 'bg-white hover:bg-gradient-to-br hover:from-noven-blue/5 hover:to-noven-accent/5 border border-gray-100 hover:border-noven-blue/30 shadow-lg hover:shadow-2xl hover:shadow-noven-blue/20'
                }`}
              >
                {/* Highlight Badge */}
                <div className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold mb-4 ${
                  isDark ? 'bg-noven-accent/20 text-noven-accent' : 'bg-noven-accent/10 text-noven-accent'
                }`}>
                  <Sparkles size={12} />
                  {item.highlight}
                </div>

                {/* Icon */}
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-4 transition-all duration-300 ${
                  isDark 
                    ? 'bg-noven-blue/20 group-hover:bg-noven-blue/30' 
                    : 'bg-noven-blue/10 group-hover:bg-noven-blue/20'
                }`}>
                  <item.icon size={28} strokeWidth={2} className="text-noven-blue" />
                </div>

                {/* Content */}
                <h3 className={`font-header text-xl md:text-2xl font-bold mb-3 transition-colors ${
                  isDark ? 'text-white' : 'text-noven-dark'
                }`}>
                  {item.title}
                </h3>
                <p className={`text-sm leading-relaxed transition-colors ${
                  isDark ? 'text-gray-400' : 'text-noven-gray'
                }`}>
                  {item.description}
                </p>

                {/* Decorative Elements */}
                <div className="absolute -top-10 -right-10 w-32 h-32 bg-noven-blue/5 rounded-full blur-3xl group-hover:bg-noven-blue/10 transition-all" />
                <div className={`absolute top-4 right-4 w-8 h-8 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all ${
                  isDark ? 'bg-white/10' : 'bg-noven-blue/10'
                }`}>
                  <ArrowRight size={16} className="text-noven-blue" />
                </div>
              </motion.div>
            ))}
          </div>

          {/* Final CTA Section */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className={`relative rounded-3xl p-8 md:p-12 text-center overflow-hidden ${
              isDark 
                ? 'bg-gradient-to-br from-noven-blue/20 via-noven-purple/10 to-noven-accent/10 border border-noven-blue/30' 
                : 'bg-gradient-to-br from-noven-blue/10 via-noven-purple/5 to-noven-accent/10 border border-noven-blue/20 shadow-2xl'
            }`}
          >
            {/* Background Elements */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(67,155,214,0.15),transparent_70%)]" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_50%,rgba(245,157,57,0.1),transparent_70%)]" />
            
            <div className="relative z-10">
              <motion.div
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2, type: "spring" }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-green-500/20 text-green-500 text-sm font-bold mb-6"
              >
                <Check size={16} />
                LIMITED TIME: 50% Off Your First Project
              </motion.div>

              <h3 className={`font-header text-3xl md:text-4xl font-black mb-4 ${
                isDark ? 'text-white' : 'text-noven-dark'
              }`}>
                Ready to Transform Your Business?
              </h3>
              <p className={`text-lg mb-8 max-w-2xl mx-auto ${
                isDark ? 'text-gray-300' : 'text-noven-gray'
              }`}>
                Join successful businesses who've already made the switch. 
                <strong className="text-noven-blue"> Your competitors are already ahead</strong>—don't get left behind.
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <motion.a
                  href="/contact"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="inline-flex items-center gap-3 px-8 py-4 rounded-full font-bold text-lg bg-gradient-to-r from-noven-blue to-noven-accent text-white shadow-xl hover:shadow-2xl hover:shadow-noven-blue/40 transition-all"
                >
                  Start Your Project Now
                  <ArrowRight size={20} />
                </motion.a>
                <motion.a
                  href="/pricing"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className={`inline-flex items-center gap-2 px-8 py-4 rounded-full font-semibold text-lg transition-all ${
                    isDark 
                      ? 'bg-white/10 text-white hover:bg-white/20 border border-white/20' 
                      : 'bg-white text-noven-dark hover:bg-gray-50 border border-gray-200 shadow-lg'
                  }`}
                >
                  View Pricing
                </motion.a>
              </div>

              <p className={`text-sm mt-6 ${isDark ? 'text-gray-500' : 'text-gray-500'}`}>
                ✓ No credit card required  •  ✓ Free consultation  •  ✓ 100% money-back guarantee
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;