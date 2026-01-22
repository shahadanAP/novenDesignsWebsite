"use client";

import React, { useState, useEffect, useRef, Suspense } from 'react';
import { MessageSquare, Mail, MapPin, Send, CheckCircle, Phone } from 'lucide-react';
import { motion } from 'framer-motion';
import { useTheme } from './ThemeContext';
import { useSearchParams } from 'next/navigation';

// Inner component that uses useSearchParams
const ContactForm: React.FC = () => {
  const searchParams = useSearchParams();
  const sectionRef = useRef<HTMLElement>(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    budget: '$700 - $800',
    services: [] as string[],
    imagePackage: '',
    message: '',
    website: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [prefilledFromServices, setPrefilledFromServices] = useState(false);
  const { isDark } = useTheme();

  const budgetOptions = ['$700 - $800', '$800 - $900', '$900 - $1,000', '$1,000+'];
  const serviceOptions = ['Custom Design', 'Custom Email Setup', 'Emailing System', 'AI Quote Generator'];
  const imagePackageOptions = ['1-5 Images - $25/image', '6-20 Images - $20/image', '21-50 Images - $15/image', '51+ Images - $10/image'];

  // Pre-fill from URL params (from services page or pricing page)
  useEffect(() => {
    const servicesParam = searchParams.get('services');
    const budgetParam = searchParams.get('budget');
    const imagePackageParam = searchParams.get('imagePackage');
    
    if (servicesParam || budgetParam || imagePackageParam) {
      setFormData(prev => ({
        ...prev,
        services: servicesParam ? servicesParam.split(',').filter(s => serviceOptions.includes(s)) : prev.services,
        budget: budgetParam && budgetOptions.includes(budgetParam) ? budgetParam : prev.budget,
        imagePackage: imagePackageParam || prev.imagePackage
      }));
      setPrefilledFromServices(true);
      
      // Scroll to contact section after a small delay
      setTimeout(() => {
        sectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 100);
    }
  }, [searchParams]);

  const toggleService = (service: string) => {
    setFormData(prev => ({
      ...prev,
      services: prev.services.includes(service)
        ? prev.services.filter(s => s !== service)
        : [...prev.services, service]
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });
      
      if (response.ok) {
        setIsSubmitted(true);
      } else {
        // Still show success to user (email might have issues but we don't want to block them)
        setIsSubmitted(true);
      }
    } catch (error) {
      // Still show success to user
      setIsSubmitted(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section ref={sectionRef} id="contact" className={`py-24 md:py-32 relative overflow-hidden transition-colors duration-300 ${isDark ? 'bg-[#0a0a0f]' : 'bg-noven-light'}`}>
      <div className="absolute inset-0">
        <div className={`absolute top-1/4 -left-40 w-[600px] h-[600px] rounded-full blur-[150px] ${isDark ? 'bg-noven-blue/10' : 'bg-noven-blue/5'}`} />
        <div className={`absolute bottom-1/4 -right-40 w-[500px] h-[500px] rounded-full blur-[150px] ${isDark ? 'bg-noven-purple/10' : 'bg-noven-blue/5'}`} />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col lg:flex-row gap-16 lg:gap-24">
          <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="lg:w-2/5">
            <div className={`inline-flex items-center gap-3 rounded-full px-5 py-2.5 mb-8 ${isDark ? 'glass' : 'bg-white shadow-sm border border-gray-100'}`}>
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-noven-accent opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-noven-accent"></span>
              </span>
              <span className={`text-sm font-medium ${isDark ? 'text-gray-300' : 'text-noven-gray'}`}>Accepting New Projects</span>
            </div>

            <h2 className={`font-header text-5xl md:text-6xl lg:text-7xl font-black uppercase leading-[0.9] mb-8 ${isDark ? 'text-white' : 'text-noven-dark'}`}>
              Build Your<br/><span className="gradient-text">Online Identity</span>
            </h2>
            
            <p className={`text-xl max-w-lg mb-12 leading-relaxed ${isDark ? 'text-gray-400' : 'text-noven-gray'}`}>
              Premium web design at budget-friendly prices. Let's create an unforgettable online presence that truly represents your brand.
            </p>

            <div className="space-y-6">
              <motion.a href="mailto:novendesigns@gmail.com" whileHover={{ x: 5 }} className={`flex items-center gap-4 transition-colors group ${isDark ? 'text-gray-300 hover:text-white' : 'text-noven-gray hover:text-noven-dark'}`}>
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center border transition-all ${isDark ? 'bg-white/5 border-white/10 group-hover:border-noven-blue' : 'bg-white border-gray-200 group-hover:border-noven-blue'}`}>
                  <Mail size={22} className="group-hover:text-noven-blue transition-colors" />
                </div>
                <div>
                  <p className={`text-xs uppercase tracking-widest mb-1 ${isDark ? 'text-gray-500' : 'text-noven-gray/60'}`}>Email us</p>
                  <p className="font-semibold text-lg">novendesigns@gmail.com</p>
                </div>
              </motion.a>

              <motion.div whileHover={{ x: 5 }} className={`flex items-center gap-4 ${isDark ? 'text-gray-300' : 'text-noven-gray'}`}>
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center border ${isDark ? 'bg-white/5 border-white/10' : 'bg-white border-gray-200'}`}>
                  <MessageSquare size={22} />
                </div>
                <div>
                  <p className={`text-xs uppercase tracking-widest mb-1 ${isDark ? 'text-gray-500' : 'text-noven-gray/60'}`}>Response time</p>
                  <p className="font-semibold text-lg">Within 24 hours</p>
                </div>
              </motion.div>

              <motion.div whileHover={{ x: 5 }} className={`flex items-center gap-4 ${isDark ? 'text-gray-300' : 'text-noven-gray'}`}>
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center border ${isDark ? 'bg-white/5 border-white/10' : 'bg-white border-gray-200'}`}>
                  <MapPin size={22} />
                </div>
                <div>
                  <p className={`text-xs uppercase tracking-widest mb-1 ${isDark ? 'text-gray-500' : 'text-noven-gray/60'}`}>Based in</p>
                  <p className="font-semibold text-lg">Available Worldwide</p>
                </div>
              </motion.div>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 }} className="lg:w-3/5">
            {isSubmitted ? (
              <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className={`rounded-3xl p-12 text-center h-full flex flex-col items-center justify-center min-h-[500px] ${isDark ? 'glass' : 'bg-white shadow-xl border border-gray-100'}`}>
                <div className="w-20 h-20 rounded-full bg-noven-accent/20 flex items-center justify-center mb-6">
                  <CheckCircle size={40} className="text-noven-accent" />
                </div>
                <h3 className={`text-3xl font-header font-bold mb-4 ${isDark ? 'text-white' : 'text-noven-dark'}`}>Thank You!</h3>
                <p className={`text-lg max-w-md mb-4 ${isDark ? 'text-gray-400' : 'text-noven-gray'}`}>
                  We've received your request and will reach out to you within <strong className={isDark ? 'text-white' : 'text-noven-dark'}>24 hours</strong>.
                </p>
                <p className={`text-base max-w-md ${isDark ? 'text-gray-500' : 'text-noven-gray/80'}`}>
                  We'll contact you via <strong className="text-noven-blue">email</strong> or <strong className="text-noven-blue">phone call</strong> based on your preference.
                </p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className={`rounded-3xl p-8 md:p-10 relative overflow-hidden ${isDark ? 'glass' : 'bg-white shadow-xl border border-gray-100'}`}>
                <div className="absolute -top-20 -right-20 w-40 h-40 bg-noven-blue/20 rounded-full blur-[80px] pointer-events-none" />
                
                {prefilledFromServices ? (
                  <div className="mb-8">
                    <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium mb-4 ${isDark ? 'bg-noven-accent/20 text-noven-accent' : 'bg-noven-accent/10 text-noven-accent'}`}>
                      <CheckCircle size={16} />
                      Services Selected
                    </div>
                    <h3 className={`text-2xl font-header font-bold mb-2 ${isDark ? 'text-white' : 'text-noven-dark'}`}>Almost There!</h3>
                    <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-noven-gray'}`}>
                      We've pre-filled your service selections. Just add your contact info and any special requests below.
                    </p>
                  </div>
                ) : (
                  <h3 className={`text-2xl font-header font-bold mb-8 ${isDark ? 'text-white' : 'text-noven-dark'}`}>Project Details</h3>
                )}
                
                <div className="space-y-6">
                  <div className="hidden" aria-hidden="true">
                    <label className="sr-only" htmlFor="website">Website</label>
                    <input
                      id="website"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={formData.website}
                      onChange={(e) => setFormData({ ...formData, website: e.target.value })}
                    />
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className={`text-xs font-semibold uppercase tracking-widest ${isDark ? 'text-gray-400' : 'text-noven-gray'}`}>Name *</label>
                      <input type="text" required value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} placeholder="John Doe" className={`w-full border rounded-xl px-5 py-4 focus:outline-none focus:border-noven-blue transition-all ${isDark ? 'bg-white/5 border-white/10 text-white placeholder-gray-500' : 'bg-gray-50 border-gray-200 text-noven-dark placeholder-gray-400'}`} />
                    </div>
                    <div className="space-y-2">
                      <label className={`text-xs font-semibold uppercase tracking-widest ${isDark ? 'text-gray-400' : 'text-noven-gray'}`}>Email *</label>
                      <input type="email" required value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})} placeholder="john@company.com" className={`w-full border rounded-xl px-5 py-4 focus:outline-none focus:border-noven-blue transition-all ${isDark ? 'bg-white/5 border-white/10 text-white placeholder-gray-500' : 'bg-gray-50 border-gray-200 text-noven-dark placeholder-gray-400'}`} />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className={`text-xs font-semibold uppercase tracking-widest ${isDark ? 'text-gray-400' : 'text-noven-gray'}`}>Phone Number</label>
                      <div className="relative">
                        <Phone size={18} className={`absolute left-4 top-1/2 -translate-y-1/2 ${isDark ? 'text-gray-500' : 'text-gray-400'}`} />
                        <input type="tel" value={formData.phone} onChange={(e) => setFormData({...formData, phone: e.target.value})} placeholder="+1 (555) 123-4567" className={`w-full border rounded-xl pl-12 pr-5 py-4 focus:outline-none focus:border-noven-blue transition-all ${isDark ? 'bg-white/5 border-white/10 text-white placeholder-gray-500' : 'bg-gray-50 border-gray-200 text-noven-dark placeholder-gray-400'}`} />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label className={`text-xs font-semibold uppercase tracking-widest ${isDark ? 'text-gray-400' : 'text-noven-gray'}`}>Company (Optional)</label>
                      <input type="text" value={formData.company} onChange={(e) => setFormData({...formData, company: e.target.value})} placeholder="Your company name" className={`w-full border rounded-xl px-5 py-4 focus:outline-none focus:border-noven-blue transition-all ${isDark ? 'bg-white/5 border-white/10 text-white placeholder-gray-500' : 'bg-gray-50 border-gray-200 text-noven-dark placeholder-gray-400'}`} />
                    </div>
                  </div>

                  <div className="space-y-3">
                    <label className={`text-xs font-semibold uppercase tracking-widest ${isDark ? 'text-gray-400' : 'text-noven-gray'}`}>Services Interested In</label>
                    <div className="flex flex-wrap gap-3">
                      {serviceOptions.map((service) => (
                        <button key={service} type="button" onClick={() => toggleService(service)} className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all ${formData.services.includes(service) ? 'bg-noven-blue text-white' : isDark ? 'bg-white/5 text-gray-400 border border-white/10 hover:border-white/30' : 'bg-gray-50 text-noven-gray border border-gray-200 hover:border-noven-blue'}`}>{service}</button>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-3">
                    <label className={`text-xs font-semibold uppercase tracking-widest ${isDark ? 'text-gray-400' : 'text-noven-gray'}`}>Image Enhancement Package</label>
                    <div className="grid grid-cols-2 gap-3">
                      {imagePackageOptions.map((pkg) => (
                        <button key={pkg} type="button" onClick={() => setFormData({...formData, imagePackage: formData.imagePackage === pkg ? '' : pkg})} className={`px-4 py-3 rounded-xl text-xs sm:text-sm font-medium transition-all ${formData.imagePackage === pkg ? 'bg-noven-accent text-white' : isDark ? 'bg-white/5 text-gray-400 border border-white/10 hover:border-noven-accent/50' : 'bg-gray-50 text-noven-gray border border-gray-200 hover:border-noven-accent'}`}>{pkg}</button>
                      ))}
                    </div>
                    <p className={`text-xs ${isDark ? 'text-gray-500' : 'text-noven-gray/60'}`}>Optional - Select if you need image enhancement service</p>
                  </div>

                  <div className="space-y-3">
                    <label className={`text-xs font-semibold uppercase tracking-widest ${isDark ? 'text-gray-400' : 'text-noven-gray'}`}>Budget Range</label>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                      {budgetOptions.map((budget) => (
                        <button key={budget} type="button" onClick={() => setFormData({...formData, budget})} className={`px-4 py-3 rounded-xl text-sm font-medium transition-all ${formData.budget === budget ? (isDark ? 'bg-white text-noven-dark' : 'bg-noven-blue text-white') : isDark ? 'bg-white/5 text-gray-400 border border-white/10' : 'bg-gray-50 text-noven-gray border border-gray-200'}`}>{budget}</button>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className={`text-xs font-semibold uppercase tracking-widest ${isDark ? 'text-gray-400' : 'text-noven-gray'}`}>Project Details</label>
                    <textarea rows={4} value={formData.message} onChange={(e) => setFormData({...formData, message: e.target.value})} placeholder="Tell us about your project and any specific requirements..." className={`w-full border rounded-xl px-5 py-4 focus:outline-none focus:border-noven-blue transition-all resize-none ${isDark ? 'bg-white/5 border-white/10 text-white placeholder-gray-500' : 'bg-gray-50 border-gray-200 text-noven-dark placeholder-gray-400'}`} />
                  </div>

                  <motion.button type="submit" disabled={isSubmitting} whileHover={{ scale: 1.01 }} whileTap={{ scale: 0.99 }} className={`w-full py-5 rounded-xl font-bold text-lg flex items-center justify-center gap-3 transition-all duration-300 disabled:opacity-50 ${isDark ? 'bg-white text-noven-dark hover:bg-noven-blue hover:text-white' : 'bg-noven-blue text-white hover:bg-noven-dark'}`}>
                    {isSubmitting ? (<><div className="w-5 h-5 border-2 border-current/30 border-t-current rounded-full animate-spin" />Sending...</>) : (<>Get A Free Quote<Send size={18} /></>)}
                  </motion.button>

                  <p className={`text-center text-sm ${isDark ? 'text-gray-500' : 'text-noven-gray/60'}`}>We respond within 24 hours via email or call. No spam.</p>
                </div>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

// Wrapper component with Suspense for useSearchParams
const Contact: React.FC = () => {
  return (
    <Suspense fallback={<div className="py-24 md:py-32" />}>
      <ContactForm />
    </Suspense>
  );
};

export default Contact;
