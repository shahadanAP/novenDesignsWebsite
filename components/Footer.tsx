"use client";

import React from 'react';
import { Instagram, Twitter, Linkedin, Github, ArrowUpRight, Heart, Mail } from 'lucide-react';
import { motion } from 'framer-motion';
import { useTheme } from './ThemeContext';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();
  const { isDark } = useTheme();

  const footerLinks = {
    explore: [
      { name: 'Services', href: '#services' },
      { name: 'Portfolio', href: '#portfolio' },
      { name: 'Why Us', href: '#why-us' },
      { name: 'Contact', href: '#contact' },
    ],
    services: [
      { name: 'Web Design', href: '#' },
      { name: 'Development', href: '#' },
      { name: 'SEO', href: '#' },
      { name: 'Branding', href: '#' },
    ],
    company: [
      { name: 'About', href: '#' },
      { name: 'Careers', href: '#' },
      { name: 'Blog', href: '#' },
      { name: 'Contact', href: '#contact' },
    ]
  };

  const socialLinks = [
    { icon: Instagram, href: 'https://www.instagram.com/novendesigns/', label: 'Instagram' },
    { icon: Twitter, href: '#', label: 'Twitter' },
    { icon: Linkedin, href: '#', label: 'LinkedIn' },
    { icon: Github, href: '#', label: 'GitHub' },
  ];

  return (
    <footer className={`relative overflow-hidden transition-colors duration-300 ${
      isDark ? 'bg-[#0a0a0f]' : 'bg-gray-50'
    }`}>
      {/* Top Border */}
      <div className={`h-px ${
        isDark 
          ? 'bg-gradient-to-r from-transparent via-white/10 to-transparent'
          : 'bg-gradient-to-r from-transparent via-noven-dark/10 to-transparent'
      }`} />
      
      {/* CTA Section */}
      <div className="container mx-auto px-6 py-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className={`relative rounded-3xl p-12 md:p-16 overflow-hidden ${
            isDark 
              ? 'bg-gradient-to-br from-noven-blue/20 to-noven-purple/20'
              : 'bg-gradient-to-br from-noven-blue to-noven-blue/80'
          }`}
        >
          {/* Background Decoration */}
          <div className={`absolute top-0 right-0 w-80 h-80 rounded-full blur-[100px] pointer-events-none ${
            isDark ? 'bg-noven-blue/20' : 'bg-white/20'
          }`} />
          <div className={`absolute bottom-0 left-0 w-60 h-60 rounded-full blur-[80px] pointer-events-none ${
            isDark ? 'bg-noven-purple/20' : 'bg-white/10'
          }`} />
          
          <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-8">
            <div className="text-center lg:text-left">
              <h2 className="font-header text-4xl md:text-5xl lg:text-6xl font-black text-white uppercase mb-4">
                You Deserve A<br/>
                <span className={isDark ? 'gradient-text' : 'text-white/90'}>Better Website</span>
              </h2>
              <p className={`text-lg max-w-lg ${isDark ? 'text-gray-400' : 'text-white/80'}`}>
                Let's create something extraordinary together. Start your project today.
              </p>
            </div>
            <motion.a
              href="/#contact"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className={`flex items-center gap-3 px-10 py-5 rounded-full font-bold text-lg transition-all shrink-0 ${
                isDark 
                  ? 'bg-white text-noven-dark hover:bg-noven-blue hover:text-white'
                  : 'bg-white text-noven-blue hover:bg-noven-dark hover:text-white'
              }`}
            >
              Start Your Project
              <ArrowUpRight size={20} />
            </motion.a>
          </div>
        </motion.div>
      </div>

      {/* Main Footer Content */}
      <div className="container mx-auto px-6 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-16">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <a href="#" className="inline-flex items-center gap-3 mb-6">
              <img src="/Assets/novenDesignsLogo.svg" alt="Noven Designs" className="h-10 w-auto" />
            </a>
            <p className={`mb-8 max-w-sm leading-relaxed ${isDark ? 'text-gray-400' : 'text-noven-gray'}`}>
              We create stunning, high-converting websites that tell your story and transform visitors into loyal customers.
            </p>
            
            {/* Newsletter */}
            <div className="mb-8">
              <p className={`text-sm font-semibold mb-4 ${isDark ? 'text-white' : 'text-noven-dark'}`}>Stay Updated</p>
              <div className="flex gap-2">
                <input 
                  type="email" 
                  placeholder="Enter your email"
                  className={`flex-1 border rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-noven-blue transition-all ${
                    isDark 
                      ? 'bg-white/5 border-white/10 text-white placeholder-gray-500'
                      : 'bg-white border-gray-200 text-noven-dark placeholder-gray-400'
                  }`}
                />
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="bg-noven-blue text-white px-5 py-3 rounded-xl hover:bg-noven-dark transition-all"
                  aria-label="Subscribe to newsletter"
                >
                  <Mail size={18} />
                </motion.button>
              </div>
            </div>

            {/* Social Links */}
            <div className="flex gap-3">
              {socialLinks.map((social) => {
                const Icon = social.icon;
                return (
                  <motion.a
                    key={social.label}
                    href={social.href}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    className={`w-11 h-11 rounded-xl flex items-center justify-center transition-all border ${
                      isDark 
                        ? 'bg-white/5 text-gray-400 border-white/5 hover:bg-noven-blue hover:text-white hover:border-noven-blue'
                        : 'bg-white text-noven-gray border-gray-200 hover:bg-noven-blue hover:text-white hover:border-noven-blue'
                    }`}
                    aria-label={social.label}
                  >
                    <Icon size={18} />
                  </motion.a>
                );
              })}
            </div>
          </div>

          {/* Links Columns */}
          <div>
            <h3 className={`font-semibold uppercase tracking-widest text-sm mb-6 ${isDark ? 'text-white' : 'text-noven-dark'}`}>Explore</h3>
            <ul className="space-y-4">
              {footerLinks.explore.map((link) => (
                <li key={link.name}>
                  <a 
                    href={link.href}
                    className={`text-sm flex items-center gap-2 group transition-colors ${
                      isDark ? 'text-gray-400 hover:text-white' : 'text-noven-gray hover:text-noven-blue'
                    }`}
                  >
                    {link.name}
                    <ArrowUpRight size={12} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className={`font-semibold uppercase tracking-widest text-sm mb-6 ${isDark ? 'text-white' : 'text-noven-dark'}`}>Services</h3>
            <ul className="space-y-4">
              {footerLinks.services.map((link) => (
                <li key={link.name}>
                  <a 
                    href={link.href}
                    className={`text-sm flex items-center gap-2 group transition-colors ${
                      isDark ? 'text-gray-400 hover:text-white' : 'text-noven-gray hover:text-noven-blue'
                    }`}
                  >
                    {link.name}
                    <ArrowUpRight size={12} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className={`font-semibold uppercase tracking-widest text-sm mb-6 ${isDark ? 'text-white' : 'text-noven-dark'}`}>Company</h3>
            <ul className="space-y-4">
              {footerLinks.company.map((link) => (
                <li key={link.name}>
                  <a 
                    href={link.href}
                    className={`text-sm flex items-center gap-2 group transition-colors ${
                      isDark ? 'text-gray-400 hover:text-white' : 'text-noven-gray hover:text-noven-blue'
                    }`}
                  >
                    {link.name}
                    <ArrowUpRight size={12} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className={`border-t pt-8 ${isDark ? 'border-white/5' : 'border-gray-200'}`}>
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className={`text-sm flex items-center gap-2 ${isDark ? 'text-gray-500' : 'text-noven-gray'}`}>
              © {currentYear} Noven Designs. Made with <Heart size={14} className="text-red-500" fill="currentColor" /> for ambitious brands.
            </p>
            <div className={`flex items-center gap-6 text-sm ${isDark ? 'text-gray-500' : 'text-noven-gray'}`}>
              <a href="#" className={`transition-colors ${isDark ? 'hover:text-white' : 'hover:text-noven-blue'}`}>Privacy Policy</a>
              <a href="#" className={`transition-colors ${isDark ? 'hover:text-white' : 'hover:text-noven-blue'}`}>Terms of Service</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;