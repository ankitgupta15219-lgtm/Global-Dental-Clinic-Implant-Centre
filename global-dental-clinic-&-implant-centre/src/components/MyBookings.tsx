import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { LucideIcon } from './LucideIcon';
import { Appointment } from '../types';
import { SERVICES, TEAM_DOCTORS, CLINIC_INFO } from '../data';

interface MyBookingsProps {
  isOpen: boolean;
  onClose: () => void;
  appointments: Appointment[];
  onCancelAppointment: (id: string) => void;
}

export const MyBookings: React.FC<MyBookingsProps> = ({
  isOpen,
  onClose,
  appointments,
  onCancelAppointment
}) => {
  const getServiceName = (id: string) => {
    return SERVICES.find(s => s.id === id)?.title || "General Consultation";
  };

  const getDoctorName = (id: string) => {
    return TEAM_DOCTORS.find(d => d.id === id)?.name || "Duty Dentist";
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-slate-950/40 backdrop-blur-xs transition-opacity"
          />

          <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 220 }}
              className="w-screen max-w-md bg-white shadow-2xl flex flex-col h-full border-l border-slate-100"
            >
              {/* Header */}
              <div className="p-6 border-b border-slate-100 flex items-center justify-between bg-slate-50">
                <div className="flex items-center space-x-2.5">
                  <div className="w-9 h-9 rounded-xl bg-brand-100 text-brand-600 flex items-center justify-center">
                    <LucideIcon name="Calendar" size={18} />
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-slate-900 text-base leading-tight">My Scheduled Visits</h3>
                    <p className="text-[11px] text-slate-500 font-medium">Manage your clinic slots locally</p>
                  </div>
                </div>
                <button
                  onClick={onClose}
                  className="p-2 rounded-lg hover:bg-slate-200 text-slate-400 hover:text-slate-600 transition"
                >
                  <LucideIcon name="X" size={18} />
                </button>
              </div>

              {/* Appointment list content */}
              <div className="flex-1 overflow-y-auto p-6 space-y-6">
                {appointments.length === 0 ? (
                  /* Empty state */
                  <div className="h-full flex flex-col items-center justify-center text-center space-y-4 px-4 py-12">
                    <div className="w-16 h-16 rounded-full bg-slate-50 border border-slate-100 flex items-center justify-center text-slate-400">
                      <LucideIcon name="Calendar" size={28} />
                    </div>
                    <div className="space-y-1">
                      <h4 className="font-display font-bold text-slate-900 text-sm">No Active Appointments</h4>
                      <p className="text-xs text-slate-400 max-w-xs leading-normal">
                        You haven't scheduled any dental checkups or treatment slots on this browser yet.
                      </p>
                    </div>
                    <button
                      onClick={() => {
                        onClose();
                        const element = document.querySelector('#contact');
                        if (element) {
                          const headerOffset = 80;
                          const elementPosition = element.getBoundingClientRect().top;
                          const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
                          window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
                        }
                      }}
                      className="bg-brand-600 hover:bg-brand-700 text-white font-semibold py-2.5 px-5 rounded-xl text-xs transition shadow-md shadow-brand-100"
                    >
                      Book Your Slot Now
                    </button>
                  </div>
                ) : (
                  /* Active bookings list */
                  <div className="space-y-4">
                    <p className="text-[11px] text-slate-400 font-bold uppercase tracking-wider">
                      Current Bookings ({appointments.length})
                    </p>
                    
                    {appointments.map((appt) => (
                      <div
                        key={appt.id}
                        className="bg-white p-5 rounded-2xl border-2 border-brand-50 hover:border-brand-100 shadow-xs relative overflow-hidden space-y-4 transition"
                      >
                        {/* Status bar */}
                        <div className="flex items-center justify-between">
                          <span className="text-[10px] bg-brand-50 text-brand-700 font-bold px-2 py-0.5 rounded-md border border-brand-100">
                            {appt.status} Approval
                          </span>
                          <span className="text-[10px] text-slate-400 font-medium">
                            Booked on {new Date(appt.createdAt).toLocaleDateString()}
                          </span>
                        </div>

                        {/* Details */}
                        <div className="space-y-2.5">
                          <div>
                            <span className="text-[10px] text-slate-400 font-semibold block uppercase">Patient</span>
                            <span className="text-xs sm:text-sm font-bold text-slate-800">{appt.patientName}</span>
                          </div>
                          
                          <div className="grid grid-cols-2 gap-2">
                            <div>
                              <span className="text-[10px] text-slate-400 font-semibold block uppercase">Procedure</span>
                              <span className="text-xs font-semibold text-slate-700 line-clamp-1">{getServiceName(appt.serviceId)}</span>
                            </div>
                            <div>
                              <span className="text-[10px] text-slate-400 font-semibold block uppercase">Specialist</span>
                              <span className="text-xs font-semibold text-slate-700 line-clamp-1">{getDoctorName(appt.doctorId)}</span>
                            </div>
                          </div>

                          <div className="bg-slate-50 p-3 rounded-xl border border-slate-100 flex items-center justify-between gap-2">
                            <div className="flex items-center gap-1.5 text-slate-700">
                              <LucideIcon name="Calendar" className="text-brand-500" size={12} />
                              <span className="text-xs font-bold">{appt.date}</span>
                            </div>
                            <div className="flex items-center gap-1.5 text-slate-700">
                              <LucideIcon name="Clock" className="text-brand-500" size={12} />
                              <span className="text-xs font-bold">{appt.timeSlot}</span>
                            </div>
                          </div>
                        </div>

                        {/* Cancel actions */}
                        <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-3">
                          <a
                            href={`https://wa.me/917388078261?text=Hi,%20I'd%20like%20to%20confirm/reschedule%20my%20appointment%20booked%20for%20${appt.date}%20at%20${appt.timeSlot}%20under%20the%20name%20${encodeURIComponent(appt.patientName)}.`}
                            target="_blank"
                            rel="noreferrer"
                            className="text-[11px] font-bold text-accent-600 hover:text-accent-700 flex items-center gap-1"
                          >
                            <LucideIcon name="MessageSquare" size={12} />
                            WhatsApp Support
                          </a>
                          
                          <button
                            onClick={() => onCancelAppointment(appt.id)}
                            className="text-[11px] font-semibold text-rose-500 hover:text-rose-700 hover:bg-rose-50 px-2.5 py-1 rounded-md transition"
                          >
                            Cancel Visit
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Drawer Footer Contact */}
              <div className="p-6 border-t border-slate-150 bg-slate-50 text-xs text-center text-slate-500 space-y-2">
                <p className="font-semibold text-slate-700">Need help rescheduling?</p>
                <p className="leading-relaxed">
                  Call our Lalpur, Ranchi front desk directly for priority slot swaps or urgent inquiries.
                </p>
                <a
                  href={`tel:${CLINIC_INFO.rawPhone}`}
                  className="inline-flex items-center justify-center gap-1 bg-white hover:bg-slate-100 text-slate-800 font-bold py-2 w-full rounded-xl border transition"
                >
                  <LucideIcon name="PhoneCall" className="text-brand-600 animate-pulse" size={12} />
                  {CLINIC_INFO.phone}
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      )}
    </AnimatePresence>
  );
};
