import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Calendar, Clock, Trash2, ShieldAlert, AlertCircle, FileText, Search, User } from 'lucide-react';
import { Appointment } from '../types';
import { collection, getDocs, doc, deleteDoc } from 'firebase/firestore';
import { db, isFirebaseConfigured } from '../lib/firebase';

interface AppointmentsListModalProps {
  isOpen: boolean;
  onClose: () => void;
  onUpdate: () => void;
}

export default function AppointmentsListModal({ isOpen, onClose, onUpdate }: AppointmentsListModalProps) {
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [confirmCancelId, setConfirmCancelId] = useState<string | null>(null);

  const loadAppointments = async () => {
    const localData = JSON.parse(localStorage.getItem('appointments') || '[]');
    setAppointments(localData);

    if (isFirebaseConfigured) {
      try {
        const querySnapshot = await getDocs(collection(db, 'appointments'));
        const firestoreData: Appointment[] = [];
        querySnapshot.forEach((doc) => {
          firestoreData.push(doc.data() as Appointment);
        });

        const mergedMap = new Map<string, Appointment>();
        localData.forEach((item: Appointment) => mergedMap.set(item.id, item));
        firestoreData.forEach((item: Appointment) => mergedMap.set(item.id, item));

        const mergedList = Array.from(mergedMap.values());
        mergedList.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

        localStorage.setItem('appointments', JSON.stringify(mergedList));
        setAppointments(mergedList);
        onUpdate();
      } catch (error) {
        console.error('Error fetching appointments from Firestore:', error);
      }
    }
  };

  useEffect(() => {
    if (isOpen) {
      loadAppointments();
    }
  }, [isOpen]);

  const handleCancelAppointment = async (id: string) => {
    const existing = JSON.parse(localStorage.getItem('appointments') || '[]');
    const updated = existing.filter((item: Appointment) => item.id !== id);
    localStorage.setItem('appointments', JSON.stringify(updated));
    setConfirmCancelId(null);
    setAppointments(updated);
    onUpdate();

    if (isFirebaseConfigured) {
      try {
        await deleteDoc(doc(db, 'appointments', id));
        console.log('Deleted appointment from Firestore:', id);
      } catch (error) {
        console.error('Error deleting appointment from Firestore:', error);
      }
    }
  };

  const filteredAppointments = appointments.filter((item) =>
    item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.type.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="relative bg-white rounded-3xl shadow-2xl max-w-xl w-full overflow-hidden border border-gray-100 flex flex-col max-h-[85vh]"
            id="appointments-list-modal"
          >
            {/* Header */}
            <div className="bg-[#0a2e5c] p-6 text-white flex items-center justify-between flex-shrink-0">
              <div>
                <h3 className="font-display font-extrabold text-xl">My Scheduled Consultations</h3>
                <p className="text-xs text-blue-200 mt-0.5">Manage and review your requested appointments</p>
              </div>
              <button
                onClick={onClose}
                className="p-1.5 hover:bg-white/10 rounded-full text-white transition-colors"
                id="close-appointments-modal-btn"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Filter Search bar */}
            {appointments.length > 0 && (
              <div className="p-4 bg-slate-50 border-b border-gray-100 flex-shrink-0">
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                    <Search className="w-4 h-4" />
                  </div>
                  <input
                    type="text"
                    placeholder="Search by ID, name or category..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:border-blue-500 text-xs bg-white"
                    id="search-appointments-input"
                  />
                </div>
              </div>
            )}

            {/* List Body */}
            <div className="p-6 overflow-y-auto flex-1 space-y-4">
              {appointments.length === 0 ? (
                <div className="text-center py-12 space-y-4">
                  <div className="inline-flex p-4 bg-blue-50 rounded-full text-blue-500">
                    <Calendar className="w-10 h-10" />
                  </div>
                  <div>
                    <h4 className="font-display font-bold text-[#0a2e5c]">No Consultations Requested Yet</h4>
                    <p className="text-xs text-gray-500 max-w-xs mx-auto mt-1">
                      Schedule a priority appointment with Dr. Roy to view details here.
                    </p>
                  </div>
                </div>
              ) : filteredAppointments.length === 0 ? (
                <div className="text-center py-8 text-gray-500 text-xs">
                  No matching consultations found for "{searchQuery}".
                </div>
              ) : (
                filteredAppointments.map((app) => (
                  <div
                    key={app.id}
                    className="border border-gray-100 rounded-2xl p-5 hover:border-blue-100 bg-slate-50/50 space-y-4 transition-all relative"
                  >
                    {/* ID and Status Badge */}
                    <div className="flex justify-between items-center">
                      <span className="font-mono text-[10px] font-bold text-gray-400 bg-gray-100 px-2 py-0.5 rounded-full">
                        ID: {app.id.toUpperCase()}
                      </span>
                      <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-amber-100 text-amber-800">
                        Pending Review
                      </span>
                    </div>

                    {/* Basic details */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-slate-600">
                      <div className="flex gap-2.5">
                        <User className="w-3.5 h-3.5 text-gray-400 mt-0.5" />
                        <div>
                          <p className="font-bold text-slate-800">{app.name}</p>
                          <p className="text-[10px] text-gray-400">{app.email} • {app.phone}</p>
                        </div>
                      </div>

                      <div className="flex gap-2.5">
                        <FileText className="w-3.5 h-3.5 text-gray-400 mt-0.5" />
                        <div>
                          <p className="font-bold text-slate-800">{app.type}</p>
                        </div>
                      </div>

                      <div className="flex gap-2.5">
                        <Calendar className="w-3.5 h-3.5 text-gray-400 mt-0.5" />
                        <div>
                          <p className="font-bold text-slate-800">{app.date}</p>
                          <p className="text-[10px] text-gray-400">at {app.time}</p>
                        </div>
                      </div>
                    </div>

                    {/* Cancellation section */}
                    <div className="pt-3 border-t border-gray-100 flex justify-end">
                      {confirmCancelId === app.id ? (
                        <div className="flex items-center gap-3 bg-rose-50 p-2.5 rounded-xl border border-rose-100 w-full justify-between animate-fadeIn">
                          <span className="text-[11px] text-rose-800 font-semibold flex items-center gap-1.5">
                            <AlertCircle className="w-3.5 h-3.5 text-rose-500" />
                            Are you sure you want to cancel?
                          </span>
                          <div className="flex gap-1.5">
                            <button
                              onClick={() => setConfirmCancelId(null)}
                              className="px-2.5 py-1 text-[10px] font-bold bg-white border border-gray-200 text-gray-600 rounded-lg hover:bg-gray-50"
                              id="cancel-abort-btn"
                            >
                              No
                            </button>
                            <button
                              onClick={() => handleCancelAppointment(app.id)}
                              className="px-2.5 py-1 text-[10px] font-bold bg-rose-600 text-white rounded-lg hover:bg-rose-700"
                              id="cancel-confirm-btn"
                            >
                              Yes, Cancel
                            </button>
                          </div>
                        </div>
                      ) : (
                        <button
                          onClick={() => setConfirmCancelId(app.id)}
                          className="text-gray-400 hover:text-rose-600 p-1.5 rounded-lg hover:bg-rose-50 transition-colors"
                          title="Cancel Appointment Request"
                          id="trigger-cancel-confirm-btn"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Footer */}
            <div className="p-4 bg-slate-50 border-t border-gray-100 flex justify-end flex-shrink-0">
              <button
                onClick={onClose}
                className="px-5 py-2 bg-[#0a2e5c] text-white rounded-xl hover:bg-slate-800 text-xs font-semibold font-sans transition-all cursor-pointer"
                id="close-appointments-list-btn"
              >
                Close
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
