import React, { useState, useEffect } from 'react';
import { Menu, X, Calendar, ClipboardList } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { getCmsConfig } from '../lib/cmsState';

interface HeaderProps {
  onOpenConsultation: () => void;
  onOpenAppointmentsList: () => void;
  appointmentsCount: number;
}

export default function Header({ onOpenConsultation, onOpenAppointmentsList, appointmentsCount }: HeaderProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [config, setConfig] = useState(getCmsConfig());

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    
    const handleUpdate = () => {
      setConfig(getCmsConfig());
    };
    window.addEventListener('cms_config_changed', handleUpdate);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('cms_config_changed', handleUpdate);
    };
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#procedural-skills' },
    { name: 'Expertise', href: '#expertise' },
    { name: 'Publication', href: '#publications' },
    { name: 'Contributions', href: '#academic-contributions' },
    { name: 'Affiliations', href: '#affiliations' },
    { name: 'Contact', href: '#contact' },
  ];

  const handleNavLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();

    // Scroll immediately
    if (href === '#' || href === '#home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      try {
        window.history.pushState(null, '', ' ');
      } catch (err) {
        console.warn('History API not supported or blocked in iframe:', err);
      }
    } else {
      const targetId = href.replace('#', '');
      const el = document.getElementById(targetId);
      if (el) {
        const top = el.getBoundingClientRect().top + window.scrollY - 80;
        window.scrollTo({ top, behavior: 'smooth' });
        try {
          window.history.pushState(null, '', href);
        } catch (err) {
          console.warn('History API not supported or blocked in iframe:', err);
        }
      }
    }

    // Close mobile menu after a short delay to avoid layout shift race conditions
    setTimeout(() => {
      setIsOpen(false);
    }, 150);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#1565C0] shadow-lg py-3'
          : 'bg-[#1565C0]/95 md:bg-[#1565C0] py-4 border-b border-white/10'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-14">
          {/* Logo / Brand */}
          <div className="flex-shrink-0">
            <a 
              href="#" 
              onClick={(e) => handleNavLinkClick(e, '#home')}
              className="flex items-center gap-3 text-white group" 
              id="header-logo-link"
            >
              {/* SVG Logo Icon on white rounded container to pop original logo colors */}
              <div className="relative flex items-center justify-center w-10 h-10 md:w-11 md:h-11 bg-white rounded-xl p-1.5 shadow-md transition-transform duration-300 group-hover:scale-105">
                {config.logoUrl ? (
                  <img
                    src={config.logoUrl}
                    alt="Logo"
                    className="w-full h-full object-contain rounded-lg"
                    referrerPolicy="no-referrer"
                  />
                ) : (
                  <svg viewBox="0 0 100 100" className="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg">
                    {/* Elegant Serif 'D' - Navy Blue (#0a2e5c) */}
                    <path d="M18 24h18c11 0 18 5 18 14.5S45 53 36 53H18v-4h4V28h-4v-4zm10 23h6c7 0 11.5-2.5 11.5-8.5s-4.5-8.5-11.5-8.5h-6v17z" fill="#0a2e5c" />
                    
                    {/* Elegant Serif 'R' - Slate Gray (#64748b) */}
                    <path d="M42 24h20c10 0 16 4.5 16 13.5c0 7.5-4 11-10 12.5L78 75h-7L60.5 50.5H52v20.5h4v4H42v-4h4V28h-4v-4zm10 22.5h6c6 0 10-2 10-7.5s-4-7.5-10-7.5h-6v15z" fill="#64748b" />
                    
                    {/* Central Spine/Joint Concept matching the high-quality medical logo */}
                    {/* Head/Dot at the top - Navy Blue (#0a2e5c) */}
                    <circle cx="49" cy="16" r="3.5" fill="#0a2e5c" />
                    
                    {/* Upper Spine/Bone Curve - Sky Blue (#0284c7) */}
                    <path d="M48.5 21.5c-3 6.5-5 13.5-5.5 20.5h2.5c.5-5.5 2-11 4.5-16.5l-1.5-4z" fill="#0284c7" />
                    
                    {/* Knee Joint Bones meeting - anatomical Femur and Tibia condyles in white with Navy outline */}
                    {/* Femur Bone (Upper) */}
                    <path d="M43.5,41.5 c0,-1.2 0.8,-2 2,-2 c0.6,0 1.2,0.3 1.5,0.8 c0.3,-0.5 0.9,-0.8 1.5,-0.8 c1.2,0 2,0.8 2,2 c0,1.2 -0.8,2 -2,2 c-0.6,0 -1.2,-0.3 -1.5,-0.8 c-0.3,0.5 -0.9,0.8 -1.5,0.8 c-1.2,0 -2,-0.8 -2,-2 z" fill="#ffffff" stroke="#0a2e5c" strokeWidth="0.8" />
                    
                    {/* Tibia Bone (Lower) */}
                    <path d="M43.5,45.5 c0,-0.8 0.8,-1.2 2,-1.2 c0.6,0 1.2,0.2 1.5,0.6 c0.3,-0.4 0.9,-0.6 1.5,-0.6 c1.2,0 2,0.4 2,1.2 c0,0.8 -0.8,1.6 -2,1.6 c-0.6,0 -1.2,-0.2 -1.5,-0.6 c-0.3,0.4 -0.9,0.6 -1.5,0.6 c-1.2,0 -2,-0.8 -2,-1.6 z" fill="#ffffff" stroke="#0a2e5c" strokeWidth="0.8" />
                    
                    {/* Lower Spine/Bone Curve - Navy Blue (#0a2e5c) */}
                    <path d="M43 47.5c.5 7 2.5 14 5.5 20.5l1.5-4c-2.5-5.5-4-11-4.5-16.5H43z" fill="#0a2e5c" />
                  </svg>
                )}
              </div>
              
              {/* Brand Text Stack */}
              <div className="flex flex-col justify-center">
                <span className="font-display font-extrabold text-sm md:text-base tracking-[0.15em] text-white leading-tight uppercase">
                  {config.heroName.replace(/^(Dr\.\s*)/i, '')}
                </span>
                <div className="h-[1px] w-full bg-white/20 my-0.5 relative">
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-1 h-1 rounded-full bg-[#38bdf8]"></div>
                </div>
                <span className="font-sans font-medium text-[8px] md:text-[9px] tracking-[0.15em] text-sky-300 leading-none uppercase">
                  Rheumatology & Immunology
                </span>
              </div>
            </a>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center md:space-x-3 lg:space-x-5 xl:space-x-6">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleNavLinkClick(e, link.href)}
                className="text-gray-200 hover:text-white font-sans font-medium md:text-[11px] lg:text-xs xl:text-sm tracking-wide transition-colors duration-200 whitespace-nowrap"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center space-x-4">
            {appointmentsCount > 0 && (
              <button
                onClick={onOpenAppointmentsList}
                className="relative p-2 text-blue-200 hover:text-white transition-colors bg-white/5 hover:bg-white/10 rounded-full"
                title="View Appointments"
                id="view-appointments-badge-btn"
              >
                <ClipboardList className="w-5 h-5" />
                <span className="absolute -top-1 -right-1 bg-[#22c55e] text-white text-[10px] font-bold rounded-full w-4 h-4 flex items-center justify-center border border-[#1565C0]">
                  {appointmentsCount}
                </span>
              </button>
            )}
            <a
              href="https://wa.me/919354465808?text=Hello%20Dr.%20Debaditya%20Roy%2C%20I%20would%20like%20to%20book%20a%20consultation."
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2 rounded border border-white text-white hover:bg-white hover:text-[#1565C0] font-sans font-medium text-sm transition-all duration-300 flex items-center justify-center"
              id="consultation-header-btn"
            >
              Consult Now
            </a>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center space-x-3">
            {appointmentsCount > 0 && (
              <button
                onClick={onOpenAppointmentsList}
                className="relative p-2 text-blue-200"
                id="mobile-appointments-btn"
              >
                <ClipboardList className="w-5 h-5" />
                <span className="absolute top-0 right-0 bg-[#22c55e] text-white text-[9px] font-bold rounded-full w-3.5 h-3.5 flex items-center justify-center">
                  {appointmentsCount}
                </span>
              </button>
            )}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="relative z-50 p-2 rounded-md text-gray-200 hover:text-white hover:bg-white/5 focus:outline-none cursor-pointer"
              aria-label="Toggle Menu"
              id="mobile-menu-toggle-btn"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-[#1565C0] border-b border-white/10"
          >
            <div className="px-2 pt-2 pb-4 space-y-1 sm:px-3 shadow-inner">
              {navLinks.map((link) => {
                const targetId = link.href.replace('#', '');
                return (
                  <button
                    key={link.name}
                    onClick={() => {
                      setTimeout(() => setIsOpen(false), 150);
                      setTimeout(() => {
                        const el = document.getElementById(targetId);
                        if (el) {
                          const top = el.getBoundingClientRect().top + window.scrollY - 80;
                          window.scrollTo({ top, behavior: 'smooth' });
                        }
                      }, 200);
                    }}
                    className="block w-full text-left px-3 py-2.5 rounded-md text-base font-medium text-gray-200 hover:text-white hover:bg-white/5 transition-all cursor-pointer"
                  >
                    {link.name}
                  </button>
                );
              })}
              <div className="pt-4 pb-2 border-t border-white/10 px-3">
                <a
                  href="https://wa.me/919354465808?text=Hello%20Dr.%20Debaditya%20Roy%2C%20I%20would%20like%20to%20book%20a%20consultation."
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setIsOpen(false)}
                  className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-md bg-[#2563eb] text-white hover:bg-blue-600 font-sans font-medium text-sm transition-all"
                  id="mobile-consultation-submit-btn"
                >
                  <Calendar className="w-4 h-4" />
                  Consult Now
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
