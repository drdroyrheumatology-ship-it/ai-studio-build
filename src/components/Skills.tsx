import React, { useState, useEffect } from 'react';
import { ArrowRight, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { getCmsConfig, renderIcon } from '../lib/cmsState';

interface SkillsProps {
  onOpenConsultation: () => void;
}

const getExpandedDescription = (title: string, defaultDesc: string): string[] => {
  const normalizedTitle = title.toLowerCase().trim();
  if (normalizedTitle.includes('clinical immunology')) {
    return [
      "Clinical Immunology is a highly specialized branch of medicine dedicated to the study, diagnosis, and treatment of disorders caused by immune system dysfunctions. This includes autoimmune diseases, immunodeficiencies, and severe allergic reactions where the body's natural defense mechanism mistakenly attacks its own healthy tissues or fails to protect against external pathogens.",
      "Dr. Debaditya Roy provides comprehensive clinical care for a wide range of immunological conditions, including systemic vasculitis, autoinflammatory syndromes, and complex immune deficiencies. By utilizing state-of-the-art diagnostic laboratory assays, genetic testing, and immunological profiling, he identifies the precise underlying cellular pathways responsible for the patient's symptoms.",
      "His specialized training and extensive research in immunology allow him to utilize advanced targeted therapies, including biological agents and modern immunomodulators. This ensures that patients receive a highly personalized and effective treatment plan tailored specifically to their immune profile, resulting in improved long-term outcomes and superior disease management."
    ];
  }
  if (normalizedTitle.includes('rheumatology') && !normalizedTitle.includes('sce')) {
    return [
      "Rheumatology is the medical subspecialty focused on the non-surgical evaluation and management of chronic inflammatory disorders affecting joints, muscles, bones, and surrounding connective tissues. These conditions often present with persistent joint pain, swelling, stiffness, and fatigue, which can significantly impair daily activities and reduce overall quality of life if left untreated.",
      "Dr. Roy specializes in treating prevalent as well as rare rheumatological conditions, including Rheumatoid Arthritis, Ankylosing Spondylitis, Psoriatic Arthritis, Gout, and Osteoporosis. He is also highly experienced in handling systemic autoimmune rheumatic diseases (SARD) such as Systemic Lupus Erythematosus (SLE), Sjögren's Syndrome, and Scleroderma, which can impact internal organs.",
      "With his deep clinical expertise, Dr. Roy implements cutting-edge treatment protocols integrating oral therapies, joint injections, and biological infusions. He works closely with patients to establish personalized therapeutic goals, focusing on achieving early disease remission, preventing structural joint damage, and restoring mobility and functional independence."
    ];
  }
  if (normalizedTitle.includes('dm degree') || normalizedTitle === 'dm' || normalizedTitle.includes('doctorate')) {
    return [
      "The DM (Doctorate in Medicine) in Clinical Immunology & Rheumatology represents the absolute pinnacle of specialized medical education in India. It is a highly competitive, intensive three-year post-doctoral residency program that is only accessible to physicians who have already completed their MBBS and MD in General Medicine, ensuring an exceptionally solid clinical foundation.",
      "Dr. Debaditya Roy earned his DM from IPGMER/SSKM, Kolkata, where his exceptional dedication and academic brilliance were recognized with a prestigious Gold Medal. Throughout this rigorous training, he gained profound experience in managing acute rheumatological emergencies, conducting clinical trials, and performing intricate diagnostic and therapeutic joint aspirations and biopsies.",
      "This highest tier of training equips Dr. Roy with the comprehensive expertise and clinical judgment necessary to tackle the most challenging and diagnostically elusive autoimmune diseases. Patients can trust that they are receiving care from a physician certified at the highest academic and clinical levels of the medical profession."
    ];
  }
  if (normalizedTitle.includes('sce') || normalizedTitle.includes('specialty certificate')) {
    return [
      "The Specialty Certificate Examination (SCE) in Rheumatology is a highly rigorous, internationally recognized credential awarded by the Royal College of Physicians of the United Kingdom and the British Society for Rheumatology. It is designed to assess the specialist knowledge, clinical reasoning, and decision-making capabilities of practicing rheumatologists against stringent global standards.",
      "Dr. Roy successfully cleared this examination, which validates his proficiency across all domains of modern rheumatology, including clinical diagnosis, interpretation of advanced imaging (like musculoskeletal ultrasound and MRI), pharmacology of disease-modifying antirheumatic drugs (DMARDs), and the latest international guidelines for patient care.",
      "Holding this certification confirms Dr. Roy's alignment with contemporary British and European clinical guidelines. It demonstrates a commitment to maintaining an international standard of clinical excellence, ensuring that his patients in India receive the same high-quality, evidence-based care provided in top-tier global medical institutions."
    ];
  }
  if (normalizedTitle.includes('eular')) {
    return [
      "The EULAR (European Alliance of Associations for Rheumatology) European Certificate in Rheumatology is an elite post-graduate qualification. EULAR is the leading scientific and clinical organization in Europe dedicated to the advancement of rheumatic and musculoskeletal diseases, and its educational courses are highly regarded worldwide.",
      "Dr. Roy completed this intensive European curriculum, which emphasizes the latest evidence-based guidelines for the diagnosis and management of rheumatologic conditions. The program covers comprehensive modules ranging from pediatric rheumatology and bone densitometry to advanced therapeutics and the management of multi-organ autoimmune manifestations.",
      "This European certification equips Dr. Roy with a global perspective on rheumatological care. It enables him to integrate standard European medical practices and advanced therapeutic algorithms into his daily clinic, ensuring his patients have access to the most progressive, globally validated treatment options available today."
    ];
  }

  // Fallback split for custom skills
  if (defaultDesc) {
    const paragraphs = defaultDesc.split(/\n+/).map(p => p.trim()).filter(Boolean);
    if (paragraphs.length > 0) return paragraphs;
  }
  return [defaultDesc || "No additional description available."];
};

export default function Skills({ onOpenConsultation }: SkillsProps) {
  const [config, setConfig] = useState(getCmsConfig());
  const [selectedSkill, setSelectedSkill] = useState<typeof config.skillsList[0] | null>(null);
  const [page, setPage] = useState(0);
  const [touchStart, setTouchStart] = useState<number | null>(null);
  const [touchEnd, setTouchEnd] = useState<number | null>(null);

  const pageSize = 6;
  const totalPages = Math.ceil(config.skillsList.length / pageSize);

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
  }, [config.skillsList.length, totalPages, page]);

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

  return (
    <section id="skills" className="py-20 bg-gradient-to-b from-white via-[#f0f7ff]/70 to-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-[#1565C0] font-display font-extrabold text-3xl sm:text-4xl tracking-tight">
            {config.skillsTitle}
          </h2>
          <div className="w-16 h-1 bg-amber-500 mx-auto mt-4 rounded-full"></div>
        </div>

        {/* Sliding Carousel Wrapper */}
        <div className="relative w-full overflow-hidden">
          <motion.div
            className="flex w-full"
            animate={{ x: `-${page * 100}%` }}
            transition={{ type: 'spring', stiffness: 180, damping: 25 }}
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
          >
            {Array.from({ length: totalPages || 1 }).map((_, pageIdx) => {
              const pageSkills = config.skillsList.slice(pageIdx * pageSize, (pageIdx + 1) * pageSize);
              return (
                <div key={pageIdx} className="w-full flex-shrink-0 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 px-1 py-2">
                  {pageSkills.map((skill, index) => (
                    <motion.div
                      key={skill.id}
                      onClick={() => setSelectedSkill(skill)}
                      className="bg-white p-8 rounded-2xl border border-gray-100/80 shadow-md card-shadow-hover flex flex-col justify-between cursor-pointer hover:border-blue-200/60 hover:-translate-y-1 transition-all duration-300 group"
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: index * 0.05 }}
                    >
                      <div className="space-y-4">
                        <div className={`w-12 h-12 ${skill.bgColor} rounded-xl flex items-center justify-center ${skill.iconColor} group-hover:scale-105 transition-transform duration-300`}>
                          {skill.icon && (skill.icon.startsWith('http') || skill.icon.startsWith('data:')) ? (
                            <img
                              src={skill.icon}
                              alt={skill.title}
                              className="w-6 h-6 object-contain"
                              referrerPolicy="no-referrer"
                            />
                          ) : (
                            renderIcon(skill.icon, "w-6 h-6 stroke-[2]")
                          )}
                        </div>
                        <h3 className={`font-display font-bold text-lg ${skill.titleColor} tracking-tight group-hover:text-blue-600 transition-colors`}>
                          {skill.title}
                        </h3>
                        <p className="text-gray-600 font-sans text-sm leading-relaxed">
                          {skill.desc}
                        </p>
                      </div>

                      {/* Intuitive visual prompt */}
                      <div className="mt-6 flex items-center gap-1.5 text-xs font-bold text-[#1565C0] font-sans group-hover:translate-x-1 transition-all duration-300">
                        <span>View Full Details</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </div>
                    </motion.div>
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

        {/* Carousel Navigation Bar (hidden if total skills <= 6) */}
        {totalPages > 1 && (
          <div className="flex items-center justify-center gap-6 mt-8">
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

        {/* Fixed Promo CTA Banner (remains separate below the sliding grid) */}
        <div className="mt-16 max-w-5xl mx-auto">
          <motion.a
            href="https://wa.me/919354465808"
            target="_blank"
            rel="noopener noreferrer"
            className="block rounded-2xl shadow-xl overflow-hidden relative cursor-pointer group"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.2 }}
            id="skills-cta-card"
          >
            {/* Rich multi-stop gradient background */}
            <div className="absolute inset-0 bg-gradient-to-r from-[#8b5cf6] via-[#d946ef] to-[#f43f5e] transition-opacity duration-300 group-hover:opacity-95"></div>
            
            {/* Ambient pattern layer */}
            <div className="absolute inset-0 opacity-10 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-white via-transparent to-transparent"></div>
            
            {/* Card Content */}
            <div className="relative h-full p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 text-white">
              <div className="space-y-2">
                <span className="text-[10px] uppercase font-bold tracking-widest text-white/80 font-mono">
                  {config.promoCategory}
                </span>
                <h3 className="font-display font-bold text-2xl leading-snug tracking-tight">
                  {config.promoTitle}
                </h3>
                <p className="text-white/80 font-sans text-sm leading-relaxed max-w-3xl">
                  {config.promoDescription}
                </p>
              </div>
              <div className="flex items-center gap-2 font-mono font-bold text-xs uppercase tracking-wider group-hover:gap-3 transition-all pt-2 md:pt-0 whitespace-nowrap bg-white/10 hover:bg-white/20 px-5 py-3 rounded-xl border border-white/10 shadow-sm">
                <span>{config.promoButtonText}</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </div>
            </div>
          </motion.a>
        </div>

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
                      renderIcon(selectedSkill.icon, "w-8 h-8 stroke-[2]")
                    )}
                  </div>
                  <div>
                    <h3 className="font-display font-extrabold text-2xl text-[#0a2e5c] tracking-tight">
                      {selectedSkill.title}
                    </h3>
                    <p className="text-[10px] text-slate-400 font-mono mt-0.5 uppercase tracking-wider font-bold">Specialized Area of Practice</p>
                  </div>
                </div>

                <div className="w-full h-px bg-slate-100" />

                {/* Detailed Paragraphs */}
                <div className="space-y-4 max-h-[50vh] overflow-y-auto pr-2 scrollbar-thin">
                  {getExpandedDescription(selectedSkill.title, selectedSkill.desc).map((paragraph, idx) => (
                    <p key={idx} className="text-slate-600 font-sans text-sm sm:text-base leading-relaxed">
                      {paragraph}
                    </p>
                  ))}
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
