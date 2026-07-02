import React, { useState, useEffect } from 'react';
import { MessageSquare, X, Send, ArrowUp } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { getCmsConfig } from '../lib/cmsState';

export function Footer() {
  const [showWhatsappPopup, setShowWhatsappPopup] = useState(false);
  const [whatsappMsg, setWhatsappMsg] = useState('');
  const [config, setConfig] = useState(getCmsConfig());

  useEffect(() => {
    const handleUpdate = () => {
      setConfig(getCmsConfig());
    };
    window.addEventListener('cms_config_changed', handleUpdate);
    return () => window.removeEventListener('cms_config_changed', handleUpdate);
  }, []);

  const handleWhatsappSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!whatsappMsg.trim()) return;
    
    // Clean and derive phone number (defaulting to a solid default if needed)
    const cleanedPhone = config.contactPhone.replace(/[^0-9]/g, '');
    const text = encodeURIComponent(whatsappMsg);
    window.open(`https://api.whatsapp.com/send?phone=${cleanedPhone}&text=${text}`, '_blank');
    setWhatsappMsg('');
    setShowWhatsappPopup(false);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#1565C0] text-white py-12 relative border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 border-b border-white/10 pb-8">
          {/* Logo and Copyright */}
          <div className="space-y-1 text-center md:text-left">
            <h4 className="font-display font-extrabold text-lg tracking-wider uppercase text-white">
              {config.heroName}
            </h4>
            <p className="text-xs text-blue-100 font-sans">
              © {new Date().getFullYear()} {config.footerCopyright}
            </p>
          </div>

          {/* Social and Policy Links */}
          <div className="flex flex-wrap justify-center items-center gap-x-4 gap-y-2 text-xs font-semibold text-blue-100">
            {config.socialMediaList.map((social) => (
              <React.Fragment key={social.id}>
                <a
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-amber-300 transition-colors capitalize"
                >
                  {social.platform}
                </a>
                <span className="text-white/20">|</span>
              </React.Fragment>
            ))}
            <a href="#privacy" className="hover:text-amber-300 transition-colors">Privacy Policy</a>
            <span className="text-white/20">|</span>
            <a href="#disclaimer" className="hover:text-amber-300 transition-colors">Medical Disclaimer</a>
          </div>
        </div>

        {/* Medical Disclaimer Disclaimer Warning Block */}
        <div id="disclaimer" className="mt-8 text-[10px] sm:text-xs text-blue-100/80 leading-relaxed max-w-4xl mx-auto text-center font-sans">
          <p className="font-bold text-white uppercase tracking-wide mb-1">
            {config.footerDisclaimerTitle}:
          </p>
          {config.footerDisclaimerText}
        </div>
      </div>

      {/* Floating Action Button (Scroll to Top) */}
      <button
        onClick={scrollToTop}
        className="fixed bottom-24 right-6 p-3 bg-slate-800/80 backdrop-blur text-white hover:bg-slate-700 rounded-full shadow-lg border border-slate-700 hover:-translate-y-1 transition-all z-30 flex items-center justify-center cursor-pointer"
        title="Scroll to Top"
        id="scroll-to-top-btn"
      >
        <ArrowUp className="w-4 h-4" />
      </button>

      {/* Floating Green WhatsApp Button and Interactive Quick-Chat bubble */}
      <div className="fixed bottom-6 right-6 z-30">
        <AnimatePresence>
          {showWhatsappPopup && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 10 }}
              className="absolute bottom-16 right-0 w-80 bg-white text-slate-800 rounded-2xl shadow-2xl border border-gray-100 overflow-hidden"
              id="whatsapp-chat-bubble"
            >
              {/* WhatsApp Header */}
              <div className="bg-[#075e54] p-4 text-white flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center font-bold text-lg text-white">
                    {config.heroName.split(' ').map(n => n[0]).join('').substring(0, 2)}
                  </div>
                  <div>
                    <h5 className="font-bold text-sm">{config.heroName}</h5>
                    <p className="text-[10px] text-emerald-100">Typically replies within a few hours</p>
                  </div>
                </div>
                <button
                  onClick={() => setShowWhatsappPopup(false)}
                  className="p-1 hover:bg-white/10 rounded-full text-white transition-colors"
                  id="close-whatsapp-bubble-btn"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Chat Area */}
              <div className="p-4 bg-[#ece5dd] h-48 overflow-y-auto space-y-3">
                <div className="bg-white rounded-lg p-3 shadow-sm text-xs max-w-[85%] relative rounded-tl-none">
                  <p className="leading-relaxed">
                    Hello! I am {config.heroName}'s virtual medical assistant. Ask me anything, or send a direct text to our clinic.
                  </p>
                  <span className="text-[9px] text-gray-400 absolute bottom-1 right-2">Just now</span>
                </div>
              </div>

              {/* Input Area */}
              <form onSubmit={handleWhatsappSubmit} className="p-3 bg-white border-t border-gray-100 flex gap-2">
                <input
                  type="text"
                  placeholder="Type a message..."
                  value={whatsappMsg}
                  onChange={(e) => setWhatsappMsg(e.target.value)}
                  className="flex-1 px-3 py-2 border border-gray-200 rounded-full focus:outline-none focus:border-[#075e54] text-xs"
                  id="whatsapp-input-field"
                />
                <button
                  type="submit"
                  className="p-2 bg-[#128c7e] hover:bg-[#075e54] rounded-full text-white transition-colors flex items-center justify-center cursor-pointer"
                  id="whatsapp-send-btn"
                >
                  <Send className="w-3.5 h-3.5" />
                </button>
              </form>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Primary WhatsApp Green Button */}
        <button
          onClick={() => setShowWhatsappPopup(!showWhatsappPopup)}
          className="w-14 h-14 bg-[#25d366] hover:bg-[#20ba5a] rounded-full shadow-2xl flex items-center justify-center text-white transition-all transform hover:scale-110 active:scale-95 cursor-pointer hover:shadow-emerald-500/20"
          title="Chat on WhatsApp"
          id="whatsapp-toggle-btn"
        >
          <MessageSquare className="w-6 h-6 fill-white text-emerald-500" />
          <span className="absolute -top-1 -right-1 flex h-4 w-4">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-4 w-4 bg-emerald-500 border-2 border-white"></span>
          </span>
        </button>
      </div>
    </footer>
  );
}

export default React.memo(Footer);
