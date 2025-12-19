"use client";

import React, { useState, useRef } from 'react';
import { ArrowUpRight, Eye } from 'lucide-react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import { useTheme } from './ThemeContext';

interface Project {
  id: number;
  year: string;
  name: string;
  industry: string;
  category: string;
  image: string;
  awarded: boolean;
  description: string;
  link?: string;
}

const projects: Project[] = [
  {
    id: 1,
    year: '2025',
    name: 'Eggs & More',
    industry: 'Restaurant',
    category: 'B2C',
    image: '/Assets/eggsAndMoreWebsitePage.png',
    awarded: false,
    description: 'Modern restaurant website with online ordering',
    link: 'https://eggsandmorerajascuisine.com/'
  },
  {
    id: 2,
    year: '2025',
    name: 'Trim Team',
    industry: 'Lawn Care',
    category: 'B2B',
    image: '/Assets/trimTeamWebsite.png',
    awarded: false,
    description: 'Professional lawn care service platform',
    link: 'https://www.trimteamyyc.ca/'
  },
  {
    id: 3,
    year: '2025',
    name: 'Noven Designs',
    industry: 'Agency',
    category: 'B2B',
    image: '/Assets/novenDesignFrontPage.png',
    awarded: false,
    description: 'Creative web design agency portfolio'
  },
];

const categories = ['All', 'B2B', 'B2C'];

const Portfolio: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState('All');
  const [hoveredProject, setHoveredProject] = useState<number | null>(null);
  const { isDark } = useTheme();
  
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"]
  });
  
  const parallaxY = useTransform(scrollYProgress, [0, 1], [80, -80]);

  const filteredProjects = projects.filter(project => {
    if (activeCategory === 'All') return true;
    return project.category === activeCategory;
  });

  return (
    <section ref={sectionRef} id="portfolio" className={`py-24 md:py-32 relative overflow-hidden transition-colors duration-300 ${
      isDark ? 'bg-[#12121a]' : 'bg-gray-50'
    }`}>
      {/* Parallax Background Elements */}
      <motion.div 
        style={{ y: parallaxY }}
        className={`absolute -top-20 -right-20 w-40 h-40 rounded-full border-2 ${
          isDark ? 'border-white/5' : 'border-noven-blue/10'
        }`}
      />
      <motion.div 
        style={{ y: useTransform(scrollYProgress, [0, 1], [-50, 100]) }}
        className={`absolute bottom-1/4 -left-10 w-20 h-20 rounded-2xl rotate-12 ${
          isDark ? 'bg-noven-blue/10' : 'bg-noven-blue/5'
        }`}
      />
      {/* Background */}
      <div className={`absolute inset-0 ${
        isDark 
          ? 'bg-[linear-gradient(rgba(255,255,255,0.01)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.01)_1px,transparent_1px)]'
          : 'bg-[linear-gradient(rgba(0,0,0,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(0,0,0,0.02)_1px,transparent_1px)]'
      } bg-[size:80px_80px]`} />
      
      <div className="container mx-auto px-6 relative z-10">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-16">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="flex items-center gap-4 mb-6"
            >
              <span className="text-noven-blue font-mono text-sm tracking-widest">// SELECTED WORKS</span>
            </motion.div>
            
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className={`font-header text-5xl md:text-7xl lg:text-8xl font-black uppercase tracking-tighter leading-[0.9] ${
                isDark ? 'text-white' : 'text-noven-dark'
              }`}
            >
              Our <span className="gradient-text">Projects</span>
            </motion.h2>
          </div>

          {/* View All Button */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            whileHover={{ scale: 1.05 }}
            className={`hidden md:flex w-32 h-32 rounded-full border items-center justify-center text-center text-xs uppercase tracking-widest transition-all cursor-pointer group ${
              isDark 
                ? 'border-white/20 text-white/60 hover:bg-white hover:text-noven-dark hover:border-white'
                : 'border-noven-dark/20 text-noven-dark/60 hover:bg-noven-blue hover:text-white hover:border-noven-blue'
            }`}
          >
            <span className="flex flex-col items-center gap-2">
              <Eye size={20} className="opacity-60 group-hover:opacity-100" />
              View All<br/>Works
            </span>
          </motion.div>
        </div>

        {/* Category Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-wrap items-center gap-3 mb-12"
        >
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-6 py-3 rounded-full text-sm font-medium transition-all duration-300 ${
                activeCategory === category
                  ? isDark ? 'bg-white text-noven-dark' : 'bg-noven-blue text-white'
                  : isDark 
                    ? 'bg-white/5 text-gray-400 hover:bg-white/10 hover:text-white border border-white/10'
                    : 'bg-white text-noven-gray hover:bg-noven-blue/10 hover:text-noven-blue border border-gray-200'
              }`}
            >
              {category}
            </button>
          ))}
        </motion.div>

        {/* Projects List/Grid */}
        <div className="space-y-2">
          {/* Table Header */}
          <div className={`hidden md:grid grid-cols-12 gap-4 px-6 py-4 text-xs font-mono uppercase tracking-widest border-b ${
            isDark ? 'text-gray-500 border-white/10' : 'text-noven-gray border-noven-dark/10'
          }`}>
            <div className="col-span-1">Year</div>
            <div className="col-span-5">Project</div>
            <div className="col-span-3">Industry</div>
            <div className="col-span-3 text-right">Category</div>
          </div>

          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                className="group relative"
                onMouseEnter={() => setHoveredProject(project.id)}
                onMouseLeave={() => setHoveredProject(null)}
              >
                <a 
                  href={project.link || '#'}
                  target={project.link ? '_blank' : undefined}
                  rel={project.link ? 'noopener noreferrer' : undefined}
                  className={`grid grid-cols-12 gap-4 px-6 py-8 md:py-12 items-center border-b rounded-2xl transition-all duration-300 ${
                    isDark 
                      ? 'border-white/5 hover:bg-white/5' 
                      : 'border-gray-100 hover:bg-white hover:shadow-lg'
                  }`}
                >
                  {/* Year */}
                  <div className={`col-span-12 md:col-span-1 font-mono group-hover:text-noven-blue transition-colors ${
                    isDark ? 'text-gray-500' : 'text-noven-gray'
                  }`}>
                    {project.year}
                  </div>
                  
                  {/* Project Name */}
                  <div className="col-span-12 md:col-span-5 flex items-center gap-4">
                    <span className={`font-header text-2xl md:text-4xl font-bold group-hover:text-noven-blue transition-colors uppercase tracking-tight ${
                      isDark ? 'text-white' : 'text-noven-dark'
                    }`}>
                      {project.name}
                    </span>
                  </div>
                  
                  {/* Industry */}
                  <div className={`col-span-6 md:col-span-3 font-medium transition-colors ${
                    isDark ? 'text-gray-400 group-hover:text-white' : 'text-noven-gray group-hover:text-noven-dark'
                  }`}>
                    {project.industry}
                  </div>
                  
                  {/* Category & Arrow */}
                  <div className="col-span-6 md:col-span-3 flex items-center justify-end gap-4">
                    <span className={`text-sm px-4 py-1 rounded-full transition-all ${
                      isDark 
                        ? 'bg-white/5 text-gray-400 group-hover:bg-noven-blue/20 group-hover:text-noven-blue'
                        : 'bg-noven-blue/10 text-noven-gray group-hover:bg-noven-blue group-hover:text-white'
                    }`}>
                      {project.category}
                    </span>
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center transition-all ${
                      isDark 
                        ? 'bg-white/5 text-gray-400 group-hover:bg-white group-hover:text-noven-dark'
                        : 'bg-gray-100 text-noven-gray group-hover:bg-noven-blue group-hover:text-white'
                    }`}>
                      <ArrowUpRight size={18} className="group-hover:rotate-45 transition-transform" />
                    </div>
                  </div>
                </a>

                {/* Hover Image Preview - Desktop Only - Diagonal Pop Effect */}
                <AnimatePresence>
                  {hoveredProject === project.id && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.6, x: 50, y: 50, rotate: 8 }}
                      animate={{ opacity: 1, scale: 1, x: 0, y: 0, rotate: -6 }}
                      exit={{ opacity: 0, scale: 0.6, x: 50, y: 50, rotate: 8 }}
                      transition={{ type: 'spring', stiffness: 300, damping: 25 }}
                      className={`hidden lg:block absolute z-20 pointer-events-none rounded-2xl overflow-hidden w-[320px] h-[200px] -top-6 right-40 ${isDark ? 'bg-[#1a1a24]' : 'bg-gray-100'}`}
                      style={{
                        boxShadow: isDark 
                          ? '0 60px 120px -20px rgba(67, 155, 214, 0.4), 0 30px 60px -10px rgba(0, 0, 0, 0.6)'
                          : '0 60px 120px -20px rgba(67, 155, 214, 0.3), 0 30px 60px -10px rgba(0, 0, 0, 0.2)',
                        transform: 'perspective(1000px) rotateY(-5deg) rotateX(5deg)'
                      }}
                    >
                      <img 
                        src={project.image} 
                        alt={project.name} 
                        className="w-full h-full object-contain p-2"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                      <div className="absolute bottom-3 left-3 right-3">
                        <p className="text-white text-xs font-medium">{project.description}</p>
                      </div>
                      {/* Corner accent */}
                      <div className="absolute top-0 right-0 w-16 h-16 bg-noven-blue/20 blur-2xl" />
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* View All Mobile Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="md:hidden mt-12 flex justify-center"
        >
          <a 
            href="#"
            className={`flex items-center gap-3 px-8 py-4 rounded-full font-bold ${
              isDark ? 'bg-white text-noven-dark' : 'bg-noven-blue text-white'
            }`}
          >
            View All Projects
            <ArrowUpRight size={18} />
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default Portfolio;