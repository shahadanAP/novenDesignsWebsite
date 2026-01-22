"use client";

import React from 'react';
import { Sparkles, Rocket } from 'lucide-react';
import { motion } from 'framer-motion';
import { useTheme } from '../ThemeContext';

const ServicesHero: React.FC = () => {
    const { isDark } = useTheme();

    return (
        <section className={`relative pt-32 pb-16 sm:pt-40 sm:pb-20 overflow-hidden transition-colors duration-300 ${isDark ? 'bg-[#0a0a0f]' : 'bg-white'
            }`}>
            {/* Background Elements */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div className={`absolute top-1/4 -right-40 w-[600px] h-[600px] rounded-full blur-[150px] ${isDark ? 'bg-noven-blue/15' : 'bg-noven-blue/10'
                    }`} />
                <div className={`absolute bottom-0 -left-40 w-[500px] h-[500px] rounded-full blur-[150px] ${isDark ? 'bg-noven-purple/10' : 'bg-noven-accent/10'
                    }`} />

                {/* Grid Pattern */}
                <div className={`absolute inset-0 bg-[linear-gradient(rgba(67,155,214,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(67,155,214,0.03)_1px,transparent_1px)] bg-[size:60px_60px] ${isDark ? 'opacity-50' : 'opacity-100'
                    }`} />
            </div>

            <div className="container mx-auto px-4 sm:px-6 relative z-10">
                <div className="max-w-4xl mx-auto text-center">
                    {/* Badge */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-noven-blue/10 text-noven-blue text-sm font-semibold mb-6"
                    >
                        <Rocket size={16} />
                        Complete Digital Solutions
                    </motion.div>

                    {/* Main Headline */}
                    <motion.h1
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className={`font-header text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black uppercase leading-[0.95] mb-6 ${isDark ? 'text-white' : 'text-noven-dark'
                            }`}
                    >
                        Everything You Need<br />
                        <span className="gradient-text">To Shine Online</span>
                    </motion.h1>

                    {/* Subtitle */}
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className={`text-lg sm:text-xl max-w-2xl mx-auto mb-8 ${isDark ? 'text-gray-400' : 'text-noven-gray'
                            }`}
                    >
                        From custom website design to professional image enhancement, we provide
                        end-to-end solutions that elevate your brand and drive real results.
                    </motion.p>

                    {/* Quick Stats */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 }}
                        className="flex flex-wrap justify-center gap-6 sm:gap-10"
                    >
                        {[
                            { value: '100%', label: 'Client Satisfaction' },
                            { value: '24h', label: 'Response Time' },
                        ].map((stat, i) => (
                            <div key={i} className="text-center">
                                <div className={`text-2xl sm:text-3xl font-black ${isDark ? 'text-white' : 'text-noven-dark'}`}>
                                    {stat.value}
                                </div>
                                <div className={`text-sm ${isDark ? 'text-gray-500' : 'text-noven-gray'}`}>
                                    {stat.label}
                                </div>
                            </div>
                        ))}
                    </motion.div>
                </div>
            </div>

            {/* Bottom Gradient Line */}
            <div className={`absolute bottom-0 left-0 w-full h-px ${isDark ? 'bg-gradient-to-r from-transparent via-white/10 to-transparent' : 'bg-gradient-to-r from-transparent via-noven-blue/20 to-transparent'
                }`} />
        </section>
    );
};

export default ServicesHero;
