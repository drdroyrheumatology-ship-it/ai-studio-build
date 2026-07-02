import { useState, useEffect } from 'react';
import { motion } from 'motion/react';

interface LoadingScreenProps {
  onComplete?: () => void;
}

const IMMUNOLOGY_TIPS = [
  "Initializing clinical dashboard...",
  "Loading autoimmune diagnosis pathways...",
  "Retrieving peer-reviewed publications...",
  "Synchronizing Gold Medalist credentials...",
  "Preparing rheumatology procedural skills...",
  "Securing medical connection..."
];

export default function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const [tipIndex, setTipIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setTipIndex((prev) => (prev + 1) % IMMUNOLOGY_TIPS.length);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-white font-sans overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-blue-50/50 blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-emerald-50/40 blur-[120px]" />
      </div>

      {/* Main content wrapper */}
      <div className="relative flex flex-col items-center justify-center max-w-md px-6 text-center z-10">
        
        {/* Immunology Illustration Container */}
        <div className="relative w-72 h-72 flex items-center justify-center mb-8">
          
          {/* Defensive Shield Expanding Waves */}
          <motion.div
            className="absolute border-2 border-sky-400/30 rounded-full"
            initial={{ width: 64, height: 64, opacity: 0.8 }}
            animate={{ width: 180, height: 180, opacity: 0 }}
            transition={{ repeat: Infinity, duration: 2.2, ease: "easeOut" }}
          />
          <motion.div
            className="absolute border-2 border-emerald-400/20 rounded-full"
            initial={{ width: 64, height: 64, opacity: 0.8 }}
            animate={{ width: 250, height: 250, opacity: 0 }}
            transition={{ repeat: Infinity, duration: 2.2, delay: 0.7, ease: "easeOut" }}
          />
          <motion.div
            className="absolute border border-blue-300/10 rounded-full"
            initial={{ width: 64, height: 64, opacity: 0.5 }}
            animate={{ width: 320, height: 320, opacity: 0 }}
            transition={{ repeat: Infinity, duration: 2.2, delay: 1.4, ease: "easeOut" }}
          />

          {/* Central Pulsing Protective Lymphocyte/Shield */}
          <motion.div
            className="absolute w-20 h-20 rounded-full bg-gradient-to-tr from-[#1565C0] to-[#0A2E5C] shadow-xl shadow-blue-900/20 flex items-center justify-center z-10"
            animate={{ scale: [1, 1.08, 1] }}
            transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
          >
            {/* Elegant shield vector icon representing immunity */}
            <svg className="w-9 h-9 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
            </svg>
          </motion.div>

          {/* Rotating satellite Antibodies (Y-shaped Immunoglobulins) */}
          <motion.div
            className="absolute w-56 h-56 pointer-events-none"
            animate={{ rotate: 360 }}
            transition={{ repeat: Infinity, duration: 10, ease: "linear" }}
          >
            {/* Antibody 1 (Sky Blue) */}
            <motion.div
              className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 text-sky-500"
              animate={{ scale: [0.95, 1.1, 0.95], rotate: [0, -10, 10, 0] }}
              transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
            >
              <svg width="40" height="40" viewBox="0 0 48 48" fill="none">
                <path d="M 24 24 L 24 40 M 24 24 L 12 12 M 24 24 L 36 12" stroke="currentColor" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
                <circle cx="12" cy="12" r="3.5" fill="currentColor" />
                <circle cx="36" cy="12" r="3.5" fill="currentColor" />
              </svg>
            </motion.div>

            {/* Antibody 2 (Teal/Emerald) */}
            <motion.div
              className="absolute bottom-6 left-6 text-emerald-500"
              animate={{ scale: [1, 1.12, 1], rotate: [0, 12, -12, 0] }}
              transition={{ repeat: Infinity, duration: 2.5, ease: "easeInOut", delay: 0.4 }}
            >
              <svg width="34" height="34" viewBox="0 0 48 48" fill="none" className="rotate-[120deg]">
                <path d="M 24 24 L 24 40 M 24 24 L 12 12 M 24 24 L 36 12" stroke="currentColor" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
                <circle cx="12" cy="12" r="3.5" fill="currentColor" />
                <circle cx="36" cy="12" r="3.5" fill="currentColor" />
              </svg>
            </motion.div>

            {/* Antibody 3 (Blue/Indigo) */}
            <motion.div
              className="absolute bottom-6 right-6 text-indigo-500"
              animate={{ scale: [0.95, 1.08, 0.95], rotate: [0, -8, 8, 0] }}
              transition={{ repeat: Infinity, duration: 3.5, ease: "easeInOut", delay: 0.8 }}
            >
              <svg width="34" height="34" viewBox="0 0 48 48" fill="none" className="rotate-[240deg]">
                <path d="M 24 24 L 24 40 M 24 24 L 12 12 M 24 24 L 36 12" stroke="currentColor" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
                <circle cx="12" cy="12" r="3.5" fill="currentColor" />
                <circle cx="36" cy="12" r="3.5" fill="currentColor" />
              </svg>
            </motion.div>
          </motion.div>

          {/* Micro-cells representing antigen targeting */}
          <motion.div
            className="absolute top-1/4 right-8 w-3.5 h-3.5 rounded-full bg-sky-200"
            animate={{ y: [0, -8, 0], opacity: [0.4, 0.8, 0.4] }}
            transition={{ repeat: Infinity, duration: 2.2, ease: "easeInOut" }}
          />
          <motion.div
            className="absolute bottom-1/4 left-10 w-2.5 h-2.5 rounded-full bg-emerald-200"
            animate={{ y: [0, 6, 0], opacity: [0.3, 0.7, 0.3] }}
            transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut", delay: 0.5 }}
          />
        </div>

        {/* Title */}
        <h1 className="font-display text-2xl font-semibold text-slate-800 tracking-tight mb-2">
          Dr. Debaditya Roy
        </h1>
        <p className="text-xs font-semibold text-sky-700 uppercase tracking-widest mb-6">
          Clinical Immunology & Rheumatology
        </p>

        {/* Loading Progress Line */}
        <div className="w-48 h-1 bg-slate-100 rounded-full overflow-hidden mb-4 relative">
          <motion.div
            className="absolute h-full left-0 bg-gradient-to-r from-[#1565C0] to-emerald-500 rounded-full"
            initial={{ width: "0%" }}
            animate={{ width: "100%" }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
        </div>

        {/* Cycling Status Text */}
        <div className="h-6 overflow-hidden">
          <motion.p
            key={tipIndex}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="text-xs text-slate-500 font-mono"
          >
            {IMMUNOLOGY_TIPS[tipIndex]}
          </motion.p>
        </div>

      </div>
    </div>
  );
}
