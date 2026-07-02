import React, { useState, useEffect } from 'react';
import { Check } from 'lucide-react';
import { getCmsConfig } from '../lib/cmsState';
import ScrollReveal from './ScrollReveal';

export default function AreasOfExpertise() {
  const [config, setConfig] = useState(getCmsConfig());

  useEffect(() => {
    const handleUpdate = () => {
      setConfig(getCmsConfig());
    };
    window.addEventListener('cms_config_changed', handleUpdate);
    return () => window.removeEventListener('cms_config_changed', handleUpdate);
  }, []);

  const list = config.areasOfExpertiseList || [];

  return (
    <section id="expertise" className="py-20 bg-gradient-to-b from-white via-slate-50/30 to-white overflow-hidden border-t border-gray-100 scroll-mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <ScrollReveal delay={0} direction="up">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs uppercase font-extrabold tracking-widest text-[#1565C0] font-mono bg-blue-50 px-3.5 py-1.5 rounded-full border border-blue-200/50">
              SPECIALIST DIAGNOSIS & CARE
            </span>
            <h2 className="text-3xl md:text-4xl font-display font-extrabold text-[#1565C0] tracking-tight mt-4">
              {config.areasOfExpertiseTitle || 'Areas of Expertise & Conditions Treated'}
            </h2>
            <p className="mt-3 text-gray-500 font-sans text-sm md:text-base leading-relaxed">
              Offering clinical diagnostics, targeted therapies, and personalized disease management protocols for the following conditions:
            </p>
          </div>
        </ScrollReveal>

        {/* Tag/Pill Grid */}
        <div className="max-w-5xl mx-auto">
          <div className="flex flex-wrap justify-center gap-4">
            {list.map((item, index) => (
              <ScrollReveal key={item.id} delay={index * 20} direction="up">
                <div
                  className="bg-white px-5 py-3 sm:px-6 sm:py-3.5 rounded-2xl border border-slate-100 shadow-sm flex items-center gap-3 hover:border-blue-200/60 hover:shadow-md hover:-translate-y-0.5 transition-all duration-300 group"
                >
                  <div className="w-5 h-5 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center flex-shrink-0 group-hover:bg-blue-600 group-hover:text-white transition-all duration-300">
                    <Check className="w-3 h-3 stroke-[3]" />
                  </div>
                  <span className="font-sans font-semibold text-sm sm:text-base text-slate-800 group-hover:text-[#1565C0] transition-colors">
                    {item.text}
                  </span>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
