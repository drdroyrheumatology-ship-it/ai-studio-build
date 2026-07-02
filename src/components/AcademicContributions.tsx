import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Book, CheckCircle, BookOpen, Users, Bookmark, Globe } from 'lucide-react';
import { getCmsConfig, renderIcon } from '../lib/cmsState';
import ScrollReveal from './ScrollReveal';

export default function AcademicContributions() {
  const [config, setConfig] = useState(getCmsConfig());
  const [activeTab, setActiveTab] = useState<'books' | 'journals' | 'social'>('books');
  const [activeMobileIndex, setActiveMobileIndex] = useState(0);
  const carouselRef = useRef<HTMLDivElement>(null);
  const tabsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleUpdate = () => {
      setConfig(getCmsConfig());
    };
    window.addEventListener('cms_config_changed', handleUpdate);
    return () => window.removeEventListener('cms_config_changed', handleUpdate);
  }, []);

  const bookContributions = config.bookContributions || [];
  const journalReviewers = config.journalReviewers || [];
  const socialMediaNetworking = config.socialMediaNetworking || [];

  const tabs = [
    { id: 'books', label: 'Book Contributions' },
    { id: 'journals', label: 'Journal Reviewer' },
    { id: 'social', label: 'Social Media Networking' }
  ] as const;

  const handleTabChange = (tabId: 'books' | 'journals' | 'social') => {
    setActiveTab(tabId);
    setActiveMobileIndex(0);
    if (carouselRef.current) {
      carouselRef.current.scrollLeft = 0;
    }
  };

  const getActiveList = () => {
    if (activeTab === 'books') return bookContributions;
    if (activeTab === 'journals') return journalReviewers;
    return socialMediaNetworking;
  };

  const activeList = getActiveList();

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
    const nextIndex = Math.min(activeMobileIndex + 1, activeList.length - 1);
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
    <section id="academic-contributions" className="py-20 bg-gradient-to-b from-white via-slate-50/50 to-white overflow-hidden border-t border-gray-100 scroll-mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <ScrollReveal delay={0} direction="up">
          <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
            <span className="text-rose-600 font-mono text-xs uppercase tracking-widest font-bold block">
              Scholarly Impact
            </span>
            <h2 className="text-[#0a2e5c] font-display font-extrabold text-3xl sm:text-4xl uppercase tracking-tight">
              {config.academicSectionTitle || 'Academic & Editorial Contributions'}
            </h2>
            <p className="text-gray-500 font-sans text-sm sm:text-base max-w-xl mx-auto">
              Contributing to scientific literature through textbook chapters, safeguarding research integrity as a peer reviewer, and actively shaping online scientific exchange.
            </p>
          </div>
        </ScrollReveal>

        {/* Segmented Control / Tabs */}
        <ScrollReveal delay={100} direction="up">
          <div className="mb-12 max-w-2xl mx-auto">
            {/* Tabs row wrapper — mobile only */}
            <div className="relative flex md:hidden items-center gap-2 px-1">
              {/* Left arrow */}
              <button
                onClick={() => tabsRef.current?.scrollBy({ left: -120, behavior: 'smooth' })}
                className="shrink-0 w-8 h-8 rounded-full bg-blue-100 text-[#1565C0] font-bold flex items-center justify-center shadow-sm z-10 text-lg"
                aria-label="Scroll tabs left"
              >
                ‹
              </button>

              {/* Scrollable tabs */}
              <div
                ref={tabsRef}
                className="flex overflow-x-auto snap-x gap-2 pb-1 flex-1"
                style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
              >
                {tabs.map(tab => (
                  <button
                    key={tab.id}
                    onClick={() => handleTabChange(tab.id)}
                    className={`shrink-0 px-4 py-2 rounded-full text-xs font-bold tracking-wide whitespace-nowrap transition-all
                      ${activeTab === tab.id
                        ? 'bg-[#1565C0] text-white shadow-md'
                        : 'bg-blue-50 text-[#1565C0] border border-blue-200/50'}`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              {/* Right arrow */}
              <button
                onClick={() => tabsRef.current?.scrollBy({ left: 120, behavior: 'smooth' })}
                className="shrink-0 w-8 h-8 rounded-full bg-[#1565C0] text-white font-bold flex items-center justify-center shadow-sm z-10 text-lg"
                aria-label="Scroll tabs right"
              >
                ›
              </button>
            </div>

            {/* Desktop tabs — unchanged, no arrows needed */}
            <div className="hidden md:flex justify-center gap-3 flex-wrap">
              {tabs.map(tab => (
                <button
                  key={tab.id}
                  onClick={() => handleTabChange(tab.id)}
                  className={`px-6 py-2.5 rounded-full text-sm font-bold uppercase tracking-wider transition-all duration-200
                    ${activeTab === tab.id
                      ? 'bg-[#1565C0] text-white shadow-md'
                      : 'bg-blue-50 text-[#1565C0] border border-blue-200/50 hover:bg-blue-100/50'}`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>
        </ScrollReveal>

        {/* Tab Content with Animation */}
        <ScrollReveal delay={200} direction="up">
          <div className="min-h-[250px]">
            <AnimatePresence mode="wait">
              {activeTab === 'books' && (
                <motion.div
                  key="books-content"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.3 }}
                  className="w-full"
                >
                  {/* Mobile View */}
                  <div className="md:hidden">
                    {bookContributions.length > 0 ? (
                      <>
                        <div
                          ref={carouselRef}
                          onScroll={handleScroll}
                          className="flex overflow-x-auto snap-x snap-mandatory scroll-smooth gap-4 pb-4 px-4 -mx-4"
                          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
                        >
                          {bookContributions.map((book, index) => (
                            <div key={book.id || index} className="snap-center shrink-0 w-[85vw] max-w-[320px] py-1">
                              <div className="bg-white rounded-2xl p-6 border border-slate-100 shadow-md hover:shadow-lg transition-all hover:border-[#1565C0]/20 flex gap-4 group h-full">
                                <div className="w-12 h-12 rounded-xl bg-blue-50 flex-shrink-0 flex items-center justify-center text-[#1565C0] group-hover:bg-[#1565C0] group-hover:text-white transition-all duration-300">
                                  <Book className="w-5 h-5" />
                                </div>
                                <div className="space-y-2 flex-1">
                                  <h3 className="font-sans font-bold text-sm sm:text-base text-slate-800 leading-snug group-hover:text-[#1565C0] transition-colors">
                                    {book.chapterTitle}
                                  </h3>
                                  {book.coAuthor && (
                                    <div className="flex items-center gap-1.5 text-xs text-slate-500 font-medium">
                                      <Users className="w-3.5 h-3.5 text-slate-400" />
                                      <span>Co-authored with: <span className="text-slate-700 font-semibold">{book.coAuthor}</span></span>
                                    </div>
                                  )}
                                  <div className="flex items-start gap-1.5 text-xs text-gray-400 font-mono uppercase tracking-wider pt-1 border-t border-slate-50">
                                    <Bookmark className="w-3.5 h-3.5 text-rose-500 mt-0.5 flex-shrink-0" />
                                    <span className="leading-snug">Book: <span className="text-slate-600 font-semibold font-sans normal-case">{book.bookName}</span></span>
                                  </div>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                        {/* Dot Indicators */}
                        <div className="flex justify-center gap-2 mt-3">
                          {bookContributions.map((_, i) => (
                            <div
                              key={i}
                              onClick={() => {
                                const child = carouselRef.current?.children[i] as HTMLElement;
                                if (child) {
                                  child.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
                                }
                              }}
                              className={`h-2 rounded-full cursor-pointer transition-all duration-300 ${
                                activeMobileIndex === i ? 'w-4 bg-[#1565C0]' : 'w-2 bg-blue-200'
                              }`}
                            />
                          ))}
                        </div>
                        {/* Circular Arrow Buttons */}
                        <div className="flex justify-center gap-4 mt-3">
                          <button
                            onClick={scrollToPrev}
                            className="w-9 h-9 rounded-full bg-blue-100 text-[#1565C0] font-bold flex items-center justify-center shadow-sm hover:bg-blue-200 active:scale-95 transition-all"
                            aria-label="Previous card"
                          >
                            ←
                          </button>
                          <button
                            onClick={scrollToNext}
                            className="w-9 h-9 rounded-full bg-[#1565C0] text-white font-bold flex items-center justify-center shadow-sm hover:bg-blue-700 active:scale-95 transition-all"
                            aria-label="Next card"
                          >
                            →
                          </button>
                        </div>
                      </>
                    ) : (
                      <div className="text-center py-12 text-gray-400 font-sans">
                        No book contributions listed. Add entries via the Admin Panel.
                      </div>
                    )}
                  </div>

                  {/* Desktop View */}
                  <div className="hidden md:grid grid-cols-1 md:grid-cols-2 gap-6" id="books-contributions-grid">
                    {bookContributions.length > 0 ? (
                      bookContributions.map((book) => (
                        <div
                          key={book.id}
                          className="bg-white rounded-2xl p-6 border border-slate-100 shadow-md hover:shadow-lg transition-all hover:border-[#1565C0]/20 flex gap-4 group"
                        >
                          <div className="w-12 h-12 rounded-xl bg-blue-50 flex-shrink-0 flex items-center justify-center text-[#1565C0] group-hover:bg-[#1565C0] group-hover:text-white transition-all duration-300">
                            <Book className="w-5 h-5" />
                          </div>
                          <div className="space-y-2 flex-1">
                            <h3 className="font-sans font-bold text-base text-slate-800 leading-snug group-hover:text-[#1565C0] transition-colors">
                              {book.chapterTitle}
                            </h3>
                            {book.coAuthor && (
                              <div className="flex items-center gap-1.5 text-xs text-slate-500 font-medium">
                                <Users className="w-3.5 h-3.5 text-slate-400" />
                                <span>Co-authored with: <span className="text-slate-700 font-semibold">{book.coAuthor}</span></span>
                              </div>
                            )}
                            <div className="flex items-start gap-1.5 text-xs text-gray-400 font-mono uppercase tracking-wider pt-1 border-t border-slate-50">
                              <Bookmark className="w-3.5 h-3.5 text-rose-500 mt-0.5 flex-shrink-0" />
                              <span className="leading-snug">Book: <span className="text-slate-600 font-semibold font-sans normal-case">{book.bookName}</span></span>
                            </div>
                          </div>
                        </div>
                      ))
                    ) : (
                      <div className="col-span-2 text-center py-12 text-gray-400 font-sans">
                        No book contributions listed. Add entries via the Admin Panel.
                      </div>
                    )}
                  </div>
                </motion.div>
              )}

              {activeTab === 'journals' && (
                <motion.div
                  key="journals-content"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.3 }}
                  className="max-w-4xl mx-auto space-y-8"
                  id="journals-reviewer-container"
                >
                  {/* Intro Line */}
                  <div className="bg-blue-50/50 border border-blue-100/60 rounded-2xl p-6 text-center">
                    <p className="text-[#1565C0] font-sans font-bold text-base sm:text-lg">
                      {config.journalReviewerIntro || 'Reviewed over 50 articles in prestigious international and national journals, including:'}
                    </p>
                  </div>

                  {/* Mobile View */}
                  <div className="md:hidden">
                    {journalReviewers.length > 0 ? (
                      <>
                        <div
                          ref={carouselRef}
                          onScroll={handleScroll}
                          className="flex overflow-x-auto snap-x snap-mandatory scroll-smooth gap-4 pb-4 px-4 -mx-4"
                          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
                        >
                          {journalReviewers.map((jr, index) => (
                            <div key={jr.id || index} className="snap-center shrink-0 w-[85vw] max-w-[320px] py-1">
                              <div className="bg-white border border-slate-100 rounded-xl px-5 py-4 flex items-center gap-3 shadow-sm hover:shadow transition-shadow hover:border-[#1565C0]/20 h-full">
                                <CheckCircle className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                                <span className="font-sans font-bold text-sm text-slate-700">
                                  {jr.journalName}
                                </span>
                              </div>
                            </div>
                          ))}
                        </div>
                        {/* Dot Indicators */}
                        <div className="flex justify-center gap-2 mt-3">
                          {journalReviewers.map((_, i) => (
                            <div
                              key={i}
                              onClick={() => {
                                const child = carouselRef.current?.children[i] as HTMLElement;
                                if (child) {
                                  child.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
                                }
                              }}
                              className={`h-2 rounded-full cursor-pointer transition-all duration-300 ${
                                activeMobileIndex === i ? 'w-4 bg-[#1565C0]' : 'w-2 bg-blue-200'
                              }`}
                            />
                          ))}
                        </div>
                        {/* Circular Arrow Buttons */}
                        <div className="flex justify-center gap-4 mt-3">
                          <button
                            onClick={scrollToPrev}
                            className="w-9 h-9 rounded-full bg-blue-100 text-[#1565C0] font-bold flex items-center justify-center shadow-sm hover:bg-blue-200 active:scale-95 transition-all"
                            aria-label="Previous card"
                          >
                            ←
                          </button>
                          <button
                            onClick={scrollToNext}
                            className="w-9 h-9 rounded-full bg-[#1565C0] text-white font-bold flex items-center justify-center shadow-sm hover:bg-blue-700 active:scale-95 transition-all"
                            aria-label="Next card"
                          >
                            →
                          </button>
                        </div>
                      </>
                    ) : (
                      <div className="text-center py-12 text-gray-400 font-sans">
                        No journals listed. Add journals via the Admin Panel.
                      </div>
                    )}
                  </div>

                  {/* Desktop View */}
                  <div className="hidden md:grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4" id="journals-list-grid">
                    {journalReviewers.length > 0 ? (
                      journalReviewers.map((jr) => (
                        <div
                          key={jr.id}
                          className="bg-white border border-slate-100 rounded-xl px-5 py-4 flex items-center gap-3 shadow-sm hover:shadow transition-shadow hover:border-[#1565C0]/20"
                        >
                          <CheckCircle className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                          <span className="font-sans font-bold text-sm text-slate-700">
                            {jr.journalName}
                          </span>
                        </div>
                      ))
                    ) : (
                      <div className="col-span-full text-center py-12 text-gray-400 font-sans">
                        No journals listed. Add journals via the Admin Panel.
                      </div>
                    )}
                  </div>
                </motion.div>
              )}

              {activeTab === 'social' && (
                <motion.div
                  key="social-content"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.3 }}
                  className="w-full"
                >
                  {/* Mobile View */}
                  <div className="md:hidden">
                    {socialMediaNetworking.length > 0 ? (
                      <>
                        <div
                          ref={carouselRef}
                          onScroll={handleScroll}
                          className="flex overflow-x-auto snap-x snap-mandatory scroll-smooth gap-4 pb-4 px-4 -mx-4"
                          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
                        >
                          {socialMediaNetworking.map((item, index) => (
                            <div key={item.id || index} className="snap-center shrink-0 w-[85vw] max-w-[320px] py-1">
                              <div className="bg-white rounded-2xl p-6 border border-slate-100 shadow-md hover:shadow-lg transition-all hover:border-[#1565C0]/20 flex gap-4 group h-full">
                                <div className="w-12 h-12 rounded-xl bg-blue-50 flex-shrink-0 flex items-center justify-center text-[#1565C0] group-hover:bg-[#1565C0] group-hover:text-white transition-all duration-300">
                                  <Globe className="w-5 h-5" />
                                </div>
                                <div className="space-y-2 flex-1">
                                  <h3 className="font-sans font-bold text-sm sm:text-base text-slate-800 leading-snug group-hover:text-[#1565C0] transition-colors">
                                    {item.role}
                                  </h3>
                                  <div className="flex items-start gap-1.5 text-xs text-slate-500 font-sans leading-relaxed pt-1 border-t border-slate-50">
                                    <span className="text-slate-600">{item.details}</span>
                                  </div>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                        {/* Dot Indicators */}
                        <div className="flex justify-center gap-2 mt-3">
                          {socialMediaNetworking.map((_, i) => (
                            <div
                              key={i}
                              onClick={() => {
                                const child = carouselRef.current?.children[i] as HTMLElement;
                                if (child) {
                                  child.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
                                }
                              }}
                              className={`h-2 rounded-full cursor-pointer transition-all duration-300 ${
                                activeMobileIndex === i ? 'w-4 bg-[#1565C0]' : 'w-2 bg-blue-200'
                              }`}
                            />
                          ))}
                        </div>
                        {/* Circular Arrow Buttons */}
                        <div className="flex justify-center gap-4 mt-3">
                          <button
                            onClick={scrollToPrev}
                            className="w-9 h-9 rounded-full bg-blue-100 text-[#1565C0] font-bold flex items-center justify-center shadow-sm hover:bg-blue-200 active:scale-95 transition-all"
                            aria-label="Previous card"
                          >
                            ←
                          </button>
                          <button
                            onClick={scrollToNext}
                            className="w-9 h-9 rounded-full bg-[#1565C0] text-white font-bold flex items-center justify-center shadow-sm hover:bg-blue-700 active:scale-95 transition-all"
                            aria-label="Next card"
                          >
                            →
                          </button>
                        </div>
                      </>
                    ) : (
                      <div className="text-center py-12 text-gray-400 font-sans">
                        No social media networking entries listed. Add entries via the Admin Panel.
                      </div>
                    )}
                  </div>

                  {/* Desktop View */}
                  <div className="hidden md:grid grid-cols-1 md:grid-cols-2 gap-6" id="social-networking-grid">
                    {socialMediaNetworking.length > 0 ? (
                      socialMediaNetworking.map((item) => (
                        <div
                          key={item.id}
                          className="bg-white rounded-2xl p-6 border border-slate-100 shadow-md hover:shadow-lg transition-all hover:border-[#1565C0]/20 flex gap-4 group"
                        >
                          <div className="w-12 h-12 rounded-xl bg-blue-50 flex-shrink-0 flex items-center justify-center text-[#1565C0] group-hover:bg-[#1565C0] group-hover:text-white transition-all duration-300">
                            <Globe className="w-5 h-5" />
                          </div>
                          <div className="space-y-2 flex-1">
                            <h3 className="font-sans font-bold text-base text-slate-800 leading-snug group-hover:text-[#1565C0] transition-colors">
                              {item.role}
                            </h3>
                            <div className="flex items-start gap-1.5 text-xs text-slate-500 font-sans leading-relaxed pt-1 border-t border-slate-50">
                              <span className="text-slate-600">{item.details}</span>
                            </div>
                          </div>
                        </div>
                      ))
                    ) : (
                      <div className="col-span-2 text-center py-12 text-gray-400 font-sans">
                        No social media networking entries listed. Add entries via the Admin Panel.
                      </div>
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </ScrollReveal>

      </div>
    </section>
  );
}
