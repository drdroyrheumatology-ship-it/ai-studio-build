import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronRight, X, ExternalLink, HelpCircle } from 'lucide-react';
import { getCmsConfig, renderIcon, PublicationItem } from '../lib/cmsState';
import ScrollReveal from './ScrollReveal';

export default function Publications() {
  const [selectedPub, setSelectedPub] = useState<PublicationItem | null>(null);
  const [config, setConfig] = useState(getCmsConfig());
  const [columns, setColumns] = useState(3);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [activeCategory, setActiveCategory] = useState('ALL');

  const [touchStart, setTouchStart] = useState<number | null>(null);
  const [touchEnd, setTouchEnd] = useState<number | null>(null);

  useEffect(() => {
    const handleUpdate = () => {
      setConfig(getCmsConfig());
    };
    window.addEventListener('cms_config_changed', handleUpdate);
    return () => window.removeEventListener('cms_config_changed', handleUpdate);
  }, []);

  useEffect(() => {
    const updateColumns = () => {
      if (window.innerWidth < 768) {
        setColumns(1);
      } else if (window.innerWidth < 1024) {
        setColumns(2);
      } else {
        setColumns(3);
      }
    };
    updateColumns();
    window.addEventListener('resize', updateColumns);
    return () => window.removeEventListener('resize', updateColumns);
  }, []);

  // Filter categories dynamically
  const categories: string[] = ['ALL', ...Array.from(new Set(config.publicationsList.map(pub => pub.category.toUpperCase()))) as string[]];

  const filteredPubs = activeCategory === 'ALL'
    ? config.publicationsList
    : config.publicationsList.filter(pub => pub.category.toUpperCase() === activeCategory);

  const maxIndex = Math.max(0, filteredPubs.length - columns);

  // Clamp current index when filter or columns change
  useEffect(() => {
    if (currentIndex > maxIndex) {
      setCurrentIndex(maxIndex);
    }
  }, [columns, filteredPubs.length, currentIndex, maxIndex]);

  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex(prev => prev - 1);
    }
  };

  const handleNext = () => {
    if (currentIndex < maxIndex) {
      setCurrentIndex(prev => prev + 1);
    }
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

    if (isLeftSwipe && currentIndex < maxIndex) {
      setCurrentIndex(prev => prev + 1);
    } else if (isRightSwipe && currentIndex > 0) {
      setCurrentIndex(prev => prev - 1);
    }

    setTouchStart(null);
    setTouchEnd(null);
  };

  const handleCategoryChange = (category: string) => {
    setActiveCategory(category);
    setCurrentIndex(0);
  };

  return (
    <section id="publications" className="py-20 bg-white scroll-mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <ScrollReveal delay={0} direction="up">
          <div className="flex flex-col lg:flex-row justify-between lg:items-end gap-6 mb-12">
            <div className="space-y-2">
              <span className="text-rose-600 font-mono text-xs uppercase tracking-widest font-bold">
                Excellence in Practice
              </span>
              <h2 className="text-[#0a2e5c] font-display font-extrabold text-3xl sm:text-4xl uppercase tracking-tight">
                {config.publicationsTitle}
              </h2>
            </div>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between lg:justify-end gap-4 w-full lg:w-auto">
              <p className="text-gray-500 font-sans text-sm md:text-base max-w-xl lg:text-right">
                Highlighting key contributions to medical research, hospital leadership, and international publications.
              </p>
              {/* "X / 35 Publications" counter */}
              <div className="flex-shrink-0 bg-blue-50 border border-blue-100 text-[#1565C0] font-mono text-xs font-bold px-3 py-1.5 rounded-lg text-center" id="publications-counter">
                {currentIndex + 1} / {filteredPubs.length} Publications
              </div>
            </div>
          </div>
        </ScrollReveal>

        {/* Category Filter Tabs */}
        <ScrollReveal delay={100} direction="up">
          <div className="flex flex-wrap items-center justify-center gap-2 mb-8" id="publications-category-tabs">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => handleCategoryChange(cat)}
                className={`px-4 py-2 rounded-full font-sans font-bold text-xs uppercase tracking-wider border transition-all ${
                  activeCategory === cat
                    ? 'bg-[#1565C0] border-transparent text-white shadow-sm'
                    : 'bg-white border-slate-200 text-slate-600 hover:border-[#1565C0]/50 hover:text-[#1565C0]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </ScrollReveal>

        {/* Carousel Wrapper */}
        <ScrollReveal delay={200} direction="up">
          <div className="relative px-2 sm:px-14">
            
            {/* Left Arrow Button */}
            <button
              onClick={handlePrev}
              disabled={currentIndex === 0}
              className={`absolute left-0 top-1/2 -translate-y-1/2 z-10 w-12 h-12 flex items-center justify-center rounded-full bg-[#1565C0] hover:bg-[#0d47a1] text-white shadow-md transition-all active:scale-95 disabled:opacity-30 disabled:cursor-not-allowed`}
              id="publications-prev-btn"
            >
              <span className="text-2xl font-bold leading-none select-none">‹</span>
            </button>

            {/* Viewport */}
            <div 
              className="overflow-hidden"
              onTouchStart={handleTouchStart}
              onTouchMove={handleTouchMove}
              onTouchEnd={handleTouchEnd}
            >
              {/* Sliding Track */}
              <div 
                className="flex transition-transform duration-300 ease-out"
                style={{ transform: `translateX(-${currentIndex * (100 / columns)}%)` }}
              >
                {filteredPubs.map((pub) => (
                  <div 
                    key={pub.id} 
                    className="w-full flex-shrink-0 px-3 py-2"
                    style={{ width: `${100 / columns}%` }}
                  >
                    <div
                      className="bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-md card-shadow-hover flex flex-col justify-between group cursor-pointer h-full"
                      onClick={() => setSelectedPub(pub)}
                    >
                      <div>
                        {/* Compact Image Area */}
                        <div className="relative aspect-[16/10] overflow-hidden bg-slate-100 flex items-center justify-center">
                          {pub.imageUrl ? (
                            <img
                              src={pub.imageUrl}
                              alt={pub.title}
                              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                              referrerPolicy="no-referrer"
                              loading="lazy"
                            />
                          ) : (
                            <div className="text-slate-300 font-sans text-xs">No Image</div>
                          )}
                          <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
                          
                          {/* Floating Icon */}
                          <div className="absolute top-3 right-3 w-8 h-8 bg-white/95 backdrop-blur rounded-lg flex items-center justify-center text-[#2563eb] shadow-sm">
                            {renderIcon(pub.iconName || 'BookOpen', "w-3.5 h-3.5")}
                          </div>
                        </div>

                        {/* Info Content - Compact padding and typography */}
                        <div className="p-5 space-y-2.5">
                          <span className="text-[#2563eb] font-mono text-[9px] font-bold tracking-widest uppercase block">
                            {pub.category}
                          </span>
                          <h3 className="font-display font-bold text-base text-[#1565C0] tracking-tight group-hover:text-blue-600 transition-colors line-clamp-2 leading-snug h-12">
                            {pub.title}
                          </h3>
                          
                          {/* Authors, Journal & Year */}
                          <div className="space-y-0.5 font-sans text-xs">
                            <p className="font-semibold text-slate-700 text-[11px] line-clamp-1">
                              {pub.authors || 'Roy D et al.'}
                            </p>
                            {pub.journal && (
                              <p className="text-gray-400 italic text-[11px] line-clamp-1">
                                {pub.journal} • {pub.date}
                              </p>
                            )}
                          </div>

                          {pub.desc && (
                            <p className="text-gray-500 font-sans text-[12px] leading-relaxed line-clamp-2">
                              {pub.desc}
                            </p>
                          )}
                        </div>
                      </div>

                      {/* Read Full Button & Abstract Link - Compact footer */}
                      <div className="px-5 pb-5 pt-0 space-y-3">
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            if (pub.externalLink) {
                              window.open(pub.externalLink, '_blank', 'noopener,noreferrer');
                            }
                          }}
                          disabled={!pub.externalLink}
                          className={`w-full py-2 px-3 rounded-lg font-sans font-bold text-[10px] tracking-wider uppercase transition-all flex items-center justify-center gap-1.5 border ${
                            pub.externalLink
                              ? 'bg-gradient-to-r from-blue-600 to-[#1565C0] hover:from-blue-700 hover:to-blue-800 text-white shadow-sm hover:shadow border-transparent active:scale-[0.98] cursor-pointer'
                              : 'bg-gray-50 border-gray-100 text-gray-400 cursor-not-allowed'
                          }`}
                        >
                          <span>{pub.externalLink ? 'Read Full' : 'Link Coming Soon'}</span>
                          {pub.externalLink && <ExternalLink className="w-3 h-3" />}
                        </button>

                        <div className="flex items-center gap-1 font-sans font-semibold text-[11px] text-[#2563eb] group-hover:text-blue-600 transition-colors justify-end">
                          <span>Abstract & Findings</span>
                          <ChevronRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Arrow Button */}
            <button
              onClick={handleNext}
              disabled={currentIndex >= maxIndex}
              className={`absolute right-0 top-1/2 -translate-y-1/2 z-10 w-12 h-12 flex items-center justify-center rounded-full bg-[#1565C0] hover:bg-[#0d47a1] text-white shadow-md transition-all active:scale-95 disabled:opacity-30 disabled:cursor-not-allowed`}
              id="publications-next-btn"
            >
              <span className="text-2xl font-bold leading-none select-none">›</span>
            </button>
          </div>
        </ScrollReveal>

        {/* Pagination Dots */}
        <div className="flex flex-wrap items-center justify-center gap-2 mt-8 max-w-md mx-auto" id="publications-pagination-dots">
          {filteredPubs.map((pub, idx) => {
            const isActive = idx === currentIndex;
            return (
              <button
                key={pub.id}
                onClick={() => {
                  const maxIndex = Math.max(0, filteredPubs.length - columns);
                  setCurrentIndex(Math.min(idx, maxIndex));
                }}
                className={`w-2 h-2 rounded-full transition-all ${
                  isActive 
                    ? 'bg-[#1565C0] w-4' 
                    : 'bg-transparent border border-[#1565C0]/60 hover:border-[#1565C0]'
                }`}
                title={`Go to publication ${idx + 1}`}
              />
            );
          })}
        </div>

        {/* Abstract / Research Detail Modal */}
        <AnimatePresence>
          {selectedPub && (
            <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
              {/* Backdrop */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setSelectedPub(null)}
                className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
              />

              {/* Modal Card */}
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 15 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 15 }}
                className="relative bg-white rounded-2xl shadow-2xl max-w-2xl w-full overflow-hidden max-h-[90vh] flex flex-col border border-gray-100"
                id="publication-abstract-modal"
              >
                {/* Image Banner */}
                <div className="relative h-48 bg-slate-200 flex-shrink-0 flex items-center justify-center">
                  {selectedPub.imageUrl ? (
                    <img
                      src={selectedPub.imageUrl}
                      alt={selectedPub.title}
                      className="w-full h-full object-cover absolute inset-0"
                      referrerPolicy="no-referrer"
                    />
                  ) : (
                    <div className="text-slate-400 font-sans text-sm">No Image</div>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent pointer-events-none"></div>
                  
                  {/* Close button */}
                  <button
                    onClick={() => setSelectedPub(null)}
                    className="absolute top-4 right-4 p-1.5 bg-black/45 hover:bg-black/60 rounded-full text-white transition-colors"
                    id="close-publication-modal-btn"
                  >
                    <X className="w-5 h-5" />
                  </button>

                  {/* Header Title inside banner */}
                  <div className="absolute bottom-4 left-6 right-6 text-white">
                    <span className="text-xs font-mono font-bold text-blue-300 tracking-wider uppercase">
                      {selectedPub.category} • {selectedPub.date}
                    </span>
                    <h3 className="text-xl sm:text-2xl font-display font-extrabold tracking-tight mt-1">
                      {selectedPub.title}
                    </h3>
                  </div>
                </div>

                {/* Modal body scrollable content */}
                <div className="p-6 sm:p-8 overflow-y-auto space-y-6">
                  {selectedPub.journal && (
                    <div className="flex items-center gap-2 text-xs font-semibold text-gray-500 bg-gray-50 px-3 py-2 rounded-lg w-fit">
                      <ExternalLink className="w-3.5 h-3.5 text-blue-500" />
                      <span>Published in: <span className="text-slate-800 italic">{selectedPub.journal}</span></span>
                    </div>
                  )}

                  <div className="space-y-2">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 font-mono flex items-center gap-1.5">
                      <HelpCircle className="w-3.5 h-3.5 text-blue-500" />
                      Abstract & Study Purpose
                    </h4>
                    <p className="text-sm text-gray-600 leading-relaxed font-sans bg-slate-50/50 p-4 rounded-xl border border-slate-100">
                      {selectedPub.abstract}
                    </p>
                  </div>

                  <div className="space-y-3">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 font-mono">
                      Key Contributions & Findings
                    </h4>
                    <ul className="space-y-2.5">
                      {selectedPub.findings.map((item, i) => (
                        <li key={i} className="flex gap-2.5 items-start text-sm text-gray-700">
                          <span className="flex-shrink-0 w-1.5 h-1.5 rounded-full bg-blue-500 mt-2"></span>
                          <span className="font-sans leading-relaxed">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Footer bar */}
                <div className="bg-slate-50 border-t border-slate-100 px-6 py-4 flex justify-end gap-3 flex-shrink-0">
                  <button
                    onClick={() => setSelectedPub(null)}
                    className="px-4 py-2 border border-slate-200 text-slate-600 hover:bg-slate-100 rounded-lg text-xs font-semibold font-sans transition-colors"
                    id="close-abstract-btn"
                  >
                    Close
                  </button>
                  {selectedPub.externalLink ? (
                    <a
                      href={selectedPub.externalLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-4 py-2 bg-[#2563eb] hover:bg-blue-600 text-white rounded-lg text-xs font-semibold font-sans transition-colors flex items-center gap-1.5"
                      id="full-publication-modal-link"
                    >
                      <span>Read Full Publication</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  ) : (
                    <a
                      href={`https://pubmed.ncbi.nlm.nih.gov/?term=${encodeURIComponent(selectedPub.title)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-4 py-2 bg-slate-200 hover:bg-slate-300 text-slate-700 rounded-lg text-xs font-semibold font-sans transition-colors flex items-center gap-1.5"
                      id="pubmed-redirect-link"
                    >
                      <span>Search on PubMed</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
