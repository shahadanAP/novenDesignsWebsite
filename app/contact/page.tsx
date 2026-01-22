"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Contact from "@/components/Contact";
import { useTheme } from "@/components/ThemeContext";

export default function ContactPage() {
  const { isDark } = useTheme();

  return (
    <div className={`min-h-screen flex flex-col transition-colors duration-300 ${isDark ? 'bg-[#0a0a0f]' : 'bg-white'}`}>
      <Navbar />
      <main className="flex-grow pt-20">
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
