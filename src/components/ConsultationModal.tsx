import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Calendar, Clock, User, Phone, Mail, FileText, CheckCircle2, ChevronRight, ChevronLeft, AlertCircle } from 'lucide-react';
import { Appointment } from '../types';
import { doc, setDoc } from 'firebase/firestore';
import { db, isFirebaseConfigured } from '../lib/firebase';

interface ConsultationModalProps {
  isOpen: boolean;
  onClose: () => void;
  onBookingSuccess: () => void;
}

export default function ConsultationModal({ isOpen, onClose, onBookingSuccess }: ConsultationModalProps) {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    date: '',
    time: '',
    type: 'General Rheumatology',
    message: '',
  });
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [bookedAppointment, setBookedAppointment] = useState<Appointment | null>(null);

  const consultationTypes = [
    'General Rheumatology',
    'Rheumatoid Arthritis',
    'Lupus (SLE) / Sjogren\'s',
    'Clinical Immunology / Vasculitis',
    'Gout / Osteoarthritis / Joint Pain',
    'Follow-up / Therapy Review'
  ];

  const timeslots = [
    '09:00 AM', '10:00 AM', '11:00 AM', '12:00 PM',
    '02:00 PM', '03:00 PM', '04:00 PM', '05:00 PM'
  ];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (error) setError('');
  };

  const validateStep = () => {
    if (step === 1) {
      if (!formData.name.trim() || !formData.email.trim() || !formData.phone.trim()) {
        setError('Please fill in your name, email, and phone number.');
        return false;
      }
      if (!/\S+@\S+\.\S+/.test(formData.email)) {
        setError('Please enter a valid email address.');
        return false;
      }
    } else if (step === 2) {
      if (!formData.date || !formData.time || !formData.type) {
        setError('Please select an appointment date, preferred time, and consultation type.');
        return false;
      }
      
      // Ensure date is in the future
      const selectedDate = new Date(formData.date);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      if (selectedDate < today) {
        setError('Please select a current or future date.');
        return false;
      }
    }
    return true;
  };

  const nextStep = () => {
    if (validateStep()) {
      setStep((prev) => prev + 1);
      setError('');
    }
  };

  const prevStep = () => {
    setStep((prev) => prev - 1);
    setError('');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateStep()) return;

    setIsSubmitting(true);

    // Simulate submission delay
    setTimeout(async () => {
      const appointments = JSON.parse(localStorage.getItem('appointments') || '[]');
      const newAppointment: Appointment = {
        id: Math.random().toString(36).substring(2),
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        date: formData.date,
        time: formData.time,
        type: formData.type,
        message: formData.message,
        status: 'Pending',
        createdAt: new Date().toLocaleString(),
      };

      localStorage.setItem('appointments', JSON.stringify([...appointments, newAppointment]));
      
      // Save to Firestore if configured
      if (isFirebaseConfigured) {
        try {
          await setDoc(doc(db, 'appointments', newAppointment.id), newAppointment);
        } catch (error) {
          console.error('Error saving appointment to Firestore:', error);
        }
      }
      
      setIsSubmitting(false);
      setBookedAppointment(newAppointment);
      setStep(4);
      onBookingSuccess();
    }, 1500);
  };

  const resetModal = () => {
    setStep(1);
    setFormData({
      name: '',
      email: '',
      phone: '',
      date: '',
      time: '',
      type: 'General Rheumatology',
      message: '',
    });
    setError('');
    setBookedAppointment(null);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => {
              resetModal();
              onClose();
            }}
            className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="relative bg-white rounded-3xl shadow-2xl max-w-lg w-full overflow-hidden border border-gray-100 flex flex-col"
            id="consultation-modal-dialog"
          >
            {/* Header */}
            <div className="bg-[#0a2e5c] p-6 text-white flex items-center justify-between">
              <div>
                <h3 className="font-display font-extrabold text-xl">Schedule a Consultation</h3>
                <p className="text-xs text-blue-200 mt-0.5">Premium Rheumatology Diagnostics with Dr. Roy</p>
              </div>
              <button
                onClick={() => {
                  resetModal();
                  onClose();
                }}
                className="p-1.5 hover:bg-white/10 rounded-full text-white transition-colors"
                id="close-consultation-modal-btn"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Stepper Progress Bar (Hide on success screen) */}
            {step < 4 && (
              <div className="bg-slate-50 border-b border-gray-100 px-8 py-3 flex justify-between items-center text-xs font-semibold text-gray-500">
                <div className="flex items-center gap-2">
                  <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] ${step === 1 ? 'bg-blue-600 text-white' : step > 1 ? 'bg-emerald-500 text-white' : 'bg-gray-200'}`}>1</span>
                  <span className={step === 1 ? 'text-blue-600 font-bold' : step > 1 ? 'text-emerald-500 font-bold' : ''}>Details</span>
                </div>
                <div className="h-[2px] bg-gray-200 flex-1 mx-3"></div>
                <div className="flex items-center gap-2">
                  <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] ${step === 2 ? 'bg-blue-600 text-white' : step > 2 ? 'bg-emerald-500 text-white' : 'bg-gray-200'}`}>2</span>
                  <span className={step === 2 ? 'text-blue-600 font-bold' : step > 2 ? 'text-emerald-500 font-bold' : ''}>Schedule</span>
                </div>
                <div className="h-[2px] bg-gray-200 flex-1 mx-3"></div>
                <div className="flex items-center gap-2">
                  <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] ${step === 3 ? 'bg-blue-600 text-white' : 'bg-gray-200'}`}>3</span>
                  <span className={step === 3 ? 'text-blue-600 font-bold' : ''}>Confirm</span>
                </div>
              </div>
            )}

            {/* Modal Body */}
            <div className="p-8 max-h-[65vh] overflow-y-auto">
              {error && (
                <div className="bg-rose-50 border border-rose-100 text-rose-800 p-3.5 rounded-xl text-xs font-semibold flex items-center gap-2 mb-6">
                  <AlertCircle className="w-4 h-4 text-rose-500 flex-shrink-0" />
                  <span>{error}</span>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-6">
                
                {/* STEP 1: Contact Details */}
                {step === 1 && (
                  <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="space-y-4"
                  >
                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-gray-500 font-mono">YOUR FULL NAME</label>
                      <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-gray-400">
                          <User className="w-4 h-4" />
                        </div>
                        <input
                          type="text"
                          name="name"
                          value={formData.name}
                          onChange={handleInputChange}
                          placeholder="Jane Doe"
                          className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:border-blue-500 text-sm font-sans"
                          id="book-name-input"
                          required
                        />
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-gray-500 font-mono">EMAIL ADDRESS</label>
                      <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-gray-400">
                          <Mail className="w-4 h-4" />
                        </div>
                        <input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleInputChange}
                          placeholder="jane@example.com"
                          className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:border-blue-500 text-sm font-sans"
                          id="book-email-input"
                          required
                        />
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-gray-500 font-mono">CONTACT NUMBER</label>
                      <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-gray-400">
                          <Phone className="w-4 h-4" />
                        </div>
                        <input
                          type="tel"
                          name="phone"
                          value={formData.phone}
                          onChange={handleInputChange}
                          placeholder="+91 98765 43210"
                          className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:border-blue-500 text-sm font-sans"
                          id="book-phone-input"
                          required
                        />
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* STEP 2: Appointment Specifics */}
                {step === 2 && (
                  <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="space-y-4"
                  >
                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-gray-500 font-mono">CONSULTATION TYPE</label>
                      <select
                        name="type"
                        value={formData.type}
                        onChange={handleInputChange}
                        className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:border-blue-500 text-sm font-sans bg-white"
                        id="book-type-select"
                      >
                        {consultationTypes.map((t) => (
                          <option key={t} value={t}>{t}</option>
                        ))}
                      </select>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label className="text-xs font-semibold text-gray-500 font-mono">PREFERRED DATE</label>
                        <div className="relative">
                          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                            <Calendar className="w-4 h-4" />
                          </div>
                          <input
                            type="date"
                            name="date"
                            value={formData.date}
                            onChange={handleInputChange}
                            className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:border-blue-500 text-sm font-sans"
                            id="book-date-input"
                            required
                          />
                        </div>
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-xs font-semibold text-gray-500 font-mono">PREFERRED TIME</label>
                        <select
                          name="time"
                          value={formData.time}
                          onChange={handleInputChange}
                          className="w-full px-3 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:border-blue-500 text-sm font-sans bg-white"
                          id="book-time-select"
                          required
                        >
                          <option value="">Select slot</option>
                          {timeslots.map((slot) => (
                            <option key={slot} value={slot}>{slot}</option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-gray-500 font-mono">REASON OR SYMPTOMS (OPTIONAL)</label>
                      <div className="relative">
                        <textarea
                          name="message"
                          rows={3}
                          value={formData.message}
                          onChange={handleInputChange}
                          placeholder="Describe symptoms, e.g. severe wrist joint swelling..."
                          className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:border-blue-500 text-sm font-sans"
                          id="book-message-textarea"
                        />
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* STEP 3: Confirmation Summary */}
                {step === 3 && (
                  <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="space-y-4"
                  >
                    <div className="bg-slate-50 border border-slate-100 p-5 rounded-2xl space-y-4">
                      <h4 className="text-xs font-bold font-mono text-slate-400 uppercase">Review Your Schedule Request</h4>
                      
                      <div className="grid grid-cols-1 gap-3.5 text-sm">
                        <div className="flex gap-3">
                          <User className="w-4 h-4 text-gray-400 mt-0.5 flex-shrink-0" />
                          <div>
                            <p className="text-[10px] text-gray-400 font-mono font-bold uppercase">PATIENT</p>
                            <p className="font-semibold text-slate-800">{formData.name}</p>
                            <p className="text-xs text-slate-500">{formData.email} • {formData.phone}</p>
                          </div>
                        </div>

                        <div className="flex gap-3 pt-3 border-t border-slate-100">
                          <FileText className="w-4 h-4 text-gray-400 mt-0.5 flex-shrink-0" />
                          <div>
                            <p className="text-[10px] text-gray-400 font-mono font-bold uppercase">CLINICAL CATEGORY</p>
                            <p className="font-semibold text-slate-800">{formData.type}</p>
                          </div>
                        </div>

                        <div className="flex gap-3 pt-3 border-t border-slate-100">
                          <Calendar className="w-4 h-4 text-gray-400 mt-0.5 flex-shrink-0" />
                          <div>
                            <p className="text-[10px] text-gray-400 font-mono font-bold uppercase">DATE & SLOT</p>
                            <p className="font-semibold text-slate-800">{formData.date}</p>
                            <p className="text-xs text-slate-500">at {formData.time}</p>
                          </div>
                        </div>

                        {formData.message.trim() && (
                          <div className="flex gap-3 pt-3 border-t border-slate-100">
                            <Clock className="w-4 h-4 text-gray-400 mt-0.5 flex-shrink-0" />
                            <div>
                              <p className="text-[10px] text-gray-400 font-mono font-bold uppercase">NOTES</p>
                              <p className="text-xs text-gray-600 leading-relaxed italic">"{formData.message}"</p>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* STEP 4: Success Screen */}
                {step === 4 && bookedAppointment && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center py-6 space-y-5"
                  >
                    <div className="inline-flex p-3 bg-emerald-50 rounded-full text-emerald-500">
                      <CheckCircle2 className="w-12 h-12" />
                    </div>
                    <div>
                      <h4 className="font-display font-extrabold text-[#0a2e5c] text-xl">Consultation Requested!</h4>
                      <p className="text-xs text-gray-500 mt-1 max-w-sm mx-auto">
                        Your request is registered successfully. Dr. Roy's office will review your details and confirm via email/SMS.
                      </p>
                    </div>

                    <div className="bg-slate-50 border border-slate-100 rounded-xl p-4 text-left space-y-1 max-w-sm mx-auto text-xs">
                      <div className="flex justify-between font-mono text-[10px] text-gray-400">
                        <span>APPT ID:</span>
                        <span className="font-bold text-slate-700">{bookedAppointment.id.toUpperCase()}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-500">Scheduled Date:</span>
                        <span className="font-semibold text-slate-800">{bookedAppointment.date}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-500">Time Slot:</span>
                        <span className="font-semibold text-slate-800">{bookedAppointment.time}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-500">Status:</span>
                        <span className="font-bold text-amber-600 uppercase tracking-wide">Pending Review</span>
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* Form Buttons */}
                <div className="flex gap-3 justify-end pt-4 border-t border-slate-100">
                  {step > 1 && step < 4 && (
                    <button
                      type="button"
                      onClick={prevStep}
                      className="px-5 py-2.5 border border-gray-200 text-gray-600 rounded-xl hover:bg-gray-50 text-xs font-semibold font-sans flex items-center gap-1.5 transition-all"
                      id="prev-step-btn"
                    >
                      <ChevronLeft className="w-4 h-4" />
                      Back
                    </button>
                  )}

                  {step < 3 ? (
                    <button
                      type="button"
                      onClick={nextStep}
                      className="px-6 py-2.5 bg-[#2563eb] text-white rounded-xl hover:bg-blue-600 text-xs font-semibold font-sans flex items-center gap-1.5 transition-all cursor-pointer shadow-md"
                      id="next-step-btn"
                    >
                      Continue
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  ) : step === 3 ? (
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="px-6 py-2.5 bg-[#22c55e] hover:bg-green-600 text-white rounded-xl text-xs font-semibold font-sans flex items-center gap-1.5 transition-all cursor-pointer shadow-md disabled:opacity-50"
                      id="submit-appointment-btn"
                    >
                      {isSubmitting ? (
                        <span className="flex items-center gap-1.5">
                          <svg className="animate-spin h-3.5 w-3.5 text-white" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                          </svg>
                          Requesting...
                        </span>
                      ) : (
                        <>
                          <CheckCircle2 className="w-4 h-4" />
                          Confirm Request
                        </>
                      )}
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => {
                        resetModal();
                        onClose();
                      }}
                      className="px-6 py-2.5 bg-[#0a2e5c] text-white rounded-xl hover:bg-slate-800 text-xs font-semibold font-sans transition-all cursor-pointer"
                      id="finish-booking-btn"
                    >
                      Done
                    </button>
                  )}
                </div>

              </form>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
