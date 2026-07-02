import React, { useState, useEffect, useRef } from 'react';
import { ArrowRight, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { getCmsConfig, renderIcon } from '../lib/cmsState';
import ScrollReveal from './ScrollReveal';

export default function ProceduralSkills() {
  const [config, setConfig] = useState(getCmsConfig());
  const [selectedSkill, setSelectedSkill] = useState<any | null>(null);
  const [page, setPage] = useState(0);
  const [touchStart, setTouchStart] = useState<number | null>(null);
  const [touchEnd, setTouchEnd] = useState<number | null>(null);
  const [activeMobileIndex, setActiveMobileIndex] = useState(0);
  
  const carouselRef = useRef<HTMLDivElement>(null);

  const pageSize = 6;
  const list = config.proceduralSkillsList || [];
  const totalPages = Math.ceil(list.length / pageSize);

  useEffect(() => {
    const handleUpdate = () => {
      setConfig(getCmsConfig());
    };
    window.addEventListener('cms_config_changed', handleUpdate);
    return () => window.removeEventListener('cms_config_changed', handleUpdate);
  }, []);

  useEffect(() => {
    if (page >= totalPages && totalPages > 0) {
      setPage(totalPages - 1);
    }
  }, [list.length, totalPages, page]);

  const handlePrev = () => {
    if (page > 0) setPage(prev => prev - 1);
  };

  const handleNext = () => {
    if (page < totalPages - 1) setPage(prev => prev + 1);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStart(e.targetTouches[0].clientX);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const handleTouchEnd = () => {
    if (!touchStart || !touchEnd) return;
    const distance = touchStart - touchEnd;
    const isLeftSwipe = distance > 50;
    const isRightSwipe = distance < -50;

    if (isLeftSwipe && page < totalPages - 1) {
      setPage(prev => prev + 1);
    } else if (isRightSwipe && page > 0) {
      setPage(prev => prev - 1);
    }

    setTouchStart(null);
    setTouchEnd(null);
  };

  const handleScroll = () => {
    if (!carouselRef.current) return;
    const container = carouselRef.current;
    const children = container.children;
    if (children.length > 0) {
      const containerCenter = container.getBoundingClientRect().left + container.clientWidth / 2;
      let minDistance = Infinity;
      let closestIndex = 0;
      for (let i = 0; i < children.length; i++) {
        const childRect = children[i].getBoundingClientRect();
        const childCenter = childRect.left + childRect.width / 2;
        const distance = Math.abs(childCenter - containerCenter);
        if (distance < minDistance) {
          minDistance = distance;
          closestIndex = i;
        }
      }
      setActiveMobileIndex(closestIndex);
    }
  };

  const scrollToNext = () => {
    if (!carouselRef.current) return;
    const container = carouselRef.current;
    const nextIndex = Math.min(activeMobileIndex + 1, list.length - 1);
    const child = container.children[nextIndex] as HTMLElement;
    if (child) {
      child.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
    }
  };

  const scrollToPrev = () => {
    if (!carouselRef.current) return;
    const container = carouselRef.current;
    const prevIndex = Math.max(activeMobileIndex - 1, 0);
    const child = container.children[prevIndex] as HTMLElement;
    if (child) {
      child.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
    }
  };

  return (
    <section id="procedural-skills" className="py-20 bg-gradient-to-b from-white via-[#f0f7ff]/40 to-white overflow-hidden border-t border-gray-100 scroll-mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <ScrollReveal delay={0} direction="up">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs uppercase font-extrabold tracking-widest text-blue-500 font-mono bg-blue-50 px-3.5 py-1.5 rounded-full border border-blue-200/50">
              PROCEDURAL CLINICAL SKILLS
            </span>
            <h2 className="text-[#1565C0] font-display font-extrabold text-3xl sm:text-4xl tracking-tight mt-4">
              {config.proceduralSkillsTitle || 'Procedural Skills & Clinical Capabilities'}
            </h2>
            <div className="w-16 h-1 bg-amber-500 mx-auto mt-4 rounded-full"></div>
          </div>
        </ScrollReveal>

        {/* Sliding Carousel Wrapper */}
        <ScrollReveal delay={150} direction="up">
          {/* Desktop Only Carousel */}
          <div className="hidden md:block relative w-full overflow-hidden">
            <motion.div
              className="flex w-full"
              animate={{ x: `-${page * 100}%` }}
              transition={{ type: 'spring', stiffness: 180, damping: 25 }}
              onTouchStart={handleTouchStart}
              onTouchMove={handleTouchMove}
              onTouchEnd={handleTouchEnd}
            >
              {Array.from({ length: totalPages || 1 }).map((_, pageIdx) => {
                const pageSkills = list.slice(pageIdx * pageSize, (pageIdx + 1) * pageSize);
                return (
                  <div key={pageIdx} className="w-full flex-shrink-0 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 px-1 py-2">
                    {pageSkills.map((skill) => (
                      <div
                        key={skill.id}
                        onClick={() => setSelectedSkill(skill)}
                        className="bg-white p-8 rounded-2xl border border-gray-100/80 shadow-md card-shadow-hover flex flex-col justify-between cursor-pointer hover:border-blue-200/60 hover:-translate-y-1 transition-all duration-300 group"
                      >
                        <div className="space-y-4">
                          <div className={`w-12 h-12 ${skill.bgColor || 'bg-blue-50'} rounded-xl flex items-center justify-center ${skill.iconColor || 'text-[#1565C0]'} group-hover:scale-105 transition-transform duration-300`}>
                            {skill.icon && (skill.icon.startsWith('http') || skill.icon.startsWith('data:')) ? (
                              <img
                                src={skill.icon}
                                alt={skill.title}
                                className="w-6 h-6 object-contain"
                                referrerPolicy="no-referrer"
                              />
                            ) : (
                              renderIcon(skill.icon || 'Activity', "w-6 h-6 stroke-[2]")
                            )}
                          </div>
                          <h3 className={`font-display font-bold text-lg ${skill.titleColor || 'text-[#1565C0]'} tracking-tight group-hover:text-blue-600 transition-colors`}>
                            {skill.title}
                          </h3>
                          <p className="text-gray-600 font-sans text-sm leading-relaxed">
                            {skill.desc}
                          </p>
                        </div>

                        {/* Intuitive visual prompt */}
                        <div className="mt-6 flex items-center gap-1.5 text-xs font-bold text-[#1565C0] font-sans group-hover:translate-x-1 transition-all duration-300">
                          <span>View Details</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </div>
                      </div>
                    ))}
                    
                    {/* Padding card placeholder to maintain perfect symmetry if a page is partially filled */}
                    {pageSkills.length < pageSize && Array.from({ length: pageSize - pageSkills.length }).map((_, i) => (
                      <div key={`placeholder-${i}`} className="hidden lg:block opacity-0 pointer-events-none p-8" />
                    ))}
                  </div>
                );
              })}
            </motion.div>
          </div>

          {/* Mobile Only Swipe Carousel */}
          <div className="md:hidden relative w-full">
            <div
              ref={carouselRef}
              onScroll={handleScroll}
              className="flex overflow-x-auto snap-x snap-mandatory scroll-smooth gap-4 pb-4 px-4 -mx-4"
              style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
            >
              {list.map((skill, index) => (
                <div
                  key={skill.id || index}
                  className="snap-center shrink-0 w-[85vw] max-w-[320px] py-2"
                >
                  <div
                    onClick={() => setSelectedSkill(skill)}
                    className="bg-white p-6 rounded-2xl border border-gray-100/80 shadow-md card-shadow-hover flex flex-col justify-between cursor-pointer hover:border-blue-200/60 transition-all duration-300 h-full group"
                  >
                    <div className="space-y-4">
                      <div className={`w-12 h-12 ${skill.bgColor || 'bg-blue-50'} rounded-xl flex items-center justify-center ${skill.iconColor || 'text-[#1565C0]'} group-hover:scale-105 transition-transform duration-300`}>
                        {skill.icon && (skill.icon.startsWith('http') || skill.icon.startsWith('data:')) ? (
                          <img
                            src={skill.icon}
                            alt={skill.title}
                            className="w-6 h-6 object-contain"
                            referrerPolicy="no-referrer"
                          />
                        ) : (
                          renderIcon(skill.icon || 'Activity', "w-6 h-6 stroke-[2]")
                        )}
                      </div>
                      <h3 className={`font-display font-bold text-base ${skill.titleColor || 'text-[#1565C0]'} tracking-tight group-hover:text-blue-600 transition-colors`}>
                        {skill.title}
                      </h3>
                      <p className="text-gray-600 font-sans text-xs leading-relaxed line-clamp-4">
                        {skill.desc}
                      </p>
                    </div>

                    {/* Intuitive visual prompt */}
                    <div className="mt-4 flex items-center gap-1.5 text-xs font-bold text-[#1565C0] font-sans group-hover:translate-x-1 transition-all duration-300">
                      <span>View Details</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Dot Indicators */}
            <div className="flex justify-center gap-2 mt-4">
              {list.map((_, index) => (
                <div
                  key={index}
                  onClick={() => {
                    const child = carouselRef.current?.children[index] as HTMLElement;
                    if (child) {
                      child.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
                    }
                  }}
                  className={`w-2 h-2 rounded-full cursor-pointer transition-all duration-300 ${
                    activeMobileIndex === index ? 'bg-blue-600 w-4' : 'bg-blue-200'
                  }`}
                />
              ))}
            </div>

            {/* Circular Arrow Buttons */}
            <div className="flex justify-center gap-4 mt-3">
              <button
                onClick={scrollToPrev}
                className="w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold shadow-sm hover:bg-blue-200 active:scale-95 transition-all"
                aria-label="Previous skill"
              >
                ←
              </button>
              <button
                onClick={scrollToNext}
                className="w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold shadow-sm hover:bg-blue-200 active:scale-95 transition-all"
                aria-label="Next skill"
              >
                →
              </button>
            </div>
          </div>
        </ScrollReveal>

        {/* Carousel Navigation Bar (hidden if total skills <= 6) */}
        {totalPages > 1 && (
          <div className="hidden md:flex items-center justify-center gap-6 mt-8">
            <button
              onClick={handlePrev}
              disabled={page === 0}
              className={`p-3 rounded-full border transition-all duration-300 ${
                page === 0
                  ? 'border-gray-100 text-gray-300 cursor-not-allowed'
                  : 'border-blue-200 text-[#1565C0] hover:bg-blue-50 hover:border-blue-300 active:scale-95'
              }`}
              aria-label="Previous page"
            >
              <ArrowRight className="w-5 h-5 rotate-180" />
            </button>
            
            {/* Page Dots Indicators */}
            <div className="flex items-center gap-2">
              {Array.from({ length: totalPages }).map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setPage(idx)}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    page === idx ? 'w-6 bg-[#1565C0]' : 'w-2 bg-blue-200/60 hover:bg-blue-300'
                  }`}
                  aria-label={`Go to page ${idx + 1}`}
                />
              ))}
            </div>

            <button
              onClick={handleNext}
              disabled={page === totalPages - 1}
              className={`p-3 rounded-full border transition-all duration-300 ${
                page === totalPages - 1
                  ? 'border-gray-100 text-gray-300 cursor-not-allowed'
                  : 'border-blue-200 text-[#1565C0] hover:bg-blue-50 hover:border-blue-300 active:scale-95'
              }`}
              aria-label="Next page"
            >
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        )}

      </div>

      {/* Elaborate Detail Modal Overlay */}
      <AnimatePresence>
        {selectedSkill && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div
              className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedSkill(null)}
            />
            
            {/* Modal Box */}
            <motion.div
              className="relative bg-white w-full max-w-lg rounded-2xl shadow-2xl overflow-hidden z-10 border border-slate-100 flex flex-col"
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              transition={{ type: 'spring', duration: 0.4 }}
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedSkill(null)}
                className="absolute top-4 right-4 p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-50 rounded-full transition-all"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="p-8 space-y-6">
                {/* Icon & Title Header Area */}
                <div className="flex items-center gap-4 pr-6">
                  <div className={`w-14 h-14 ${selectedSkill.bgColor || 'bg-blue-50'} rounded-2xl flex items-center justify-center ${selectedSkill.iconColor || 'text-blue-600'} shadow-sm flex-shrink-0`}>
                    {selectedSkill.icon && (selectedSkill.icon.startsWith('http') || selectedSkill.icon.startsWith('data:')) ? (
                      <img
                        src={selectedSkill.icon}
                        alt={selectedSkill.title}
                        className="w-8 h-8 object-contain"
                        referrerPolicy="no-referrer"
                      />
                    ) : (
                      renderIcon(selectedSkill.icon || 'Activity', "w-8 h-8 stroke-[2]")
                    )}
                  </div>
                  <div>
                    <h3 className="font-display font-extrabold text-2xl text-[#0a2e5c] tracking-tight">
                      {selectedSkill.title}
                    </h3>
                    <p className="text-[10px] text-slate-400 font-mono mt-0.5 uppercase tracking-wider font-bold">Procedural Competence</p>
                  </div>
                </div>

                <div className="w-full h-px bg-slate-100" />

                {/* Detailed Paragraphs */}
                <div className="space-y-4 max-h-[50vh] overflow-y-auto pr-2">
                  <p className="text-slate-600 font-sans text-sm sm:text-base leading-relaxed">
                    {selectedSkill.desc}
                  </p>
                  <p className="text-slate-500 font-sans text-xs leading-relaxed italic bg-slate-50 p-3 rounded-lg border border-slate-100">
                    * This procedure is conducted with state-of-the-art sterile protocols, following standard international recommendations.
                  </p>
                </div>

                {/* Actions */}
                <div className="pt-2 flex justify-end gap-3 border-t border-slate-50 mt-4">
                  <button
                    onClick={() => setSelectedSkill(null)}
                    className="px-5 py-2 border border-slate-200 hover:bg-slate-50 text-slate-600 rounded-xl text-sm font-bold font-sans transition-all"
                  >
                    Close
                  </button>
                  <a
                    href="https://wa.me/919354465808"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-5 py-2 bg-gradient-to-r from-[#1565C0] to-[#0d47a1] text-white hover:shadow-md rounded-xl text-sm font-bold font-sans flex items-center gap-1.5 transition-all"
                  >
                    Consult Now
                    <ArrowRight className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
