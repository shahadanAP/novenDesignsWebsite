"use client";

import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Globe, Monitor, ArrowRight, Sparkles } from 'lucide-react';
import { useRouter } from 'next/navigation';

interface ServiceSelectorProps {
    onSelectWebsites: () => void;
}

const ServiceSelector: React.FC<ServiceSelectorProps> = ({ onSelectWebsites }) => {
    const router = useRouter();
    const [isVisible, setIsVisible] = useState(false);
    const [hoveredCard, setHoveredCard] = useState<'websites' | 'boards' | null>(null);

    useEffect(() => {
        // Check if user has already made a selection
        const hasSelected = localStorage.getItem('noven-service-selected');
        if (!hasSelected) {
            setIsVisible(true);
        }
    }, []);

    const handleSelectWebsites = () => {
        localStorage.setItem('noven-service-selected', 'websites');
        setIsVisible(false);
        onSelectWebsites();
    };

    const handleSelectDigitalBoards = () => {
        localStorage.setItem('noven-service-selected', 'digital-boards');
        setIsVisible(false);
        router.push('/digital-boards');
    };

    const services = [
        {
            id: 'websites' as const,
            icon: <Globe size={32} />,
            title: 'Custom Websites',
            subtitle: 'Your Online Identity',
            description: 'High-converting websites with stunning design, SEO optimization, and professional image enhancement.',
            features: ['Custom Design', 'Mobile-First', 'SEO Ready', '$10/pic Enhancement'],
            gradient: 'from-noven-blue to-noven-accent',
            onClick: handleSelectWebsites,
        },
        {
            id: 'boards' as const,
            icon: <Monitor size={32} />,
            title: 'Digital Boards',
            subtitle: 'Visual Command Center',
            description: 'Dynamic digital signage and menu boards with real-time updates for any industry.',
            features: ['Multi-Industry', 'Live Updates', 'Image Enhancement', 'Phone Control'],
            gradient: 'from-noven-purple to-pink-500',
            onClick: handleSelectDigitalBoards,
        },
    ];

    if (!isVisible) return null;

    return (
        <AnimatePresence>
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6"
            >
                {/* Backdrop */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="absolute inset-0 bg-[#0a0a0f]/98 backdrop-blur-xl"
                />

                {/* Animated Background Elements */}
                <div className="absolute inset-0 overflow-hidden pointer-events-none">
                    <motion.div
                        animate={{
                            x: [0, 100, 0],
                            y: [0, -50, 0],
                        }}
                        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                        className="absolute top-1/4 left-1/4 w-[400px] h-[400px] rounded-full blur-[150px] bg-noven-blue/20"
                    />
                    <motion.div
                        animate={{
                            x: [0, -80, 0],
                            y: [0, 60, 0],
                        }}
                        transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
                        className="absolute bottom-1/4 right-1/4 w-[350px] h-[350px] rounded-full blur-[150px] bg-noven-purple/20"
                    />
                </div>

                {/* Content */}
                <motion.div
                    initial={{ opacity: 0, y: 30, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -30, scale: 0.95 }}
                    transition={{ delay: 0.2, duration: 0.5 }}
                    className="relative z-10 w-full max-w-5xl"
                >
                    {/* Header */}
                    <div className="text-center mb-10 sm:mb-14">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.3 }}
                            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 mb-6"
                        >
                            <Sparkles size={14} className="text-noven-accent" />
                            <span className="text-xs font-mono text-gray-400 tracking-wider uppercase">
                                Welcome to Noven Designs
                            </span>
                        </motion.div>

                        <motion.h1
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.4 }}
                            className="font-header text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black uppercase mb-4"
                        >
                            <span className="text-white">WHAT ARE YOU</span>
                            <br />
                            <span className="gradient-text">LOOKING FOR?</span>
                        </motion.h1>

                        <motion.p
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.5 }}
                            className="text-gray-400 text-lg max-w-xl mx-auto"
                        >
                            Select your path to digital transformation
                        </motion.p>
                    </div>

                    {/* Service Cards */}
                    <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
                        {services.map((service, index) => (
                            <motion.button
                                key={service.id}
                                initial={{ opacity: 0, y: 40 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.5 + index * 0.1 }}
                                onClick={service.onClick}
                                onMouseEnter={() => setHoveredCard(service.id)}
                                onMouseLeave={() => setHoveredCard(null)}
                                className="group relative text-left"
                            >
                                {/* Card Glow Effect */}
                                <motion.div
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: hoveredCard === service.id ? 1 : 0 }}
                                    className={`absolute -inset-1 rounded-[2rem] bg-gradient-to-br ${service.gradient} blur-xl opacity-30`}
                                />

                                <div className={`relative h-full rounded-3xl p-1 transition-all duration-500 ${hoveredCard === service.id
                                        ? `bg-gradient-to-br ${service.gradient}`
                                        : 'bg-transparent'
                                    }`}>
                                    <div className="h-full rounded-[22px] bg-[#111] p-6 sm:p-8 border border-white/10 group-hover:border-transparent transition-colors">
                                        {/* Icon */}
                                        <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${service.gradient} flex items-center justify-center text-white mb-6 transform group-hover:scale-110 transition-transform`}>
                                            {service.icon}
                                        </div>

                                        {/* Title */}
                                        <p className="text-xs font-mono text-gray-500 uppercase tracking-wider mb-1">
                                            {service.subtitle}
                                        </p>
                                        <h2 className="text-2xl sm:text-3xl font-bold text-white mb-3 group-hover:text-white transition-colors">
                                            {service.title}
                                        </h2>

                                        {/* Description */}
                                        <p className="text-gray-400 mb-6 text-sm sm:text-base">
                                            {service.description}
                                        </p>

                                        {/* Features */}
                                        <div className="flex flex-wrap gap-2 mb-6">
                                            {service.features.map((feature) => (
                                                <span
                                                    key={feature}
                                                    className="px-3 py-1 rounded-full bg-white/5 text-gray-400 text-xs font-medium"
                                                >
                                                    {feature}
                                                </span>
                                            ))}
                                        </div>

                                        {/* CTA */}
                                        <div className="flex items-center gap-2 text-noven-blue group-hover:text-white transition-colors font-semibold">
                                            <span>Explore</span>
                                            <ArrowRight size={18} className="group-hover:translate-x-2 transition-transform" />
                                        </div>
                                    </div>
                                </div>
                            </motion.button>
                        ))}
                    </div>

                    {/* Skip Link */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.8 }}
                        className="text-center mt-8"
                    >
                        <button
                            onClick={handleSelectWebsites}
                            className="text-gray-500 hover:text-gray-300 text-sm transition-colors"
                        >
                            I&apos;ll decide later →
                        </button>
                    </motion.div>
                </motion.div>
            </motion.div>
        </AnimatePresence>
    );
};

export default ServiceSelector;
