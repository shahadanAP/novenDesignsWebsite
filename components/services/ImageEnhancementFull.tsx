"use client";

import React, { useState, useRef, useCallback, useEffect } from 'react';
import { Camera, Utensils, ShoppingBag, Home, Sparkles, ArrowRight, ChevronLeft, ChevronRight, Check, Star } from 'lucide-react';
import { motion } from 'framer-motion';
import { useTheme } from '../ThemeContext';
import Link from 'next/link';

interface ImagePair {
    id: number;
    before: string;
    after: string;
    label: string;
    category: string;
}

const allImagePairs: ImagePair[] = [
    { id: 1, before: '/Assets/enhancedImageFood/before1.webp', after: '/Assets/enhancedImageFood/after1.webp', label: 'Gourmet Breakfast', category: 'Food' },
    { id: 2, before: '/Assets/enhancedImageFood/before2.webp', after: '/Assets/enhancedImageFood/after2.webp', label: 'Restaurant Platter', category: 'Food' },
    { id: 3, before: '/Assets/enhancedImageFood/before3.webp', after: '/Assets/enhancedImageFood/after3.webp', label: 'Indian Cuisine', category: 'Food' },
    { id: 4, before: '/Assets/enhancedImageFood/before4.webp', after: '/Assets/enhancedImageFood/after4.webp', label: 'Product Shot', category: 'Product' },
    { id: 5, before: '/Assets/enhancedImageFood/before5.webp', after: '/Assets/enhancedImageFood/after5.webp', label: 'Food Display', category: 'Food' },
    { id: 6, before: '/Assets/enhancedImageFood/before6.webp', after: '/Assets/enhancedImageFood/after6.webp', label: 'Menu Item', category: 'Food' },
    { id: 7, before: '/Assets/enhancedImageFood/before7.webp', after: '/Assets/enhancedImageFood/after7.webp', label: 'Specialty Dish', category: 'Food' },
];

const ImageEnhancementFull: React.FC = () => {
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

    const handleMouseUp = () => setIsDragging(false);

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

    const handleTouchEnd = () => setIsDragging(false);

    const goToPrevious = () => {
        setCurrentPair((prev) => (prev - 1 + allImagePairs.length) % allImagePairs.length);
        setSliderPosition(50);
    };

    const goToNext = () => {
        setCurrentPair((prev) => (prev + 1) % allImagePairs.length);
        setSliderPosition(50);
    };

    const useCases = [
        { icon: Utensils, label: 'Food Photography', description: 'Make your dishes irresistible' },
        { icon: ShoppingBag, label: 'Product Shots', description: 'Showcase product details' },
        { icon: Home, label: 'Real Estate', description: 'Property photos that sell' },
        { icon: Camera, label: 'Social Media', description: 'Content that stands out' },
    ];

    return (
        <section id="image-enhancement" className={`py-20 sm:py-28 relative overflow-hidden transition-colors duration-300 ${isDark ? 'bg-[#0a0a0f]' : 'bg-white'
            }`}>
            {/* Background */}
            <div className={`absolute top-0 left-0 w-full h-px ${isDark ? 'bg-gradient-to-r from-transparent via-white/10 to-transparent' : 'bg-gradient-to-r from-transparent via-noven-blue/10 to-transparent'
                }`} />

            <div className={`absolute bottom-1/3 -left-60 w-[600px] h-[600px] rounded-full blur-[180px] pointer-events-none ${isDark ? 'bg-noven-accent/10' : 'bg-noven-accent/5'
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
                        <div className="w-8 sm:w-12 h-px bg-noven-accent" />
                        <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-noven-accent/10 text-noven-accent text-xs sm:text-sm font-semibold">
                            <Sparkles size={14} />
                            NEW SERVICE
                        </span>
                        <div className="w-8 sm:w-12 h-px bg-noven-accent" />
                    </motion.div>

                    <motion.h2
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className={`font-header text-3xl sm:text-5xl md:text-6xl font-black uppercase leading-tight mb-4 ${isDark ? 'text-white' : 'text-noven-dark'
                            }`}
                    >
                        Professional Image<br />
                        <span className="gradient-text">Enhancement</span>
                    </motion.h2>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className={`text-base sm:text-xl max-w-3xl mx-auto mb-8 ${isDark ? 'text-gray-400' : 'text-noven-gray'
                            }`}
                    >
                        Your phone captures the moment — we make it <strong>unforgettable</strong>.
                        Using our proprietary enhancement tools, we transform ordinary photos into
                        professional-grade 4K visuals that captivate your audience.
                    </motion.p>

                    {/* Use Cases */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.3 }}
                        className="flex flex-wrap justify-center gap-4 sm:gap-6"
                    >
                        {useCases.map((useCase, i) => (
                            <div
                                key={i}
                                className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${isDark
                                        ? 'bg-white/5 border border-white/10'
                                        : 'bg-white shadow-md border border-gray-100'
                                    }`}
                            >
                                <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${isDark ? 'bg-noven-blue/20' : 'bg-noven-blue/10'
                                    }`}>
                                    <useCase.icon size={20} className="text-noven-blue" />
                                </div>
                                <div className="text-left">
                                    <p className={`font-bold text-sm ${isDark ? 'text-white' : 'text-noven-dark'}`}>
                                        {useCase.label}
                                    </p>
                                    <p className={`text-xs ${isDark ? 'text-gray-500' : 'text-noven-gray'}`}>
                                        {useCase.description}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </motion.div>
                </div>

                {/* Single Optimized Slider */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.4 }}
                    className="max-w-5xl mx-auto mb-12"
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
                            {allImagePairs.map((pair, index) => (
                                <img
                                    key={`after-${pair.id}`}
                                    src={pair.after}
                                    alt={`${pair.label} - Enhanced`}
                                    className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-300 ${
                                        index === currentPair ? 'z-[1] opacity-100' : 'z-0 opacity-0'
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
                                {allImagePairs.map((pair, index) => (
                                    <img
                                        key={`before-${pair.id}`}
                                        src={pair.before}
                                        alt={`${pair.label} - Original`}
                                        className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-300 ${
                                            index === currentPair ? 'opacity-100' : 'opacity-0'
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
                                <div className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 sm:w-12 sm:h-12 rounded-full flex items-center justify-center shadow-xl bg-white transition-transform duration-150 ${isDragging ? 'scale-110' : 'scale-100'
                                    }`}>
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
                                {allImagePairs[currentPair].category} • {allImagePairs[currentPair].label}
                            </div>

                            {/* Image Counter */}
                            <div className={`absolute bottom-4 right-4 px-3 py-1.5 rounded-lg backdrop-blur-sm text-xs font-mono ${isDark ? 'bg-white/10 text-white' : 'bg-black/50 text-white'}`}>
                                {currentPair + 1} / {allImagePairs.length}
                            </div>
                        </div>

                        {/* Thumbnail Navigation */}
                        <div className="flex justify-center gap-2 mt-4 flex-wrap">
                            {allImagePairs.map((pair, i) => (
                                <button
                                    key={pair.id}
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
                                        loading="lazy"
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

                {/* CTA Section */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className={`max-w-3xl mx-auto rounded-3xl p-8 sm:p-12 text-center ${
                        isDark 
                            ? 'bg-gradient-to-br from-noven-blue/20 to-noven-accent/10 border border-noven-blue/30' 
                            : 'bg-gradient-to-br from-noven-blue/10 to-noven-accent/5 border border-noven-blue/20 shadow-xl'
                    }`}
                >
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-noven-accent/20 text-noven-accent text-sm font-semibold mb-4">
                        <Sparkles size={16} />
                        Transform Your Photos
                    </div>
                    <h3 className={`font-header text-2xl sm:text-4xl font-black uppercase mb-4 ${isDark ? 'text-white' : 'text-noven-dark'}`}>
                        Ready to Turn Your Photos<br />
                        <span className="gradient-text">Into Masterpieces?</span>
                    </h3>
                    <p className={`text-base sm:text-lg max-w-xl mx-auto mb-8 ${isDark ? 'text-gray-400' : 'text-noven-gray'}`}>
                        The more you order, the more you save. Check out our volume pricing and choose the perfect package for your needs.
                    </p>
                    <Link href="/pricing#image-enhancement">
                        <motion.div 
                            whileHover={{ scale: 1.02 }} 
                            whileTap={{ scale: 0.98 }}
                            className="inline-flex items-center gap-3 px-8 py-4 rounded-full font-bold text-base sm:text-lg cursor-pointer transition-all bg-gradient-to-r from-noven-blue to-noven-accent text-white shadow-lg hover:shadow-xl hover:shadow-noven-blue/30"
                        >
                            View Pricing & Packages
                            <ArrowRight size={20} />
                        </motion.div>
                    </Link>
                    <p className={`mt-6 text-sm ${isDark ? 'text-gray-500' : 'text-noven-gray'}`}>
                        Starting from <strong className="text-noven-accent">$10/image</strong> • 24-hour turnaround • Unlimited revisions
                    </p>
                </motion.div>
            </div>
        </section>
    );
};

export default ImageEnhancementFull;
