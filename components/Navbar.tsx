"use client";

import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight, Sun, Moon } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTheme } from './ThemeContext';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');
  const { isDark, toggleTheme } = useTheme();
  const pathname = usePathname();
  const router = useRouter();
  const isHomePage = pathname === '/';

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);

      // Update active section based on scroll position (only on homepage)
      if (isHomePage) {
        const sections = ['services', 'portfolio', 'our-process', 'why-us'];
        for (const section of sections) {
          const element = document.getElementById(section);
          if (element) {
            const rect = element.getBoundingClientRect();
            if (rect.top <= 100 && rect.bottom >= 100) {
              setActiveSection(section);
              break;
            }
          }
        }
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [isHomePage]);

  // Handle hash scrolling after navigation
  useEffect(() => {
    const hash = window.location.hash;
    if (hash && isHomePage) {
      // Small delay to ensure page is loaded
      setTimeout(() => {
        const element = document.getElementById(hash.slice(1));
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    }
  }, [pathname, isHomePage]);

  // Handle section link clicks
  const handleSectionClick = (e: React.MouseEvent<HTMLAnchorElement>, hash: string) => {
    if (isHomePage) {
      // On homepage, just scroll to section
      e.preventDefault();
      const element = document.getElementById(hash.slice(1));
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
    // On other pages, let the default navigation happen (goes to /#section)
  };

  const navLinks = [
    { name: 'Services', href: '/services', isPage: true },
    { name: 'Work', href: '/#portfolio', isSection: true },
    { name: 'Process', href: '/#our-process', isSection: true },
    { name: 'Why Us', href: '/#why-us', isSection: true },
    { name: 'Contact', href: '/contact', isPage: true },
    { name: 'Pricing', href: '/pricing', isPage: true },
  ];

  const menuVariants = {
    closed: {
      opacity: 0,
      y: -20,
      transition: { duration: 0.2 }
    },
    open: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.3, staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    closed: { opacity: 0, x: -20 },
    open: { opacity: 1, x: 0 }
  };

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${isScrolled ? 'py-3' : 'py-5'
          }`}
      >
        <div className={`mx-4 md:mx-8 rounded-full transition-all duration-500 ${isScrolled
            ? 'glass-dark shadow-lg'
            : 'bg-transparent'
          }`}>
          <div className="px-6 md:px-8 py-4 flex justify-between items-center">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2 group relative z-10">
              <motion.img
                src="/Assets/novenDesignsLogo.svg"
                alt="Noven Designs"
                className="h-10 md:h-14 w-auto"
                whileHover={{ scale: 1.02 }}
              />
            </Link>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center gap-1">
              {navLinks.map((link) => (
                link.isPage ? (
                  <Link
                    key={link.name}
                    href={link.href}
                    className={`relative px-5 py-2 text-sm font-medium tracking-wide transition-colors rounded-full ${pathname === link.href
                        ? isDark ? 'text-white' : 'text-noven-dark'
                        : isDark ? 'text-gray-400 hover:text-white' : 'text-noven-gray hover:text-noven-dark'
                      }`}
                  >
                    {pathname === link.href && (
                      <motion.div
                        layoutId="activeNav"
                        className={`absolute inset-0 rounded-full ${isDark ? 'bg-white/10' : 'bg-noven-blue/10'}`}
                        transition={{ type: "spring", duration: 0.5 }}
                      />
                    )}
                    <span className="relative z-10">{link.name}</span>
                  </Link>
                ) : (
                  <Link
                    key={link.name}
                    href={link.href}
                    onClick={(e) => handleSectionClick(e, link.href.replace('/', ''))}
                    className={`relative px-5 py-2 text-sm font-medium tracking-wide transition-colors rounded-full ${isHomePage && activeSection === link.href.split('#')[1]
                        ? isDark ? 'text-white' : 'text-noven-dark'
                        : isDark ? 'text-gray-400 hover:text-white' : 'text-noven-gray hover:text-noven-dark'
                      }`}
                  >
                    {isHomePage && activeSection === link.href.split('#')[1] && (
                      <motion.div
                        layoutId="activeNav"
                        className={`absolute inset-0 rounded-full ${isDark ? 'bg-white/10' : 'bg-noven-blue/10'}`}
                        transition={{ type: "spring", duration: 0.5 }}
                      />
                    )}
                    <span className="relative z-10">{link.name}</span>
                  </Link>
                )
              ))}
            </div>

            {/* Right Side - Theme Toggle & CTA */}
            <div className="hidden md:flex items-center gap-4">
              {/* Theme Toggle */}
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={toggleTheme}
                aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
                className={`p-3 rounded-full transition-colors ${isDark
                    ? 'bg-white/10 text-white hover:bg-white/20'
                    : 'bg-noven-dark/5 text-noven-dark hover:bg-noven-dark/10'
                  }`}
              >
                {isDark ? <Sun size={18} /> : <Moon size={18} />}
              </motion.button>

              {/* CTA Button */}
              <Link href="/contact">
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className={`flex items-center gap-2 px-6 py-3 rounded-full font-semibold text-sm transition-all duration-300 group cursor-pointer ${isDark
                      ? 'bg-white text-noven-dark hover:bg-noven-blue hover:text-white'
                      : 'bg-noven-blue text-white hover:bg-noven-dark'
                    }`}
                >
                  Start Project
                  <ArrowUpRight size={16} className="group-hover:rotate-45 transition-transform" />
                </motion.div>
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden flex items-center gap-3">
              <motion.button
                whileTap={{ scale: 0.9 }}
                onClick={toggleTheme}
                aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
                className={`p-2 rounded-full ${isDark ? 'text-white' : 'text-noven-dark'
                  }`}
              >
                {isDark ? <Sun size={20} /> : <Moon size={20} />}
              </motion.button>
              <motion.button
                whileTap={{ scale: 0.9 }}
                className={`relative z-50 w-10 h-10 flex items-center justify-center ${isDark ? 'text-white' : 'text-noven-dark'
                  }`}
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
                aria-expanded={isMobileMenuOpen}
              >
                <AnimatePresence mode="wait">
                  {isMobileMenuOpen ? (
                    <motion.div
                      key="close"
                      initial={{ rotate: -90, opacity: 0 }}
                      animate={{ rotate: 0, opacity: 1 }}
                      exit={{ rotate: 90, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <X size={24} />
                    </motion.div>
                  ) : (
                    <motion.div
                      key="menu"
                      initial={{ rotate: 90, opacity: 0 }}
                      animate={{ rotate: 0, opacity: 1 }}
                      exit={{ rotate: -90, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <Menu size={24} />
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.button>
            </div>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className={`fixed inset-0 z-40 backdrop-blur-xl md:hidden ${isDark ? 'bg-[#0a0a0f]/98' : 'bg-white/95'
              }`}
          >
            <motion.div
              variants={menuVariants}
              initial="closed"
              animate="open"
              exit="closed"
              className="flex flex-col items-center justify-center h-full gap-8"
            >
              {navLinks.map((link) => (
                <motion.div key={link.name} variants={itemVariants}>
                  <Link
                    href={link.href}
                    onClick={(e) => {
                      if (link.isSection && isHomePage) {
                        e.preventDefault();
                        const element = document.getElementById(link.href.split('#')[1]);
                        if (element) {
                          element.scrollIntoView({ behavior: 'smooth' });
                        }
                      }
                      setIsMobileMenuOpen(false);
                    }}
                    className={`text-4xl font-header font-bold transition-colors ${isDark ? 'text-white hover:text-noven-blue' : 'text-noven-dark hover:text-noven-blue'
                      }`}
                  >
                    {link.name}
                  </Link>
                </motion.div>
              ))}
              <motion.div variants={itemVariants}>
                <Link
                  href="/contact"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="mt-8 flex items-center gap-2 bg-noven-blue text-white px-8 py-4 rounded-full font-bold text-lg"
                >
                  Start Project
                  <ArrowUpRight size={20} />
                </Link>
              </motion.div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;