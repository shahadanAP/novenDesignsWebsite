"use client";

import React from 'react';
import { Check, Star, Sparkles, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { useTheme } from '../ThemeContext';
import Link from 'next/link';

const WebsitePackageSection: React.FC = () => {
    const { isDark } = useTheme();

    const baseFeatures = [
        { text: "Fully Custom Website Design", highlight: true },
        { text: "Professional Images & Graphics", highlight: true },
        { text: "Image Enhancement at $10/pic (33% off)", highlight: true },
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

    return (
        <section className={`py-20 sm:py-28 relative overflow-hidden transition-colors duration-300 ${isDark ? 'bg-[#0a0a0f]' : 'bg-noven-light'
            }`}>
            {/* Background Elements */}
            <div className={`absolute top-1/2 -right-60 w-[600px] h-[600px] rounded-full blur-[180px] pointer-events-none ${isDark ? 'bg-noven-blue/10' : 'bg-noven-blue/5'
                }`} />

            <div className="container mx-auto px-4 sm:px-6 relative z-10">
                {/* Header */}
                <div className="text-center mb-12 sm:mb-16">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="flex items-center justify-center gap-3 mb-4"
                    >
                        <div className="w-8 sm:w-12 h-px bg-noven-blue" />
                        <span className="text-noven-blue font-mono text-xs sm:text-sm tracking-widest uppercase">Core Package</span>
                        <div className="w-8 sm:w-12 h-px bg-noven-blue" />
                    </motion.div>

                    <motion.h2
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className={`font-header text-3xl sm:text-5xl md:text-6xl font-black uppercase leading-tight mb-4 ${isDark ? 'text-white' : 'text-noven-dark'
                            }`}
                    >
                        Complete Website<br />
                        <span className="gradient-text">Package</span>
                    </motion.h2>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className={`text-base sm:text-xl max-w-2xl mx-auto ${isDark ? 'text-gray-400' : 'text-noven-gray'
                            }`}
                    >
                        Everything you need to launch your online presence, all in one premium package.
                    </motion.p>
                </div>

                {/* Main Card */}
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 }}
                    className="max-w-4xl mx-auto"
                >
                    <div className={`relative rounded-3xl p-8 sm:p-12 overflow-hidden ${isDark
                            ? 'bg-gradient-to-br from-white/10 to-white/5 border border-white/10 backdrop-blur-sm'
                            : 'bg-white shadow-2xl border border-gray-100'
                        }`}>
                        {/* Decorative Elements */}
                        <div className="absolute -top-20 -right-20 w-40 h-40 bg-noven-blue/20 rounded-full blur-[80px]" />
                        <div className="absolute -bottom-20 -left-20 w-32 h-32 bg-green-500/10 rounded-full blur-[60px]" />

                        {/* Discount Badge */}
                        <motion.div
                            initial={{ rotate: -12, scale: 0 }}
                            whileInView={{ rotate: -12, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.5, type: "spring" }}
                            className="absolute top-4 right-4 sm:top-6 sm:right-6 bg-gradient-to-r from-green-500 to-emerald-500 text-white px-4 py-2 rounded-full text-sm font-bold shadow-lg"
                        >
                            SAVE $700
                        </motion.div>

                        <div className="relative z-10">
                            {/* Package Header */}
                            <div className="flex items-center gap-4 mb-6">
                                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center ${isDark ? 'bg-noven-blue/20' : 'bg-noven-blue/10'
                                    }`}>
                                    <Star className="w-7 h-7 text-noven-blue" fill="currentColor" />
                                </div>
                                <div>
                                    <h3 className={`font-header text-2xl sm:text-3xl font-bold ${isDark ? 'text-white' : 'text-noven-dark'
                                        }`}>
                                        Complete Website Package
                                    </h3>
                                    <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-noven-gray'}`}>
                                        Everything you need to launch
                                    </p>
                                </div>
                            </div>

                            {/* Pricing */}
                            <div className="flex flex-wrap items-baseline gap-3 mb-8 pb-8 border-b border-dashed border-gray-200 dark:border-white/10">
                                <span className={`text-2xl line-through ${isDark ? 'text-gray-500' : 'text-gray-400'}`}>
                                    $1,400
                                </span>
                                <span className={`text-5xl sm:text-6xl font-black ${isDark ? 'text-white' : 'text-noven-dark'}`}>
                                    $700
                                </span>
                                <span className={`text-sm ${isDark ? 'text-gray-500' : 'text-noven-gray'}`}>
                                    one-time payment
                                </span>
                            </div>

                            {/* Features Grid */}
                            <div className="grid sm:grid-cols-2 gap-4 mb-8">
                                {baseFeatures.map((feature, index) => (
                                    <motion.div
                                        key={index}
                                        initial={{ opacity: 0, x: -10 }}
                                        whileInView={{ opacity: 1, x: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ delay: 0.4 + index * 0.03 }}
                                        className={`flex items-center gap-3 p-3 rounded-xl transition-colors ${feature.highlight
                                                ? isDark ? 'bg-noven-blue/10' : 'bg-noven-blue/5'
                                                : ''
                                            }`}
                                    >
                                        <div className={`w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 ${feature.highlight ? 'bg-noven-blue' : 'bg-green-500'
                                            }`}>
                                            <Check size={14} className="text-white" />
                                        </div>
                                        <span className={`text-sm sm:text-base ${isDark ? 'text-gray-300' : 'text-noven-dark'
                                            } ${feature.highlight ? 'font-medium' : ''}`}>
                                            {feature.text}
                                        </span>
                                    </motion.div>
                                ))}
                            </div>

                            {/* CTA */}
                            <div className="flex flex-col sm:flex-row items-center gap-4">
                                <Link href="/pricing" className="w-full sm:w-auto">
                                    <motion.div
                                        whileHover={{ scale: 1.02 }}
                                        whileTap={{ scale: 0.98 }}
                                        className={`flex items-center justify-center gap-3 px-8 py-4 rounded-full font-bold text-lg transition-all cursor-pointer w-full ${isDark
                                                ? 'bg-white text-noven-dark hover:bg-noven-blue hover:text-white'
                                                : 'bg-noven-blue text-white hover:bg-noven-dark'
                                            }`}
                                    >
                                        Get Started
                                        <ArrowRight size={18} />
                                    </motion.div>
                                </Link>
                                <p className={`text-sm ${isDark ? 'text-gray-500' : 'text-noven-gray'}`}>
                                    No hidden fees • Response within 24 hours
                                </p>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default WebsitePackageSection;
