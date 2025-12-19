"use client";

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTheme } from '@/components/ThemeContext';
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Portfolio from "@/components/Portfolio";
import WhyChooseUs from "@/components/WhyChooseUs";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import LoadingScreen from "@/components/LoadingScreen";

export default function Home() {
  const [loading, setLoading] = useState(true);
  const { isDark } = useTheme();

  return (
    <>
      <AnimatePresence mode="wait">
        {loading && (
          <LoadingScreen key="loader" onComplete={() => setLoading(false)} />
        )}
      </AnimatePresence>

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
          <Portfolio />
          <WhyChooseUs />
          <Contact />
        </main>
        <Footer />
      </motion.div>
    </>
  );
}
