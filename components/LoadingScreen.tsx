"use client";

import { motion } from 'framer-motion';
import { useEffect } from 'react';
import Image from 'next/image';
import { useTheme } from './ThemeContext';

interface LoadingScreenProps {
  onComplete: () => void;
}

export default function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const { isDark } = useTheme();

  useEffect(() => {
    // Reduced loading time for better LCP performance
    const timer = setTimeout(() => {
      onComplete();
    }, 800);

    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className={`fixed inset-0 z-50 flex items-center justify-center transition-colors duration-300 ${
        isDark ? 'bg-[#0a0a0f]' : 'bg-white'
      }`}
    >
      <div className="flex flex-col items-center">
        {/* Logo Animation */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="mb-8"
        >
          <Image
            src="/Assets/novenDesignsLogo.svg"
            alt="Noven Designs Logo"
            width={200}
            height={200}
            priority
          />
        </motion.div>

        {/* Loading Bar */}
        <div className={`w-64 h-1 rounded-full overflow-hidden ${
          isDark ? 'bg-gray-800' : 'bg-gray-200'
        }`}>
          <motion.div
            initial={{ width: "0%" }}
            animate={{ width: "100%" }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="h-full bg-gradient-to-r from-blue-500 to-cyan-400 rounded-full"
          />
        </div>

        {/* Loading Text */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className={`mt-4 text-sm ${
            isDark ? 'text-gray-400' : 'text-gray-500'
          }`}
        >
          Crafting digital experiences...
        </motion.p>
      </div>
    </motion.div>
  );
}
