"use client";

import { useState } from 'react';
import dynamic from 'next/dynamic';
import { motion, AnimatePresence } from 'framer-motion';
import { useTheme } from '@/components/ThemeContext';
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import LoadingScreen from "@/components/LoadingScreen";
import ServiceSelector from "@/components/ServiceSelector";

// Lazy load below-the-fold components to reduce initial bundle
const Services = dynamic(() => import("@/components/Services"), { ssr: true });
const ImageEnhancementPreview = dynamic(() => import("@/components/ImageEnhancementPreview"), { ssr: true });
const Portfolio = dynamic(() => import("@/components/Portfolio"), { ssr: true });
const WhyChooseUs = dynamic(() => import("@/components/WhyChooseUs"), { ssr: true });
const Footer = dynamic(() => import("@/components/Footer"), { ssr: true });


export default function Home() {
  const [loading, setLoading] = useState(true);
  const [showSelector, setShowSelector] = useState(true);
  const { isDark } = useTheme();

  const handleSelectWebsites = () => {
    setShowSelector(false);
  };

  return (
    <>
      <AnimatePresence mode="wait">
        {loading && (
          <LoadingScreen key="loader" onComplete={() => setLoading(false)} />
        )}
      </AnimatePresence>

      {/* Service Selector Modal */}
      {!loading && showSelector && (
        <ServiceSelector onSelectWebsites={handleSelectWebsites} />
      )}

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: loading ? 0 : 1 }}
        transition={{ duration: 0.5 }}
        className={`min-h-screen flex flex-col transition-colors duration-300 ${isDark ? 'bg-[#0a0a0f]' : 'bg-white'}`}
      >
        <Navbar />
        <main className="flex-grow">
          <Hero />
          <Services />
          <ImageEnhancementPreview />
          <Portfolio />
          <WhyChooseUs />
        </main>
        <Footer />
      </motion.div>
    </>
  );
}

