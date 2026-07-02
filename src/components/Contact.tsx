import React, { useState, useEffect } from 'react';
import { Mail, Phone } from 'lucide-react';
import { getCmsConfig } from '../lib/cmsState';
import ScrollReveal from './ScrollReveal';

export default function Contact() {
  const [config, setConfig] = useState(getCmsConfig());

  useEffect(() => {
    const handleUpdate = () => {
      setConfig(getCmsConfig());
    };
    window.addEventListener('cms_config_changed', handleUpdate);
    return () => window.removeEventListener('cms_config_changed', handleUpdate);
  }, []);

  return (
    <section id="contact" className="py-20 network-bg scroll-mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <ScrollReveal delay={0} direction="up">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-[#1565C0] font-display font-extrabold text-3xl sm:text-4xl tracking-tight">
              Get In Touch
            </h2>
            <p className="text-gray-500 font-sans text-sm md:text-base mt-3">
              For appointments, consultations, and professional collaborations.
            </p>
            <div className="w-16 h-1 bg-amber-500 mx-auto mt-4 rounded-full"></div>
          </div>
        </ScrollReveal>

        {/* Info Cards (Horizontal Blue Grid) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          
          {/* Card 1: Email */}
          <ScrollReveal delay={150} direction="left">
            <a
              href={`mailto:${config.contactEmail}`}
              className="bg-[#1e50a2] p-8 rounded-2xl flex flex-col sm:flex-row items-center text-center sm:text-left gap-5 text-white shadow-xl hover:bg-[#1a4791] transition-all block"
            >
              <div className="p-4 bg-white/10 rounded-xl text-white">
                <Mail className="w-6 h-6" />
              </div>
              <div>
                <p className="text-blue-200 text-[10px] font-bold uppercase tracking-widest font-mono">
                  EMAIL ADDRESS
                </p>
                <p className="text-lg sm:text-xl font-display font-extrabold tracking-tight mt-0.5 break-all">
                  {config.contactEmail}
                </p>
              </div>
            </a>
          </ScrollReveal>

          {/* Card 2: Phone */}
          <ScrollReveal delay={150} direction="right">
            <a
              href={`tel:${config.contactPhone.replace(/\s+/g, '')}`}
              className="bg-[#1e50a2] p-8 rounded-2xl flex flex-col sm:flex-row items-center text-center sm:text-left gap-5 text-white shadow-xl hover:bg-[#1a4791] transition-all block"
            >
              <div className="p-4 bg-white/10 rounded-xl text-white">
                <Phone className="w-6 h-6" />
              </div>
              <div>
                <p className="text-blue-200 text-[10px] font-bold uppercase tracking-widest font-mono">
                  PHONE NUMBER
                </p>
                <p className="text-lg sm:text-xl font-display font-extrabold tracking-tight mt-0.5">
                  {config.contactPhone}
                </p>
              </div>
            </a>
          </ScrollReveal>
        </div>

      </div>
    </section>
  );
}
