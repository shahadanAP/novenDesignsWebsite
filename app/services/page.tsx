"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useTheme } from "@/components/ThemeContext";
import { motion } from "framer-motion";
import dynamic from "next/dynamic";

// Import service components
import ServicesHero from "@/components/services/ServicesHero";

// Lazy load below-the-fold components
const WebsitePackageSection = dynamic(
  () => import("@/components/services/WebsitePackageSection"),
  { ssr: true }
);
const ImageEnhancementFull = dynamic(
  () => import("@/components/services/ImageEnhancementFull"),
  { ssr: true }
);
const PowerUpAddonsSection = dynamic(
  () => import("@/components/services/PowerUpAddonsSection"),
  { ssr: true }
);

export default function ServicesPage() {
  const { isDark } = useTheme();

  return (
    <div className={`min-h-screen flex flex-col transition-colors duration-300 ${isDark ? 'bg-[#0a0a0f]' : 'bg-white'}`}>
      <Navbar />
      <main className="flex-grow">
        <ServicesHero />
        <WebsitePackageSection />
        <ImageEnhancementFull />
        <PowerUpAddonsSection />

        {/* Final CTA Section */}
        <section className={`py-20 sm:py-28 relative overflow-hidden ${isDark ? 'bg-[#0a0a0f]' : 'bg-white'
          }`}>
          <div className={`absolute top-0 left-0 w-full h-px ${isDark ? 'bg-gradient-to-r from-transparent via-white/10 to-transparent' : 'bg-gradient-to-r from-transparent via-noven-blue/10 to-transparent'
            }`} />

          <div className="container mx-auto px-4 sm:px-6 text-center relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className={`font-header text-3xl sm:text-5xl font-black uppercase mb-6 ${isDark ? 'text-white' : 'text-noven-dark'
                }`}>
                Ready to Get Started?
              </h2>
              <p className={`text-lg max-w-2xl mx-auto mb-8 ${isDark ? 'text-gray-400' : 'text-noven-gray'
                }`}>
                Let's discuss your project and find the perfect solution for your business needs.
              </p>
              <motion.a
                href="/contact"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className={`inline-flex items-center gap-3 px-10 py-5 rounded-full font-bold text-lg transition-all ${isDark
                    ? 'bg-gradient-to-r from-noven-blue to-noven-accent text-white shadow-lg shadow-noven-blue/30'
                    : 'bg-noven-blue text-white hover:bg-noven-dark shadow-lg'
                  }`}
              >
                Contact Us Today
              </motion.a>
            </motion.div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
