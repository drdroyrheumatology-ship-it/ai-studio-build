import React, { useState, useEffect, useRef } from 'react';
import { ArrowRight } from 'lucide-react';
import { getCmsConfig, renderIcon } from '../lib/cmsState';
import ScrollReveal from './ScrollReveal';

export default function Awards() {
  const [config, setConfig] = useState(getCmsConfig());
  const [page, setPage] = useState(0);
  const [touchStart, setTouchStart] = useState<number | null>(null);
  const [touchEnd, setTouchEnd] = useState<number | null>(null);
  
  const carouselRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const pageSize = 3;
  const totalPages = Math.ceil((config.awardsList || []).length / pageSize);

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
  }, [config.awardsList?.length, totalPages, page]);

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
    const scrollLeft = carouselRef.current.scrollLeft;
    const cardWidth = carouselRef.current.offsetWidth * 0.85;
    setActiveIndex(Math.round(scrollLeft / cardWidth));
  };

  const scrollToIndex = (index: number) => {
    if (!carouselRef.current) return;
    const cardWidth = carouselRef.current.offsetWidth * 0.85;
    carouselRef.current.scrollTo({ left: index * cardWidth, behavior: 'smooth' });
  };

  const scrollToPrev = () => scrollToIndex(Math.max(activeIndex - 1, 0));
  const scrollToNext = () => scrollToIndex(Math.min(activeIndex + 1, awards.length - 1));

  const awards = config.awardsList || [];

  return (
    <section id="awards" className="py-20 bg-gradient-to-b from-white via-[#f0f7ff]/40 to-white overflow-hidden border-t border-gray-100 scroll-mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <ScrollReveal delay={0} direction="up">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs uppercase font-extrabold tracking-widest text-amber-500 font-mono bg-amber-50 px-3.5 py-1.5 rounded-full border border-amber-200/50">
              RECOGNITION & HONORS
            </span>
            <h2 className="text-3xl md:text-4xl font-display font-extrabold text-[#1565C0] tracking-tight mt-4">
              {config.awardsTitle || 'Awards & Recognitions'}
            </h2>
            <p className="mt-3 text-gray-500 font-sans text-sm md:text-base leading-relaxed">
              Celebrating academic excellence and outstanding contributions to rheumatology.
            </p>
          </div>
        </ScrollReveal>

        {/* Sliding Carousel Wrapper */}
        <ScrollReveal delay={150} direction="up">
          {/* Desktop Only view */}
          <div className="hidden md:block relative w-full overflow-hidden animate-fadeIn">
            {/* Standard div since we can slide it with normal transition or transform */}
            <div
              className="flex w-full transition-transform duration-500 ease-out"
              style={{ transform: `translateX(-${page * 100}%)` }}
              onTouchStart={handleTouchStart}
              onTouchMove={handleTouchMove}
              onTouchEnd={handleTouchEnd}
            >
              {Array.from({ length: totalPages || 1 }).map((_, pageIdx) => {
                const pageAwards = awards.slice(pageIdx * pageSize, (pageIdx + 1) * pageSize);
                return (
                  <div key={pageIdx} className="w-full flex-shrink-0 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 px-1 py-2">
                    {pageAwards.map((award) => (
                      <div
                        key={award.id}
                        className="bg-white p-8 rounded-2xl border border-gray-100/80 shadow-md card-shadow-hover flex flex-col justify-between hover:border-blue-200/60 hover:-translate-y-1 transition-all duration-300 group"
                      >
                        <div className="space-y-5">
                          <div className="flex items-center justify-between">
                            <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center text-[#1565C0] group-hover:scale-105 transition-transform duration-300">
                              {renderIcon(award.iconName || 'Trophy', "w-6 h-6 stroke-[2]")}
                            </div>
                            {award.year && (
                              <span className="px-3 py-1 rounded-full text-xs font-bold font-mono bg-amber-50 text-amber-600 border border-amber-200/50">
                                {award.year}
                              </span>
                            )}
                          </div>
                          <div className="space-y-2">
                            <h3 className="font-display font-bold text-lg text-[#1565C0] tracking-tight group-hover:text-blue-600 transition-colors">
                              {award.title}
                            </h3>
                            <p className="text-gray-600 font-sans text-sm leading-relaxed">
                              {award.authority}
                            </p>
                          </div>
                        </div>
                      </div>
                    ))}
                    
                    {/* Padding card placeholder to maintain perfect symmetry if a page is partially filled */}
                    {pageAwards.length < pageSize && Array.from({ length: pageSize - pageAwards.length }).map((_, i) => (
                      <div key={`placeholder-${i}`} className="hidden lg:block opacity-0 pointer-events-none p-8" />
                    ))}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Mobile carousel — hidden on md and above */}
          <div className="md:hidden relative w-full">
            <div
              ref={carouselRef}
              className="flex overflow-x-auto snap-x snap-mandatory scroll-smooth gap-4 pb-4 px-2 -mx-2"
              style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
              onScroll={handleScroll}
            >
              {awards.map((award, index) => (
                <div key={award.id || index} className="snap-center shrink-0 w-[85vw] max-w-[320px]">
                  <div
                    className="bg-white p-8 rounded-2xl border border-gray-100/80 shadow-md flex flex-col justify-between hover:border-blue-200/60 transition-all duration-300 group h-full"
                  >
                    <div className="space-y-5">
                      <div className="flex items-center justify-between">
                        <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center text-[#1565C0] group-hover:scale-105 transition-transform duration-300">
                          {renderIcon(award.iconName || 'Trophy', "w-6 h-6 stroke-[2]")}
                        </div>
                        {award.year && (
                          <span className="px-3 py-1 rounded-full text-xs font-bold font-mono bg-amber-50 text-amber-600 border border-amber-200/50">
                            {award.year}
                          </span>
                        )}
                      </div>
                      <div className="space-y-2">
                        <h3 className="font-display font-bold text-lg text-[#1565C0] tracking-tight group-hover:text-blue-600 transition-colors">
                          {award.title}
                        </h3>
                        <p className="text-gray-600 font-sans text-sm leading-relaxed">
                          {award.authority}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Mobile only — dots + arrows */}
            <div className="flex flex-col items-center gap-3 mt-4">
              {/* Dots */}
              <div className="flex justify-center gap-2">
                {awards.map((_, i) => (
                  <div
                    key={i}
                    onClick={() => scrollToIndex(i)}
                    className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                      activeIndex === i ? 'w-4 bg-blue-700' : 'w-2 bg-blue-200'
                    }`}
                  />
                ))}
              </div>

              {/* Arrows */}
              <div className="flex justify-center gap-4">
                <button
                  onClick={scrollToPrev}
                  className="w-9 h-9 rounded-full bg-blue-100 text-blue-700 font-bold flex items-center justify-center shadow-sm hover:bg-blue-200 active:scale-95 transition-all"
                  aria-label="Previous award"
                >
                  ‹
                </button>
                <button
                  onClick={scrollToNext}
                  className="w-9 h-9 rounded-full bg-blue-700 text-white font-bold flex items-center justify-center shadow-sm hover:bg-blue-800 active:scale-95 transition-all"
                  aria-label="Next award"
                >
                  ›
                </button>
              </div>
            </div>
          </div>
        </ScrollReveal>

        {/* Carousel Navigation Bar (hidden if total awards <= 3) */}
        {totalPages > 1 && (
          <div className="hidden md:flex items-center justify-center gap-6 mt-12">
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
    </section>
  );
}
