import { useState, useEffect } from 'react';
import { Check, Star } from 'lucide-react';
import { getCmsConfig } from '../lib/cmsState';
import ScrollReveal from './ScrollReveal';

const colorMap = {
  blue: { bg: 'bg-blue-100', text: 'text-[#2563eb]' },
  green: { bg: 'bg-green-100', text: 'text-green-600' },
  red: { bg: 'bg-red-100', text: 'text-red-600' },
  purple: { bg: 'bg-purple-100', text: 'text-purple-600' },
  amber: { bg: 'bg-amber-100', text: 'text-amber-600' }
};

export default function Hero() {
  const [config, setConfig] = useState(getCmsConfig());

  useEffect(() => {
    const handleUpdate = () => {
      setConfig(getCmsConfig());
    };
    window.addEventListener('cms_config_changed', handleUpdate);
    return () => window.removeEventListener('cms_config_changed', handleUpdate);
  }, []);

  return (
    <section id="about" className="pt-24 md:pt-32 pb-12 hero-gradient overflow-hidden scroll-mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column - Doctor's Qualifications */}
          <div className="lg:col-span-7">
            <ScrollReveal delay={0} direction="up">
              <div className="space-y-6">
                <span className="text-[#0ea5e9] tracking-wider font-bold text-xs uppercase block font-sans">
                  {config.aboutSubtitle}
                </span>
                
                <h1 className="text-[#1565C0] font-display font-extrabold text-3xl sm:text-4xl md:text-5xl leading-tight tracking-tight">
                  {config.aboutTitle}
                </h1>
                
                <p className="text-gray-600 font-sans text-base md:text-lg leading-relaxed max-w-2xl">
                  {config.aboutDescription}
                </p>
                
                <div className="space-y-3.5 pt-2">
                  {config.qualifications.map((qual) => {
                    const styling = colorMap[qual.checkmarkColor || 'blue'];
                    return (
                      <div key={qual.id} className="flex items-start gap-3">
                        <div className={`flex-shrink-0 mt-1 ${styling.bg} p-0.5 rounded-full ${styling.text}`}>
                          <Check className="w-4 h-4 stroke-[3]" />
                        </div>
                        <p className="text-gray-700 font-sans text-sm md:text-base">
                          {qual.text}
                          {qual.highlight && (
                            <span className="font-extrabold text-[#0a2e5c] bg-amber-50 border border-amber-200 px-1.5 py-0.5 rounded text-xs md:text-sm mx-1">
                              {qual.highlight}
                            </span>
                          )}
                          {qual.extra && <span className="font-medium text-[#0a2e5c]">{qual.extra}</span>}
                        </p>
                      </div>
                    );
                  })}
                </div>

                {/* Professional Experience Timeline */}
                <div className="pt-6 space-y-4 border-t border-slate-100">
                  <h3 className="font-display font-extrabold text-[#1565C0] text-lg">Professional Experience</h3>
                  <div className="relative pl-6 border-l border-blue-100 space-y-5">
                    <div className="relative">
                      <div className="absolute -left-[29px] top-1.5 w-3.5 h-3.5 rounded-full border-2 border-white bg-[#1565C0] shadow-sm" />
                      <h4 className="font-sans font-bold text-slate-800 text-sm sm:text-base">Senior Resident, Dept. of Rheumatology</h4>
                      <p className="text-xs text-slate-400 font-semibold uppercase tracking-wider mt-0.5">Manipal Hospitals, Bengaluru</p>
                      <p className="text-xs text-slate-500 font-medium font-sans">Dec 2020 – Feb 2022</p>
                    </div>
                    <div className="relative">
                      <div className="absolute -left-[29px] top-1.5 w-3.5 h-3.5 rounded-full border-2 border-white bg-[#1565C0] shadow-sm" />
                      <h4 className="font-sans font-bold text-slate-800 text-sm sm:text-base">Senior Resident, Dept. of Rheumatology</h4>
                      <p className="text-xs text-slate-400 font-semibold uppercase tracking-wider mt-0.5">AIIMS, New Delhi</p>
                      <p className="text-xs text-slate-500 font-medium font-sans">Aug 2019 – Dec 2020</p>
                    </div>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>

          {/* Right Column - Premium Profile Card */}
          <div className="lg:col-span-5 flex justify-center">
            <ScrollReveal delay={150} direction="up">
              <div className="relative w-full max-w-[420px] rounded-[2rem] overflow-hidden bg-white shadow-2xl border border-gray-100 group">
                
                {/* Photo Area with overlay gradient */}
                <div className="relative aspect-[3/4] overflow-hidden flex items-center justify-center bg-slate-100">
                  {config.aboutPhoto ? (
                    <img 
                      src={config.aboutPhoto} 
                      alt={config.heroName} 
                      width={420}
                      height={560}
                      loading="lazy"
                      className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                      referrerPolicy="no-referrer"
                    />
                  ) : (
                    <div className="text-slate-400 font-sans text-sm">No Photo</div>
                  )}
                  
                  {/* Professional Overlay Gradient */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#011d3d] via-[#011d3d]/45 to-transparent"></div>
                  
                  {/* Overlay Text details */}
                  <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8 space-y-4">
                    <div>
                      <h2 className="text-2xl sm:text-3xl font-display font-extrabold text-white tracking-tight">
                        {config.heroName}
                      </h2>
                      <p className="text-blue-200 font-sans text-xs sm:text-sm font-medium tracking-wide mt-0.5">
                        {config.heroTitle}
                      </p>
                    </div>
                    
                    {/* Badge */}
                    <div className="inline-flex items-center gap-1.5 bg-amber-500/20 border border-amber-400/30 px-3 py-1 rounded-full text-amber-300 font-sans text-xs font-semibold">
                      <Star className="w-3.5 h-3.5 fill-amber-300" />
                      <span>DM Gold Medalist — IPGMER/SSKM</span>
                    </div>

                    {/* High-impact info grid */}
                    <div className="grid grid-cols-3 gap-2 pt-2 border-t border-white/10 text-center">
                      <div className="py-1">
                        <p className="text-white font-display font-bold text-base sm:text-lg">6+</p>
                        <p className="text-blue-200 text-[9px] font-sans font-semibold uppercase tracking-wider">Post-MD Exp.</p>
                      </div>
                      <div className="py-1 border-x border-white/10">
                        <p className="text-white font-display font-bold text-base sm:text-lg">RCP UK</p>
                        <p className="text-blue-200 text-[9px] font-sans font-semibold uppercase tracking-wider">Certified</p>
                      </div>
                      <div className="py-1">
                        <p className="text-white font-display font-bold text-base sm:text-lg">DM</p>
                        <p className="text-blue-200 text-[9px] font-sans font-semibold uppercase tracking-wider">Rheumatology</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>

        {/* Quick Facts Horizontal Blue Bar */}
        <ScrollReveal delay={300} direction="up">
          <div 
            className="mt-16 bg-[#2563eb] rounded-2xl shadow-xl overflow-hidden grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-blue-500/30 text-white"
            id="hero-facts-bar"
          >
            <div className="p-6 text-center flex flex-col justify-center items-center">
              <span className="font-display font-extrabold text-2xl md:text-3xl tracking-tight block">
                {config.factsPatientsTreated}
              </span>
              <span className="text-blue-100 text-xs font-sans tracking-wide font-medium mt-1">PATIENTS TREATED</span>
            </div>
            <div className="p-6 text-center flex flex-col justify-center items-center">
              <span className="font-display font-extrabold text-2xl md:text-3xl tracking-tight block">
                {config.factsAcademicExcellence}
              </span>
              <span className="text-blue-100 text-xs font-sans tracking-wide font-medium mt-1">ACADEMIC EXCELLENCE</span>
            </div>
            <div className="p-6 text-center flex flex-col justify-center items-center">
              <span className="font-display font-extrabold text-2xl md:text-3xl tracking-tight block">
                {config.factsSpecializationDegree}
              </span>
              <span className="text-blue-100 text-xs font-sans tracking-wide font-medium mt-1">SPECIALIZATION DEGREE</span>
            </div>
            <div className="p-6 text-center flex flex-col justify-center items-center">
              <span className="font-display font-extrabold text-2xl md:text-3xl tracking-tight block">
                {config.factsFormerlyAssociatedWith}
              </span>
              <span className="text-blue-100 text-xs font-sans tracking-wide font-medium mt-1">FORMERLY ASSOCIATED WITH</span>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
