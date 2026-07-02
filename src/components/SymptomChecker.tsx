import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Activity, Info, CheckCircle, RefreshCw, AlertTriangle } from 'lucide-react';
import { JointPainAssessment } from '../types';

export default function SymptomChecker() {
  const [tenderCount, setTenderCount] = useState<number>(0);
  const [swollenCount, setSwollenCount] = useState<number>(0);
  const [patientAssess, setPatientAssess] = useState<number>(3);
  const [evalAssess, setEvalAssess] = useState<number>(3); // Doctor assessment default or fallback
  const [assessment, setAssessment] = useState<JointPainAssessment | null>(null);

  const calculateCDAI = () => {
    const score = tenderCount + swollenCount + patientAssess + evalAssess;
    let severity: 'Remission' | 'Low' | 'Moderate' | 'High' = 'Remission';

    if (score <= 2.8) {
      severity = 'Remission';
    } else if (score <= 10.0) {
      severity = 'Low';
    } else if (score <= 22.0) {
      severity = 'Moderate';
    } else {
      severity = 'High';
    }

    const newAssessment: JointPainAssessment = {
      id: Math.random().toString(36).substring(2),
      tenderJointsCount: tenderCount,
      swollenJointsCount: swollenCount,
      patientGlobalAssessment: patientAssess,
      evaluatorGlobalAssessment: evalAssess,
      cdaiScore: score,
      severity,
      date: new Date().toLocaleDateString(),
    };

    setAssessment(newAssessment);
  };

  const resetCalculator = () => {
    setTenderCount(0);
    setSwollenCount(0);
    setPatientAssess(3);
    setEvalAssess(3);
    setAssessment(null);
  };

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-xl overflow-hidden" id="symptom-checker-card">
      <div className="bg-[#0a2e5c] p-6 text-white flex items-center gap-3">
        <div className="p-2 bg-white/10 rounded-lg">
          <Activity className="w-6 h-6 text-[#38bdf8]" />
        </div>
        <div>
          <h3 className="font-display font-bold text-lg md:text-xl">Clinical Joint Pain & Rheumatoid Assessment</h3>
          <p className="text-xs text-blue-200">Patient Self-Assessment tool using CDAI clinical standards</p>
        </div>
      </div>

      <div className="p-6 space-y-6">
        <AnimatePresence mode="wait">
          {!assessment ? (
            <motion.div
              key="calculator-inputs"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="space-y-5"
            >
              <div className="bg-blue-50 border border-blue-100 p-4 rounded-xl flex items-start gap-3">
                <Info className="w-5 h-5 text-[#2563eb] flex-shrink-0 mt-0.5" />
                <p className="text-xs text-[#1e40af] leading-relaxed">
                  The Clinical Disease Activity Index (CDAI) is a validated medical system used by Rheumatologists to track joint disease state. Enter your joint conditions below.
                </p>
              </div>

              {/* Slider 1: Tender Joints */}
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <label className="text-sm font-semibold text-gray-700">Tender Joints Count (0 - 28)</label>
                  <span className="font-mono text-sm font-bold bg-blue-50 text-blue-700 px-2.5 py-0.5 rounded-full">
                    {tenderCount}
                  </span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="28"
                  value={tenderCount}
                  onChange={(e) => setTenderCount(parseInt(e.target.value))}
                  className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-[#2563eb]"
                  id="tender-joints-range"
                />
                <p className="text-[11px] text-gray-500">Number of joints that feel tender or painful when touched.</p>
              </div>

              {/* Slider 2: Swollen Joints */}
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <label className="text-sm font-semibold text-gray-700">Swollen Joints Count (0 - 28)</label>
                  <span className="font-mono text-sm font-bold bg-blue-50 text-blue-700 px-2.5 py-0.5 rounded-full">
                    {swollenCount}
                  </span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="28"
                  value={swollenCount}
                  onChange={(e) => setSwollenCount(parseInt(e.target.value))}
                  className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-[#2563eb]"
                  id="swollen-joints-range"
                />
                <p className="text-[11px] text-gray-500">Number of swollen joints (e.g. knuckles, wrists, knees).</p>
              </div>

              {/* Slider 3: Patient Global */}
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <label className="text-sm font-semibold text-gray-700">Patient Global Assessment (0 - 10)</label>
                  <span className="font-mono text-sm font-bold bg-blue-50 text-blue-700 px-2.5 py-0.5 rounded-full">
                    {patientAssess}
                  </span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="10"
                  step="0.5"
                  value={patientAssess}
                  onChange={(e) => setPatientAssess(parseFloat(e.target.value))}
                  className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-[#2563eb]"
                  id="patient-global-range"
                />
                <p className="text-[11px] text-gray-500">Rate how your overall joint condition has felt today (0 = perfect, 10 = extremely severe).</p>
              </div>

              <button
                onClick={calculateCDAI}
                className="w-full py-3 bg-[#2563eb] text-white rounded-xl hover:bg-blue-600 font-sans font-semibold text-sm shadow-md transition-all mt-4"
                id="calculate-cdai-btn"
              >
                Calculate Disease Activity
              </button>
            </motion.div>
          ) : (
            <motion.div
              key="calculator-results"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="space-y-6"
            >
              {/* Score Display Card */}
              <div className="p-6 rounded-2xl bg-slate-50 border border-gray-100 flex flex-col items-center text-center">
                <p className="text-xs font-semibold uppercase tracking-wider text-gray-500">Your CDAI Score</p>
                <p className="text-5xl font-display font-extrabold text-[#0a2e5c] mt-2 mb-1">
                  {assessment.cdaiScore.toFixed(1)}
                </p>

                {/* Severity Badge */}
                <span className={`px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider mt-2 ${
                  assessment.severity === 'Remission' ? 'bg-emerald-100 text-emerald-800' :
                  assessment.severity === 'Low' ? 'bg-amber-100 text-amber-800' :
                  assessment.severity === 'Moderate' ? 'bg-orange-100 text-orange-800' :
                  'bg-rose-100 text-rose-800'
                }`}>
                  {assessment.severity} Disease Activity
                </span>

                <div className="w-full h-2 bg-gray-200 rounded-full mt-6 overflow-hidden flex">
                  <div className="h-full bg-emerald-500" style={{ width: '10%' }}></div>
                  <div className="h-full bg-amber-400" style={{ width: '25%' }}></div>
                  <div className="h-full bg-orange-500" style={{ width: '40%' }}></div>
                  <div className="h-full bg-rose-500" style={{ width: '25%' }}></div>
                </div>
                <div className="flex justify-between w-full text-[10px] text-gray-400 font-medium px-1 mt-1.5">
                  <span>Remission (≤2.8)</span>
                  <span>Low (≤10)</span>
                  <span>Moderate (≤22)</span>
                  <span>High (&gt;22)</span>
                </div>
              </div>

              {/* Actionable Medical Advice */}
              <div className="bg-amber-50 border border-amber-200 p-4 rounded-xl flex gap-3">
                <AlertTriangle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <h4 className="text-xs font-bold text-amber-800">Rheumatologist Guidance:</h4>
                  <p className="text-xs text-amber-700 leading-relaxed">
                    {assessment.severity === 'Remission' && "Your joints show excellent status. Continue your prescribed treatment program. We suggest a general follow-up in 6 months."}
                    {assessment.severity === 'Low' && "A light level of inflammation. This is generally manageable, but we recommend scheduling a virtual consultation to optimize medication."}
                    {assessment.severity === 'Moderate' && "Significant disease activity detected. Early intervention is essential to prevent permanent joint structural damage. We strongly recommend booking an appointment."}
                    {assessment.severity === 'High' && "Severe disease activity detected. Urgent specialist review is critical to bring down systemic inflammation. Please request a priority consultation below."}
                  </p>
                </div>
              </div>

              <div className="flex gap-3">
                <button
                  onClick={resetCalculator}
                  className="flex-1 py-3 border border-gray-200 rounded-xl hover:bg-gray-50 font-sans font-semibold text-sm flex items-center justify-center gap-2 text-gray-600 transition-all"
                  id="recalculate-btn"
                >
                  <RefreshCw className="w-4 h-4" />
                  Recalculate
                </button>
                <a
                  href="#contact"
                  className="flex-1 py-3 bg-[#2563eb] text-white rounded-xl hover:bg-blue-600 font-sans font-semibold text-sm flex items-center justify-center gap-2 shadow-md transition-all text-center"
                  id="book-assessment-btn"
                >
                  <CheckCircle className="w-4 h-4" />
                  Request Priority
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
