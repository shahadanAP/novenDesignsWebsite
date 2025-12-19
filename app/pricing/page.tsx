"use client";

import React, { useState, useRef } from 'react';
import { Check, ArrowRight, Sparkles, Mail, Server, HelpCircle, Star, Bot } from 'lucide-react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useRouter } from 'next/navigation';
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useTheme } from "@/components/ThemeContext";

interface AddOn {
  id: string;
  name: string;
  description: string;
  price: number | string;
  icon: React.ReactNode;
  priceNote?: string;
}

export default function PricingPage() {
  const { isDark } = useTheme();
  const router = useRouter();
  const [selectedAddOns, setSelectedAddOns] = useState<string[]>([]);
  const sectionRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"]
  });

  const parallaxY = useTransform(scrollYProgress, [0, 1], [100, -100]);

  const originalPrice = 1400;
  const discountedPrice = 700;
  const discountPercentage = 50;

  const baseFeatures = [
    { text: "Fully Custom Website Design", highlight: true },
    { text: "Professional Images & Graphics", highlight: true },
    { text: "Admin Dashboard for Full Control", highlight: true },
    { text: "Complete Home Page", highlight: false },
    { text: "About Page", highlight: false },
    { text: "Contact Page", highlight: false },
    { text: "100% Mobile Responsive", highlight: true },
    { text: "SEO Optimized Structure", highlight: true },
    { text: "Fast Loading Speed", highlight: false },
    { text: "SSL Security Certificate", highlight: false },
    { text: "1 Month Free Support", highlight: false }
  ];

  const addOns: AddOn[] = [
    {
      id: "ai-quote-generator",
      name: "Custom AI Quote Generator",
      description: "Let your visitors get instant, AI-powered cost estimates for your services. Smart pricing calculator that learns and adapts to provide accurate quotes 24/7.",
      price: 150,
      icon: <Bot className="w-5 h-5 md:w-6 md:h-6" />
    },
    {
      id: "email-system",
      name: "Built-in Email System",
      description: "Receive customer inquiries directly to your personal email. Get notified instantly when someone fills out your contact form.",
      price: 100,
      icon: <Mail className="w-5 h-5 md:w-6 md:h-6" />
    },
    {
      id: "business-email",
      name: "Professional Business Email",
      description: "Get a custom email address with your domain (e.g., you@yourbusiness.com). Looks professional and builds trust.",
      price: 50,
      icon: <Sparkles className="w-5 h-5 md:w-6 md:h-6" />
    },
    {
      id: "backend-system",
      name: "Custom Backend System",
      description: "Need a database, user accounts, admin dashboard, or other custom functionality? Price varies based on complexity.",
      price: "Custom Quote",
      icon: <Server className="w-5 h-5 md:w-6 md:h-6" />,
      priceNote: "Starting from $200"
    }
  ];

  const toggleAddOn = (id: string) => {
    setSelectedAddOns(prev => 
      prev.includes(id) 
        ? prev.filter(item => item !== id)
        : [...prev, id]
    );
  };

  const calculateTotal = () => {
    let total = discountedPrice;
    selectedAddOns.forEach(id => {
      const addon = addOns.find(a => a.id === id);
      if (addon && typeof addon.price === 'number') {
        total += addon.price;
      }
    });
    return total;
  };

  const getSelectedServicesForQuote = () => {
    const services: string[] = ['Custom Design'];
    selectedAddOns.forEach(id => {
      if (id === 'ai-quote-generator') services.push('AI Quote Generator');
      if (id === 'email-system') services.push('Emailing System');
      if (id === 'business-email') services.push('Custom Email Setup');
    });
    return services;
  };

  const getBudgetRange = () => {
    const total = calculateTotal();
    if (total <= 800) return '$700 - $800';
    if (total <= 900) return '$800 - $900';
    if (total <= 1000) return '$900 - $1,000';
    return '$1,000+';
  };

  const handleGetQuote = () => {
    const services = getSelectedServicesForQuote();
    const budget = getBudgetRange();
    const hasBackend = selectedAddOns.includes('backend-system');
    
    const queryParams = new URLSearchParams({
      services: services.join(','),
      budget: budget,
      ...(hasBackend && { backend: 'true' })
    });
    
    router.push(`/?${queryParams.toString()}#contact`);
  };

  return (
    <div ref={sectionRef} className={`min-h-screen flex flex-col transition-colors duration-300 ${isDark ? 'bg-[#0a0a0f]' : 'bg-white'}`}>
      <Navbar />
      
      {/* Background Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <motion.div 
          style={{ y: parallaxY }}
          className={`absolute top-1/4 -right-40 w-[500px] h-[500px] rounded-full blur-[150px] ${
            isDark ? 'bg-noven-blue/10' : 'bg-noven-blue/5'
          }`} 
        />
        <motion.div 
          style={{ y: parallaxY }}
          className={`absolute bottom-1/4 -left-40 w-[400px] h-[400px] rounded-full blur-[150px] ${
            isDark ? 'bg-noven-purple/10' : 'bg-noven-blue/5'
          }`} 
        />
      </div>

      <main className="flex-grow pt-28 md:pt-32 pb-16 md:pb-24 relative z-10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center max-w-4xl mx-auto mb-12 md:mb-20"
          >
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.1 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-green-500/10 text-green-500 text-sm font-semibold mb-6"
            >
              <Sparkles size={16} className="animate-pulse" />
              Limited Time Offer - {discountPercentage}% Off
            </motion.div>
            
            <h1 className={`font-header text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black uppercase leading-[0.95] mb-6 ${isDark ? 'text-white' : 'text-noven-dark'}`}>
              Simple, <span className="gradient-text">Transparent</span>
              <br className="hidden sm:block" /> Pricing
            </h1>
            
            <p className={`text-lg md:text-xl max-w-2xl mx-auto ${isDark ? 'text-gray-400' : 'text-noven-gray'}`}>
              No hidden fees. No surprises. Just premium web design at an affordable price.
            </p>
          </motion.div>

          {/* Main Pricing Section */}
          <div className="max-w-7xl mx-auto">
            <div className="grid lg:grid-cols-5 gap-6 lg:gap-8">
              
              {/* Base Package - Takes 3 columns on lg */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className={`lg:col-span-3 rounded-3xl p-6 sm:p-8 md:p-10 relative overflow-hidden ${
                  isDark 
                    ? 'bg-gradient-to-br from-white/10 to-white/5 border border-white/10 backdrop-blur-sm' 
                    : 'bg-white shadow-2xl border border-gray-100'
                }`}
              >
                {/* Decorative Elements */}
                <div className="absolute -top-20 -right-20 w-40 h-40 bg-noven-blue/20 rounded-full blur-[80px]" />
                <div className="absolute -bottom-20 -left-20 w-32 h-32 bg-green-500/10 rounded-full blur-[60px]" />
                
                {/* Discount Badge */}
                <motion.div 
                  initial={{ rotate: -12, scale: 0 }}
                  animate={{ rotate: -12, scale: 1 }}
                  transition={{ delay: 0.4, type: "spring" }}
                  className="absolute top-4 right-4 sm:top-6 sm:right-6 bg-gradient-to-r from-green-500 to-emerald-500 text-white px-4 py-2 rounded-full text-sm font-bold shadow-lg"
                >
                  SAVE ${originalPrice - discountedPrice}
                </motion.div>

                <div className="relative z-10">
                  {/* Package Header */}
                  <div className="flex items-center gap-3 mb-4">
                    <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${isDark ? 'bg-noven-blue/20' : 'bg-noven-blue/10'}`}>
                      <Star className="w-6 h-6 text-noven-blue" fill="currentColor" />
                    </div>
                    <div>
                      <h2 className={`font-header text-xl sm:text-2xl font-bold ${isDark ? 'text-white' : 'text-noven-dark'}`}>
                        Complete Website Package
                      </h2>
                      <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-noven-gray'}`}>
                        Everything you need to launch
                      </p>
                    </div>
                  </div>

                  {/* Pricing Display */}
                  <div className="flex flex-wrap items-baseline gap-3 mb-6 pb-6 border-b border-dashed border-gray-200 dark:border-white/10">
                    <span className={`text-xl sm:text-2xl line-through ${isDark ? 'text-gray-500' : 'text-gray-400'}`}>
                      ${originalPrice}
                    </span>
                    <span className={`text-5xl sm:text-6xl md:text-7xl font-black ${isDark ? 'text-white' : 'text-noven-dark'}`}>
                      ${discountedPrice}
                    </span>
                    <span className={`text-sm ${isDark ? 'text-gray-500' : 'text-noven-gray'}`}>
                      one-time
                    </span>
                  </div>

                  {/* Features Grid */}
                  <div className="grid sm:grid-cols-2 gap-3 sm:gap-4">
                    {baseFeatures.map((feature, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.3 + index * 0.03 }}
                        className={`flex items-center gap-3 p-3 rounded-xl transition-colors ${
                          feature.highlight 
                            ? isDark ? 'bg-noven-blue/10' : 'bg-noven-blue/5'
                            : ''
                        }`}
                      >
                        <div className={`w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 ${
                          feature.highlight ? 'bg-noven-blue' : 'bg-green-500'
                        }`}>
                          <Check size={12} className="text-white" />
                        </div>
                        <span className={`text-sm sm:text-base ${
                          isDark ? 'text-gray-300' : 'text-noven-dark'
                        } ${feature.highlight ? 'font-medium' : ''}`}>
                          {feature.text}
                        </span>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </motion.div>

              {/* Add-Ons Section - Takes 2 columns on lg */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="lg:col-span-2 space-y-4 sm:space-y-6"
              >
                {/* Add-ons Header */}
                <div className="text-center lg:text-left">
                  <h2 className={`font-header text-xl sm:text-2xl font-bold mb-1 ${isDark ? 'text-white' : 'text-noven-dark'}`}>
                    Power-Up Add-ons
                  </h2>
                  <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-noven-gray'}`}>
                    Enhance your website with extras
                  </p>
                </div>

                {/* Add-on Cards */}
                <div className="space-y-3">
                  {addOns.map((addon, index) => (
                    <motion.div
                      key={addon.id}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.4 + index * 0.1 }}
                      onClick={() => toggleAddOn(addon.id)}
                      className={`relative rounded-2xl p-4 sm:p-5 cursor-pointer transition-all duration-300 ${
                        selectedAddOns.includes(addon.id)
                          ? 'bg-noven-blue text-white ring-2 ring-noven-blue ring-offset-2 ring-offset-transparent'
                          : isDark 
                            ? 'bg-white/5 border border-white/10 hover:border-noven-blue/50 hover:bg-white/10' 
                            : 'bg-white border border-gray-200 hover:border-noven-blue hover:shadow-lg'
                      }`}
                    >
                      <div className="flex items-start gap-3 sm:gap-4">
                        {/* Checkbox */}
                        <div className={`w-5 h-5 sm:w-6 sm:h-6 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5 transition-all ${
                          selectedAddOns.includes(addon.id)
                            ? 'bg-white'
                            : isDark ? 'bg-white/10 border border-white/30' : 'bg-gray-100 border-2 border-gray-300'
                        }`}>
                          {selectedAddOns.includes(addon.id) && (
                            <Check size={14} className="text-noven-blue" />
                          )}
                        </div>

                        {/* Content */}
                        <div className="flex-grow min-w-0">
                          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 sm:gap-2 mb-2">
                            <div className="flex items-center gap-2">
                              <div className={`${selectedAddOns.includes(addon.id) ? 'text-white' : 'text-noven-blue'}`}>
                                {addon.icon}
                              </div>
                              <h3 className={`font-bold text-base sm:text-lg truncate ${
                                selectedAddOns.includes(addon.id) 
                                  ? 'text-white' 
                                  : isDark ? 'text-white' : 'text-noven-dark'
                              }`}>
                                {addon.name}
                              </h3>
                            </div>
                            <div className="flex items-center gap-2">
                              <span className={`font-bold text-lg sm:text-xl whitespace-nowrap ${
                                selectedAddOns.includes(addon.id) 
                                  ? 'text-white' 
                                  : 'text-noven-blue'
                              }`}>
                                {typeof addon.price === 'number' ? `+$${addon.price}` : addon.price}
                              </span>
                            </div>
                          </div>
                          <p className={`text-xs sm:text-sm leading-relaxed ${
                            selectedAddOns.includes(addon.id) 
                              ? 'text-white/80' 
                              : isDark ? 'text-gray-400' : 'text-noven-gray'
                          }`}>
                            {addon.description}
                          </p>
                          {addon.priceNote && (
                            <p className={`text-xs mt-1 ${
                              selectedAddOns.includes(addon.id) 
                                ? 'text-white/60' 
                                : isDark ? 'text-gray-500' : 'text-noven-gray/70'
                            }`}>
                              {addon.priceNote}
                            </p>
                          )}
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>

                {/* Total & CTA */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.7 }}
                  className={`rounded-2xl p-5 sm:p-6 ${
                    isDark 
                      ? 'bg-gradient-to-br from-white/10 to-white/5 border border-white/10' 
                      : 'bg-gradient-to-br from-noven-light to-white border border-gray-200'
                  }`}
                >
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <p className={`text-xs sm:text-sm font-medium ${isDark ? 'text-gray-400' : 'text-noven-gray'}`}>
                        Your Total
                      </p>
                      <div className="flex items-baseline gap-1">
                        <p className={`text-3xl sm:text-4xl font-black ${isDark ? 'text-white' : 'text-noven-dark'}`}>
                          ${calculateTotal()}
                        </p>
                        {selectedAddOns.includes('backend-system') && (
                          <span className={`text-lg ${isDark ? 'text-gray-400' : 'text-noven-gray'}`}>+</span>
                        )}
                      </div>
                    </div>
                    {selectedAddOns.includes('backend-system') && (
                      <div className={`flex items-center gap-1.5 text-xs sm:text-sm ${isDark ? 'text-gray-400' : 'text-noven-gray'}`}>
                        <HelpCircle size={14} />
                        <span className="hidden sm:inline">Backend varies</span>
                      </div>
                    )}
                  </div>

                  <motion.button
                    onClick={handleGetQuote}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className={`w-full py-4 rounded-xl font-bold text-base sm:text-lg flex items-center justify-center gap-2 sm:gap-3 transition-all shadow-lg ${
                      isDark 
                        ? 'bg-white text-noven-dark hover:bg-noven-blue hover:text-white' 
                        : 'bg-noven-blue text-white hover:bg-noven-dark'
                    }`}
                  >
                    Get Your Free Quote
                    <ArrowRight size={18} />
                  </motion.button>

                  <p className={`text-center text-xs sm:text-sm mt-3 ${isDark ? 'text-gray-500' : 'text-noven-gray'}`}>
                    No commitment • Response within 24 hours
                  </p>
                </motion.div>
              </motion.div>
            </div>
          </div>

        </div>
      </main>
      <Footer />
    </div>
  );
}
