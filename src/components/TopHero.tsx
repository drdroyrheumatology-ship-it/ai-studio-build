import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Calendar, ArrowRight } from 'lucide-react';
import { getCmsConfig } from '../lib/cmsState';

interface TopHeroProps {
  onOpenConsultation: () => void;
}

export default function TopHero({ onOpenConsultation }: TopHeroProps) {
  const [config, setConfig] = useState(getCmsConfig());

  useEffect(() => {
    const handleUpdate = () => {
      setConfig(getCmsConfig());
    };
    window.addEventListener('cms_config_changed', handleUpdate);
    return () => window.removeEventListener('cms_config_changed', handleUpdate);
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: 'spring', stiffness: 100, damping: 15 },
    },
  };

  return (
    <section id="home" className="relative pt-28 md:pt-36 pb-28 md:pb-24 bg-gradient-to-br from-[#f0f7ff] via-white to-[#e0f2fe] overflow-hidden scroll-mt-24">
      {/* Background soft circular shapes */}
      <div className="absolute top-1/4 -left-36 w-96 h-96 bg-blue-100/50 rounded-full blur-3xl -z-10"></div>
      <div className="absolute bottom-10 right-10 w-80 h-80 bg-sky-100/60 rounded-full blur-3xl -z-10"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Side: Content */}
          <motion.div
            className="lg:col-span-7 space-y-6 md:space-y-8 order-2 md:order-none px-2 sm:px-4 md:px-0"
            initial="hidden"
            animate="visible"
            variants={containerVariants}
          >
            {/* Pill Badge */}
            {config.heroBadge && (
              <motion.div variants={itemVariants} className="inline-block mb-1">
                <span className="inline-flex items-center px-4 py-1.5 rounded-full text-xs font-bold font-sans tracking-wide bg-blue-100/70 text-[#1e40af] border border-blue-200/50">
                  {config.heroBadge}
                </span>
              </motion.div>
            )}

            {/* Headline Group */}
            <motion.div variants={itemVariants} className="space-y-3 pb-8 md:pb-0">
              <h1 className="text-2xl sm:text-4xl md:text-6xl font-display font-extrabold text-[#1565C0] tracking-tight leading-none">
                {config.heroName}
              </h1>
              <h2 className="text-base sm:text-2xl md:text-4xl font-display font-extrabold text-[#0284c7] tracking-tight">
                {config.heroTitle}
              </h2>
            </motion.div>

            {/* Description */}
            <motion.p
              variants={itemVariants}
              className="text-gray-600 font-sans text-base sm:text-lg leading-relaxed max-w-2xl"
            >
              {config.heroDescription}
            </motion.p>

            {/* CTA Buttons */}
            <motion.div variants={itemVariants} className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
              <a
                href="https://wa.me/919354465808?text=Hello%20Dr.%20Debaditya%20Roy%2C%20I%20would%20like%20to%20book%20a%20consultation."
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 px-7 py-3.5 bg-[#1565C0] text-white rounded-xl hover:bg-[#111827] font-sans font-bold text-sm tracking-wide shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-0.5 cursor-pointer"
                id="tphero-book-appointment-btn"
              >
                <Calendar className="w-4 h-4" />
                Consult Now
              </a>
              <a
                href="#about"
                className="flex items-center justify-center gap-1.5 px-6 py-3.5 border-2 border-gray-200 hover:border-[#0a2e5c] text-[#0a2e5c] hover:bg-slate-50 rounded-xl font-sans font-bold text-sm tracking-wide transition-all duration-300"
                id="tphero-learn-more-btn"
              >
                <span>{config.heroButtonLearn}</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </motion.div>
          </motion.div>

          {/* Right Side: Visual Profile & Shape Backdrop */}
          <motion.div
            className="lg:col-span-5 flex justify-center items-center relative order-1 md:order-none will-change-transform"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, type: 'spring', stiffness: 80 }}
          >
            {/* The circular soft background shape */}
            <div className="absolute w-[320px] h-[320px] sm:w-[400px] sm:h-[400px] bg-gradient-to-tr from-sky-200/50 to-blue-200/40 rounded-full -z-10 animate-pulse duration-4000"></div>

            {/* Rounded Rectangle Photo Container */}
            <div className="relative w-full max-w-[340px] sm:max-w-[380px] aspect-[4/5] rounded-[2.5rem] overflow-hidden shadow-2xl border-4 border-white bg-slate-50 group flex items-center justify-center">
              {config.heroPhoto ? (
                <img
                  src={config.heroPhoto}
                  alt={config.heroName}
                  width={380}
                  height={475}
                  loading="eager"
                  className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
              ) : (
                <div className="text-slate-300 font-sans text-sm">No Photo</div>
              )}
              {/* Subtle elegant gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/10 via-transparent to-transparent pointer-events-none"></div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
