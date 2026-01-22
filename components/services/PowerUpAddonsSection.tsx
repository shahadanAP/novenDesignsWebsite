"use client";

import React, { useState } from 'react';
import { Bot, Mail, Sparkles, Server, Check, ArrowRight, Camera } from 'lucide-react';
import { motion } from 'framer-motion';
import { useTheme } from '../ThemeContext';
import Link from 'next/link';

interface AddOn {
    id: string;
    name: string;
    description: string;
    price: number | string;
    priceNote?: string;
    icon: React.ReactNode;
    features: string[];
}

const PowerUpAddonsSection: React.FC = () => {
    const { isDark } = useTheme();
    const [hoveredId, setHoveredId] = useState<string | null>(null);

    const addOns: AddOn[] = [
        {
            id: "image-enhancement",
            name: "Bundled Image Enhancement",
            description: "Transform your phone photos into stunning 4K visuals at a discounted bundled rate. Perfect for menus, products, and social media content.",
            price: "$10/image",
            priceNote: "33% off standalone price",
            icon: <Camera className="w-6 h-6" />,
            features: ['4K resolution output', '24-hour turnaround', 'Unlimited revisions', 'Web-optimized delivery']
        },
        {
            id: "ai-quote-generator",
            name: "Custom AI Quote Generator",
            description: "Let your visitors get instant, AI-powered cost estimates for your services. Smart pricing calculator that learns and adapts to provide accurate quotes 24/7.",
            price: 150,
            icon: <Bot className="w-6 h-6" />,
            features: ['Instant price estimates', 'Custom logic for your business', 'Mobile-optimized interface', '24/7 availability']
        },
        {
            id: "email-system",
            name: "Built-in Email System",
            description: "Receive customer inquiries directly to your personal email. Get notified instantly when someone fills out your contact form.",
            price: 100,
            icon: <Mail className="w-6 h-6" />,
            features: ['Instant notifications', 'Spam protection', 'Auto-response setup', 'Lead organization']
        },
        {
            id: "business-email",
            name: "Professional Business Email",
            description: "Get a custom email address with your domain (e.g., you@yourbusiness.com). Looks professional and builds trust.",
            price: 50,
            icon: <Sparkles className="w-6 h-6" />,
            features: ['Custom domain email', 'Professional appearance', 'Builds customer trust', 'Easy setup']
        },
        {
            id: "backend-system",
            name: "Custom Backend System",
            description: "Need a database, user accounts, admin dashboard, or other custom functionality? We build tailored solutions for your unique needs.",
            price: "Custom Quote",
            priceNote: "Starting from $200",
            icon: <Server className="w-6 h-6" />,
            features: ['Custom databases', 'User authentication', 'Admin dashboards', 'API integrations']
        }
    ];

    return (
        <section className={`py-20 sm:py-28 relative overflow-hidden transition-colors duration-300 ${isDark ? 'bg-[#0a0a0f]' : 'bg-noven-light'
            }`}>
            {/* Background */}
            <div className={`absolute top-0 left-0 w-full h-px ${isDark ? 'bg-gradient-to-r from-transparent via-white/10 to-transparent' : 'bg-gradient-to-r from-transparent via-noven-blue/10 to-transparent'
                }`} />

            <div className={`absolute top-1/2 -right-60 w-[600px] h-[600px] rounded-full blur-[180px] pointer-events-none ${isDark ? 'bg-noven-purple/10' : 'bg-noven-purple/5'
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
                        <div className="w-8 sm:w-12 h-px bg-noven-purple" />
                        <span className="text-noven-purple font-mono text-xs sm:text-sm tracking-widest uppercase">Power-Up Add-ons</span>
                        <div className="w-8 sm:w-12 h-px bg-noven-purple" />
                    </motion.div>

                    <motion.h2
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className={`font-header text-3xl sm:text-5xl md:text-6xl font-black uppercase leading-tight mb-4 ${isDark ? 'text-white' : 'text-noven-dark'
                            }`}
                    >
                        Enhance Your<br />
                        <span className="gradient-text">Website</span>
                    </motion.h2>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className={`text-base sm:text-xl max-w-2xl mx-auto ${isDark ? 'text-gray-400' : 'text-noven-gray'
                            }`}
                    >
                        Supercharge your website with powerful add-ons that boost functionality and user experience.
                    </motion.p>
                </div>

                {/* Add-ons Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto mb-12">
                    {addOns.map((addon, index) => (
                        <motion.div
                            key={addon.id}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.1 * index }}
                            onMouseEnter={() => setHoveredId(addon.id)}
                            onMouseLeave={() => setHoveredId(null)}
                            className={`relative rounded-3xl p-6 sm:p-8 transition-all duration-300 overflow-hidden ${hoveredId === addon.id
                                    ? isDark
                                        ? 'bg-noven-blue text-white shadow-xl shadow-noven-blue/20'
                                        : 'bg-noven-blue text-white shadow-xl shadow-noven-blue/30'
                                    : isDark
                                        ? 'bg-white/5 border border-white/10'
                                        : 'bg-white border border-gray-100 shadow-lg'
                                }`}
                        >
                            {/* Decorative Gradient */}
                            <div className={`absolute -top-20 -right-20 w-40 h-40 rounded-full blur-[80px] transition-opacity ${hoveredId === addon.id ? 'opacity-30' : 'opacity-0'
                                } bg-white`} />

                            <div className="relative z-10">
                                {/* Icon & Price Row */}
                                <div className="flex items-start justify-between mb-4">
                                    <div className={`w-14 h-14 rounded-2xl flex items-center justify-center transition-colors ${hoveredId === addon.id
                                            ? 'bg-white/20 text-white'
                                            : isDark
                                                ? 'bg-noven-blue/20 text-noven-blue'
                                                : 'bg-noven-blue/10 text-noven-blue'
                                        }`}>
                                        {addon.icon}
                                    </div>
                                    <div className="text-right">
                                        <div className={`text-2xl font-black ${hoveredId === addon.id ? 'text-white' : 'text-noven-blue'
                                            }`}>
                                            {typeof addon.price === 'number' ? `+$${addon.price}` : addon.price}
                                        </div>
                                        {addon.priceNote && (
                                            <div className={`text-xs ${hoveredId === addon.id ? 'text-white/70' : isDark ? 'text-gray-500' : 'text-noven-gray'
                                                }`}>
                                                {addon.priceNote}
                                            </div>
                                        )}
                                    </div>
                                </div>

                                {/* Title & Description */}
                                <h3 className={`font-header text-xl sm:text-2xl font-bold mb-2 ${hoveredId === addon.id ? 'text-white' : isDark ? 'text-white' : 'text-noven-dark'
                                    }`}>
                                    {addon.name}
                                </h3>
                                <p className={`text-sm mb-4 ${hoveredId === addon.id ? 'text-white/80' : isDark ? 'text-gray-400' : 'text-noven-gray'
                                    }`}>
                                    {addon.description}
                                </p>

                                {/* Features */}
                                <div className="grid grid-cols-2 gap-2">
                                    {addon.features.map((feature, i) => (
                                        <div
                                            key={i}
                                            className={`flex items-center gap-2 text-xs ${hoveredId === addon.id ? 'text-white/90' : isDark ? 'text-gray-400' : 'text-noven-gray'
                                                }`}
                                        >
                                            <Check size={14} className={hoveredId === addon.id ? 'text-white' : 'text-noven-accent'} />
                                            {feature}
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* CTA */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center"
                >
                    <Link href="/pricing">
                        <motion.div
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            className={`inline-flex items-center gap-3 px-8 py-4 rounded-full font-bold text-lg transition-all cursor-pointer ${isDark
                                    ? 'bg-white text-noven-dark hover:bg-noven-blue hover:text-white'
                                    : 'bg-noven-dark text-white hover:bg-noven-blue'
                                }`}
                        >
                            Build Your Package
                            <ArrowRight size={18} />
                        </motion.div>
                    </Link>
                    <p className={`mt-4 text-sm ${isDark ? 'text-gray-500' : 'text-noven-gray'}`}>
                        Mix and match add-ons to create your perfect solution
                    </p>
                </motion.div>
            </div>
        </section>
    );
};

export default PowerUpAddonsSection;
