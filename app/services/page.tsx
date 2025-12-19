"use client";

import Navbar from "@/components/Navbar";
import Services from "@/components/Services";
import Footer from "@/components/Footer";
import { useTheme } from "@/components/ThemeContext";
import { motion } from "framer-motion";

export default function ServicesPage() {
  const { isDark } = useTheme();

  return (
    <div className={`min-h-screen flex flex-col transition-colors duration-300 ${isDark ? 'bg-[#0a0a0f]' : 'bg-white'}`}>
      <Navbar />
      <main className="flex-grow pt-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <Services />
        </motion.div>
      </main>
      <Footer />
    </div>
  );
}
