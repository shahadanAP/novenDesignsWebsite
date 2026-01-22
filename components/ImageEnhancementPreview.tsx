"use client";

import React, { useState, useRef, useEffect, useCallback } from 'react';
import { ArrowRight, Sparkles, Zap, Clock, RefreshCw, ChevronLeft, ChevronRight, Camera, TrendingUp } from 'lucide-react';
import { motion } from 'framer-motion';
import { useTheme } from './ThemeContext';
import Link from 'next/link';

interface ImagePair {
    before: string;
    after: string;
    label: string;
    category: string;
}

const imagePairs: ImagePair[] = [
    { before: '/Assets/enhancedImageFood/before1.webp', after: '/Assets/enhancedImageFood/after1.webp', label: 'Gourmet Breakfast', category: 'Food' },
    { before: '/Assets/enhancedImageFood/before2.webp', after: '/Assets/enhancedImageFood/after2.webp', label: 'Restaurant Platter', category: 'Food' },
    { before: '/Assets/enhancedImageFood/before3.webp', after: '/Assets/enhancedImageFood/after3.webp', label: 'Indian Cuisine', category: 'Food' },
    { before: '/Assets/enhancedImageFood/before4.webp', after: '/Assets/enhancedImageFood/after4.webp', label: 'Product Shot', category: 'Product' },
    { before: '/Assets/enhancedImageFood/before5.webp', after: '/Assets/enhancedImageFood/after5.webp', label: 'Food Display', category: 'Food' },
];

const ImageEnhancementPreview: React.FC = () => {
    const { isDark } = useTheme();
    const [currentPair, setCurrentPair] = useState(0);
    const [sliderPosition, setSliderPosition] = useState(50);
    const [isDragging, setIsDragging] = useState(false);
    const [hasInteracted, setHasInteracted] = useState(false);
    const containerRef = useRef<HTMLDivElement>(null);
    const hasAnimatedRef = useRef(false);

    // Animate slider on initial load only to teach interaction
    useEffect(() => {
        if (hasInteracted || hasAnimatedRef.current) return;
        hasAnimatedRef.current = true;

        let cancelled = false;
        const animateSlider = async () => {
            await new Promise(resolve => setTimeout(resolve, 1000));
            if (cancelled || hasInteracted) return;
            setSliderPosition(25);
            await new Promise(resolve => setTimeout(resolve, 500));
            if (cancelled || hasInteracted) return;
            setSliderPosition(75);
            await new Promise(resolve => setTimeout(resolve, 500));
            if (cancelled || hasInteracted) return;
            setSliderPosition(50);
        };

        animateSlider();
        return () => { cancelled = true; };
    }, [hasInteracted]);

    const handleMove = useCallback((clientX: number) => {
        if (!containerRef.current) return;

        const rect = containerRef.current.getBoundingClientRect();
        const x = clientX - rect.left;
        const percentage = Math.max(5, Math.min(95, (x / rect.width) * 100));
        setSliderPosition(percentage);
    }, []);

    const handleMouseDown = () => {
        setIsDragging(true);
        setHasInteracted(true);
    };

    const handleMouseUp = () => {
        setIsDragging(false);
    };

    const handleMouseMove = (e: React.MouseEvent) => {
        if (!isDragging) return;
        handleMove(e.clientX);
    };

    const handleTouchStart = () => {
        setIsDragging(true);
        setHasInteracted(true);
    };

    const handleTouchMove = (e: React.TouchEvent) => {
        if (!isDragging || !e.touches[0]) return;
        handleMove(e.touches[0].clientX);
    };

    const handleTouchEnd = () => {
        setIsDragging(false);
    };

    const goToPrevious = () => {
        setCurrentPair((prev) => (prev - 1 + imagePairs.length) % imagePairs.length);
        setSliderPosition(50);
    };

    const goToNext = () => {
        setCurrentPair((prev) => (prev + 1) % imagePairs.length);
        setSliderPosition(50);
    };

    const features = [
        { icon: Camera, text: '4K Resolution' },
        { icon: Clock, text: '24h Turnaround' },
        { icon: RefreshCw, text: 'Free Revisions' },
        { icon: TrendingUp, text: '3x More Engagement' },
    ];

    const stats = [
        { value: '500+', label: 'Photos Enhanced' },
        { value: '98%', label: 'Client Satisfaction' },
        { value: '4K', label: 'Output Quality' },
    ];

    return (
        <section className={`py-20 sm:py-28 relative overflow-hidden transition-colors duration-300 ${isDark ? 'bg-[#0a0a0f]' : 'bg-gradient-to-b from-white to-noven-light'
            }`}>
            {/* Background Elements */}
            <div className={`absolute top-0 left-0 w-full h-px ${isDark ? 'bg-gradient-to-r from-transparent via-white/10 to-transparent' : 'bg-gradient-to-r from-transparent via-noven-blue/10 to-transparent'
                }`} />

            <div className={`absolute top-1/3 -right-40 w-[500px] h-[500px] rounded-full blur-[150px] pointer-events-none ${isDark ? 'bg-noven-purple/15' : 'bg-noven-blue/10'
                }`} />

            <div className={`absolute bottom-0 -left-40 w-[400px] h-[400px] rounded-full blur-[120px] pointer-events-none ${isDark ? 'bg-noven-blue/10' : 'bg-noven-accent/10'
                }`} />

            <div className="container mx-auto px-4 sm:px-6 relative z-10">
                {/* Header */}
                <div className="text-center mb-10 sm:mb-14">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="flex items-center justify-center gap-3 mb-4"
                    >
                        <div className="w-8 sm:w-12 h-px bg-noven-accent" />
                        <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-noven-accent/10 text-noven-accent text-xs sm:text-sm font-semibold">
                            <Zap size={14} className="animate-pulse" />
                            PROFESSIONAL SERVICE
                        </span>
                        <div className="w-8 sm:w-12 h-px bg-noven-accent" />
                    </motion.div>

                    <motion.h2
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className={`font-header text-3xl sm:text-5xl md:text-6xl font-black uppercase leading-tight mb-4 sm:mb-6 ${isDark ? 'text-white' : 'text-noven-dark'
                            }`}
                    >
                        Your Phone Photos,<br />
                        <span className="gradient-text">Studio Quality</span>
                    </motion.h2>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className={`text-base sm:text-xl max-w-2xl mx-auto mb-6 ${isDark ? 'text-gray-400' : 'text-noven-gray'
                            }`}
                    >
                        Stop losing customers to bad photos. We transform your everyday phone shots into 
                        <strong className="text-noven-blue"> scroll-stopping visuals</strong> that drive sales and build trust.
                    </motion.p>

                    {/* Feature Badges */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.3 }}
                        className="flex flex-wrap justify-center gap-2 sm:gap-3"
                    >
                        {features.map((feature, i) => (
                            <div
                                key={i}
                                className={`flex items-center gap-2 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm font-medium transition-all ${isDark
                                        ? 'bg-white/5 text-white border border-white/10'
                                        : 'bg-white text-noven-dark shadow-md border border-gray-100'
                                    }`}
                            >
                                <feature.icon size={14} className="text-noven-blue" />
                                {feature.text}
                            </div>
                        ))}
                    </motion.div>
                </div>

                {/* Main Carousel Section */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.4 }}
                    className="max-w-5xl mx-auto mb-10"
                >
                    <div className="relative">
                        {/* Navigation Arrows */}
                        <button
                            onClick={goToPrevious}
                            className={`absolute left-2 sm:-left-4 lg:-left-14 top-1/2 -translate-y-1/2 z-20 w-10 h-10 sm:w-12 sm:h-12 rounded-full flex items-center justify-center transition-all ${isDark
                                    ? 'bg-white/10 hover:bg-white/20 text-white backdrop-blur-sm'
                                    : 'bg-white hover:bg-gray-50 text-noven-dark shadow-lg'
                                }`}
                            aria-label="Previous image"
                        >
                            <ChevronLeft size={24} />
                        </button>

                        <button
                            onClick={goToNext}
                            className={`absolute right-2 sm:-right-4 lg:-right-14 top-1/2 -translate-y-1/2 z-20 w-10 h-10 sm:w-12 sm:h-12 rounded-full flex items-center justify-center transition-all ${isDark
                                    ? 'bg-white/10 hover:bg-white/20 text-white backdrop-blur-sm'
                                    : 'bg-white hover:bg-gray-50 text-noven-dark shadow-lg'
                                }`}
                            aria-label="Next image"
                        >
                            <ChevronRight size={24} />
                        </button>

                        {/* Main Slider */}
                        <div
                            ref={containerRef}
                            className={`relative aspect-[4/3] sm:aspect-[16/10] rounded-2xl sm:rounded-3xl overflow-hidden cursor-ew-resize shadow-2xl select-none ${isDark ? 'shadow-noven-blue/20' : 'shadow-noven-blue/30'
                                }`}
                            onMouseDown={handleMouseDown}
                            onMouseUp={handleMouseUp}
                            onMouseLeave={handleMouseUp}
                            onMouseMove={handleMouseMove}
                            onTouchStart={handleTouchStart}
                            onTouchMove={handleTouchMove}
                            onTouchEnd={handleTouchEnd}
                        >
                            {/* All After Images (Background) - Stacked, only current visible */}
                            {imagePairs.map((pair, index) => (
                                <img
                                    key={`after-${index}`}
                                    src={pair.after}
                                    alt={`${pair.label} - Enhanced`}
                                    className={`absolute inset-0 w-full h-full object-cover ${
                                        index === currentPair ? 'z-[1] visible' : 'z-0 invisible'
                                    }`}
                                    draggable={false}
                                    loading={index === 0 ? 'eager' : 'lazy'}
                                />
                            ))}

                            {/* All Before Images (Clipped) - Stacked, only current visible */}
                            <div
                                className="absolute inset-0 overflow-hidden pointer-events-none z-[2]"
                                style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
                            >
                                {imagePairs.map((pair, index) => (
                                    <img
                                        key={`before-${index}`}
                                        src={pair.before}
                                        alt={`${pair.label} - Original`}
                                        className={`absolute inset-0 w-full h-full object-cover ${
                                            index === currentPair ? 'visible' : 'invisible'
                                        }`}
                                        draggable={false}
                                        loading={index === 0 ? 'eager' : 'lazy'}
                                    />
                                ))}
                            </div>

                            {/* Slider Handle */}
                            <div
                                className="absolute top-0 bottom-0 w-0.5 bg-white z-10 shadow-[0_0_8px_rgba(0,0,0,0.3)]"
                                style={{ left: `${sliderPosition}%`, transform: 'translateX(-50%)' }}
                            >
                                {/* Handle Knob */}
                                <div 
                                    className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 sm:w-12 sm:h-12 rounded-full flex items-center justify-center shadow-xl bg-white transition-transform duration-150 ${isDragging ? 'scale-110' : 'scale-100'}`}
                                >
                                    <div className="flex gap-0.5">
                                        <div className="w-0.5 h-4 bg-noven-blue rounded-full" />
                                        <div className="w-0.5 h-4 bg-noven-blue rounded-full" />
                                    </div>
                                </div>
                            </div>

                            {/* Labels */}
                            <div className="absolute top-4 left-4 px-3 py-1.5 rounded-full bg-black/70 backdrop-blur-sm text-white text-xs sm:text-sm font-medium flex items-center gap-2">
                                <span className="w-2 h-2 rounded-full bg-gray-400"></span>
                                Original
                            </div>
                            <div className="absolute top-4 right-4 px-3 py-1.5 rounded-full bg-gradient-to-r from-noven-blue to-noven-accent backdrop-blur-sm text-white text-xs sm:text-sm font-medium flex items-center gap-2">
                                <Sparkles size={12} />
                                Enhanced
                            </div>

                            {/* Category Badge */}
                            <div className={`absolute bottom-4 left-4 px-3 py-1.5 rounded-lg backdrop-blur-sm text-xs font-medium ${isDark ? 'bg-white/10 text-white' : 'bg-black/50 text-white'}`}>
                                {imagePairs[currentPair].category} • {imagePairs[currentPair].label}
                            </div>

                            {/* Image Counter */}
                            <div className={`absolute bottom-4 right-4 px-3 py-1.5 rounded-lg backdrop-blur-sm text-xs font-mono ${isDark ? 'bg-white/10 text-white' : 'bg-black/50 text-white'}`}>
                                {currentPair + 1} / {imagePairs.length}
                            </div>
                        </div>

                        {/* Thumbnail Navigation */}
                        <div className="flex justify-center gap-2 mt-4">
                            {imagePairs.map((pair, i) => (
                                <button
                                    key={i}
                                    onClick={() => {
                                        setCurrentPair(i);
                                        setSliderPosition(50);
                                    }}
                                    className={`relative w-12 h-12 sm:w-16 sm:h-16 rounded-lg overflow-hidden transition-all ${i === currentPair
                                            ? 'ring-2 ring-noven-blue ring-offset-2 scale-105'
                                            : 'opacity-60 hover:opacity-100'
                                        } ${isDark ? 'ring-offset-[#0a0a0f]' : 'ring-offset-white'}`}
                                    aria-label={`View ${pair.label}`}
                                >
                                    <img
                                        src={pair.after}
                                        alt={pair.label}
                                        className="w-full h-full object-cover"
                                    />
                                </button>
                            ))}
                        </div>

                        {/* Instruction */}
                        <motion.p
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.6 }}
                            className={`text-center text-sm mt-3 ${isDark ? 'text-gray-500' : 'text-noven-gray/70'}`}
                        >
                            ← Drag the slider to reveal the transformation →
                        </motion.p>
                    </div>
                </motion.div>

                {/* Stats Row */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.5 }}
                    className="flex justify-center gap-6 sm:gap-12 mb-10"
                >
                    {stats.map((stat, i) => (
                        <div key={i} className="text-center">
                            <div className={`text-2xl sm:text-3xl font-black ${isDark ? 'text-white' : 'text-noven-dark'}`}>
                                {stat.value}
                            </div>
                            <div className={`text-xs sm:text-sm ${isDark ? 'text-gray-500' : 'text-noven-gray'}`}>
                                {stat.label}
                            </div>
                        </div>
                    ))}
                </motion.div>

                {/* Pricing Preview & CTA */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.6 }}
                    className="text-center"
                >
                    <Link href="/services#image-enhancement">
                        <motion.div
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            className={`inline-flex items-center gap-3 px-8 py-4 rounded-full font-bold text-base sm:text-lg transition-all cursor-pointer ${isDark
                                    ? 'bg-gradient-to-r from-noven-blue to-noven-accent text-white shadow-lg shadow-noven-blue/30 hover:shadow-xl hover:shadow-noven-blue/40'
                                    : 'bg-noven-blue text-white hover:bg-noven-dark shadow-lg hover:shadow-xl'
                                }`}
                        >
                            See All Transformations
                            <ArrowRight size={18} />
                        </motion.div>
                    </Link>

                    <p className={`mt-4 text-sm ${isDark ? 'text-gray-500' : 'text-noven-gray'}`}>
                        24-hour delivery • Unlimited revisions • 100% satisfaction guaranteed
                    </p>
                </motion.div>
            </div>
        </section>
    );
};

export default ImageEnhancementPreview;
