import React, { useState, useEffect } from 'react';
import { Shield, BookOpen, Award, CheckCircle2 } from 'lucide-react';
import { getCmsConfig } from '../lib/cmsState';
import ScrollReveal from './ScrollReveal';

export default function MembershipsAndAffiliations() {
  const [config, setConfig] = useState(getCmsConfig());

  useEffect(() => {
    const handleUpdate = () => {
      setConfig(getCmsConfig());
    };
    window.addEventListener('cms_config_changed', handleUpdate);
    return () => window.removeEventListener('cms_config_changed', handleUpdate);
  }, []);

  const memberships = config.membershipsList || [];

  return (
    <section id="affiliations" className="py-20 bg-gradient-to-b from-[#f8fafc]/50 to-white border-t border-slate-100 overflow-hidden scroll-mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Title and trust badge */}
          <div className="lg:col-span-5">
            <ScrollReveal direction="left" delay={0} className="space-y-6">
              <span className="text-xs uppercase font-extrabold tracking-widest text-[#1565C0] font-mono bg-blue-50 px-3.5 py-1.5 rounded-full border border-blue-200/50">
                TRUST & ACCREDITATIONS
              </span>
              <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-[#1565C0] tracking-tight leading-tight">
                {config.membershipsTitle || 'Memberships & Professional Affiliations'}
              </h2>
              <div className="w-16 h-1 bg-amber-500 rounded-full"></div>
              <p className="text-gray-600 font-sans text-sm sm:text-base leading-relaxed">
                Committed to active participation in global clinical communities, contributing to medical literature peer review, and maintaining registered credentials with medical boards.
              </p>

              {/* Registration Trust Badge */}
              <div
                className="bg-white p-6 rounded-2xl border border-[#1565C0]/20 shadow-lg relative overflow-hidden flex items-center gap-4 group mt-6"
              >
                <div className="absolute top-0 right-0 w-24 h-24 bg-[#1565C0]/5 rounded-full -mr-8 -mt-8 group-hover:scale-110 transition-transform duration-300" />
                <div className="w-12 h-12 bg-emerald-50 text-emerald-600 rounded-xl flex items-center justify-center flex-shrink-0">
                  <CheckCircle2 className="w-6 h-6 stroke-[2]" />
                </div>
                <div>
                  <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider font-mono">Official Medical Council</span>
                  <h4 className="text-lg font-display font-extrabold text-[#1565C0] tracking-tight">
                    {config.wbmcRegistration || 'WBMC Reg. No. 72514'}
                  </h4>
                  <p className="text-xs text-slate-500 font-sans mt-0.5">West Bengal Medical Council Registered Practitioner</p>
                </div>
              </div>
            </ScrollReveal>
          </div>

          {/* Right Column: List of Memberships and Journal Reviewer Badge */}
          <div className="lg:col-span-7">
            <ScrollReveal direction="right" delay={150} className="space-y-8">
              {/* Membership List */}
              <div className="space-y-4">
                {memberships.map((membership) => (
                  <div
                    key={membership.id}
                    className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm flex items-start gap-4 hover:border-blue-100 hover:shadow-md transition-all duration-300"
                  >
                    <div className="w-10 h-10 bg-blue-50 text-blue-600 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Award className="w-5 h-5 stroke-[2]" />
                    </div>
                    <div>
                      <p className="font-sans font-semibold text-slate-800 text-sm sm:text-base leading-relaxed">
                        {membership.text}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Journal Reviewer Card */}
              {config.journalReviewerText && (
                <div
                  className="bg-[#1565C0]/5 p-6 rounded-2xl border border-[#1565C0]/10 flex flex-col sm:flex-row items-start sm:items-center gap-5 relative overflow-hidden mt-6"
                >
                  <div className="w-12 h-12 bg-[#1565C0] text-white rounded-xl flex items-center justify-center flex-shrink-0 shadow-md">
                    <BookOpen className="w-6 h-6 stroke-[2]" />
                  </div>
                  <div className="space-y-1">
                    <h4 className="font-display font-extrabold text-[#1565C0] text-base">
                      Active Journal Reviewer
                    </h4>
                    <p className="text-slate-700 font-sans text-sm leading-relaxed">
                      {config.journalReviewerText}
                    </p>
                  </div>
                </div>
              )}
            </ScrollReveal>
          </div>

        </div>

      </div>
    </section>
  );
}
