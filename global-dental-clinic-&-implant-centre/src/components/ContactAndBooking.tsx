import React, { useState, useEffect } from 'react';
import { SERVICES, TEAM_DOCTORS, CLINIC_INFO } from '../data';
import { Appointment } from '../types';
import { LucideIcon } from './LucideIcon';

interface ContactAndBookingProps {
  onAddAppointment: (appt: Appointment) => void;
}

export const ContactAndBooking: React.FC<ContactAndBookingProps> = ({ onAddAppointment }) => {
  // Form States
  const [patientName, setPatientName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [serviceId, setServiceId] = useState(SERVICES[0].id);
  const [doctorId, setDoctorId] = useState('any');
  const [date, setDate] = useState('');
  const [timeSlot, setTimeSlot] = useState('');
  const [notes, setNotes] = useState('');

  // Status State
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [lastBookedAppt, setLastBookedAppt] = useState<Appointment | null>(null);

  // Set default tomorrow date on load
  useEffect(() => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    const yyyy = tomorrow.getFullYear();
    const mm = String(tomorrow.getMonth() + 1).padStart(2, '0');
    const dd = String(tomorrow.getDate()).padStart(2, '0');
    setDate(`${yyyy}-${mm}-${dd}`);
  }, []);

  const timeSlots = [
    "10:30 AM - 11:30 AM",
    "11:30 AM - 12:30 PM",
    "12:30 PM - 01:30 PM",
    "04:00 PM - 05:00 PM",
    "05:00 PM - 06:00 PM",
    "06:00 PM - 07:00 PM",
    "07:00 PM - 08:00 PM"
  ];

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!patientName.trim() || !phone.trim() || !date || !timeSlot) {
      alert("Please fill in all required fields (Name, Phone, Date, and Time Slot).");
      return;
    }

    const newAppt: Appointment = {
      id: `appt-${Date.now()}`,
      patientName: patientName.trim(),
      phone: phone.trim(),
      email: email.trim() || undefined,
      serviceId,
      doctorId,
      date,
      timeSlot,
      notes: notes.trim() || undefined,
      status: 'Pending',
      createdAt: new Date().toISOString()
    };

    onAddAppointment(newAppt);
    setLastBookedAppt(newAppt);
    setIsSubmitted(true);
  };

  const resetForm = () => {
    setPatientName('');
    setPhone('');
    setEmail('');
    setServiceId(SERVICES[0].id);
    setDoctorId('any');
    setNotes('');
    setTimeSlot('');
    setIsSubmitted(false);
    setLastBookedAppt(null);
  };

  const getServiceName = (id: string) => {
    return SERVICES.find(s => s.id === id)?.title || "General Consultation";
  };

  const getDoctorName = (id: string) => {
    if (id === 'any') return "Any Specialist (Assigned on arrival)";
    return TEAM_DOCTORS.find(d => d.id === id)?.name || "Duty Dentist";
  };

  // WhatsApp confirm text
  const getWhatsAppMessage = () => {
    if (!lastBookedAppt) return CLINIC_INFO.whatsappLink;
    const msg = `Hi Global Dental Clinic, I have requested an appointment via your website:
- *Patient Name*: ${lastBookedAppt.patientName}
- *Contact*: ${lastBookedAppt.phone}
- *Treatment*: ${getServiceName(lastBookedAppt.serviceId)}
- *Dentist*: ${getDoctorName(lastBookedAppt.doctorId)}
- *Date*: ${lastBookedAppt.date}
- *Slot*: ${lastBookedAppt.timeSlot}
Please confirm my booking slot!`;
    return `https://wa.me/917388078261?text=${encodeURIComponent(msg)}`;
  };

  return (
    <section id="contact" className="py-20 bg-slate-50 relative overflow-hidden">
      {/* Visual back highlights */}
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-brand-50 rounded-full filter blur-3xl opacity-40 pointer-events-none translate-y-12 translate-x-12"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Info Cards & Map */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-4">
              <span className="text-brand-600 font-bold text-xs tracking-widest uppercase bg-brand-50 px-3.5 py-1.5 rounded-full border border-brand-100">
                Book Your Slots
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-brand-950 leading-tight">
                Get In Touch With <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-600 to-accent-600">
                  Global Dental Clinic
                </span>
              </h2>
              <p className="text-slate-500 text-xs sm:text-sm">
                Have questions or want to secure your preferred calendar slot immediately? Fill out our patient booking scheduler, or call us for direct phone scheduling.
              </p>
            </div>

            {/* Quick Contact Info Cards */}
            <div className="space-y-4">
              {/* Address */}
              <div className="bg-white p-5 rounded-2xl border border-slate-150 shadow-xs flex gap-4">
                <div className="w-10 h-10 rounded-xl bg-brand-50 text-brand-600 flex items-center justify-center shrink-0 border border-brand-100">
                  <LucideIcon name="MapPin" size={18} />
                </div>
                <div>
                  <h4 className="font-display font-bold text-slate-800 text-sm">Clinic Location</h4>
                  <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                    {CLINIC_INFO.address}
                  </p>
                  <p className="text-[11px] text-brand-600 font-bold mt-1.5">
                    1st floor, RS Tower (Opposite Lalpur Police Station, Circular Rd)
                  </p>
                </div>
              </div>

              {/* Call Support */}
              <div className="bg-white p-5 rounded-2xl border border-slate-150 shadow-xs flex gap-4">
                <div className="w-10 h-10 rounded-xl bg-brand-50 text-brand-600 flex items-center justify-center shrink-0 border border-brand-100">
                  <LucideIcon name="Phone" size={18} />
                </div>
                <div>
                  <h4 className="font-display font-bold text-slate-800 text-sm">Direct Desk Contacts</h4>
                  <p className="text-xs text-slate-500 mt-1">
                    Call our receptionists for quick inquiries and emergency slot scheduling:
                  </p>
                  <div className="flex gap-4 mt-2">
                    <a
                      href={`tel:${CLINIC_INFO.rawPhone}`}
                      className="text-xs font-bold text-brand-600 hover:text-brand-700 flex items-center gap-1"
                    >
                      <LucideIcon name="PhoneCall" size={12} />
                      +91 {CLINIC_INFO.phone}
                    </a>
                  </div>
                </div>
              </div>

              {/* Hours */}
              <div className="bg-white p-5 rounded-2xl border border-slate-150 shadow-xs flex gap-4">
                <div className="w-10 h-10 rounded-xl bg-brand-50 text-brand-600 flex items-center justify-center shrink-0 border border-brand-100">
                  <LucideIcon name="Clock" size={18} />
                </div>
                <div className="w-full">
                  <h4 className="font-display font-bold text-slate-800 text-sm">Business Hours</h4>
                  <div className="mt-2 space-y-1">
                    {CLINIC_INFO.workingHours.map((wh, whIdx) => (
                      <div key={whIdx} className="flex justify-between text-xs text-slate-500">
                        <span className="font-medium">{wh.days}</span>
                        <span className="font-bold text-slate-700">{wh.hours}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Premium Stylized Map Preview */}
            <div className="bg-white p-4 rounded-3xl border border-slate-150 shadow-md space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
                  <LucideIcon name="Map" className="text-brand-500" size={14} />
                  RS Tower, Lalpur map anchor
                </span>
                <a
                  href="https://maps.google.com/?q=Global+Dental+Clinic+RS+Tower+Lalpur+Ranchi"
                  target="_blank"
                  rel="noreferrer"
                  className="text-[11px] text-brand-600 hover:text-brand-700 font-bold flex items-center gap-0.5"
                >
                  Open Google Maps
                  <LucideIcon name="ExternalLink" size={10} />
                </a>
              </div>

              {/* Interactive clean stylized Map container */}
              <div className="relative rounded-2xl overflow-hidden aspect-16/9 bg-slate-100 border border-slate-150 flex flex-col justify-center items-center text-center p-4">
                <div className="absolute inset-0 bg-slate-200/50 [background-size:16px_16px] bg-[radial-gradient(#94a3b8_1px,transparent_1px)] opacity-30"></div>
                
                {/* Visual road lines representing Circular Road Lalpur */}
                <div className="absolute h-4 bg-slate-300 w-full rotate-[-12deg] top-1/2 -translate-y-1/2"></div>
                <div className="absolute w-4 bg-slate-300 h-full rotate-[45deg] left-1/3"></div>

                <div className="relative bg-white/95 backdrop-blur-xs p-3.5 rounded-xl border border-brand-200 shadow-md max-w-xs space-y-1">
                  <span className="text-[10px] bg-red-100 text-red-700 font-bold px-2 py-0.5 rounded-full uppercase tracking-wider block w-fit mx-auto">
                    Global Dental Clinic
                  </span>
                  <h4 className="text-xs font-bold text-slate-800">1st Floor, RS Tower</h4>
                  <p className="text-[10px] text-slate-400">Circular Rd, near Lalpur Chowk, Lalpur, Ranchi</p>
                </div>
              </div>
              <p className="text-[10px] text-slate-400 text-center leading-normal">
                📍 Convenient parking space is available at RS Tower ground floor. Lift access is active to the 1st floor.
              </p>
            </div>

          </div>

          {/* Right Column: Appointment Scheduler Form */}
          <div className="lg:col-span-7">
            <div className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-150 shadow-xl relative overflow-hidden">
              
              {!isSubmitted ? (
                /* Main scheduler form */
                <form onSubmit={handleBookingSubmit} className="space-y-6">
                  <div className="space-y-1 pb-4 border-b border-slate-100">
                    <h3 className="font-display font-bold text-slate-900 text-xl">Schedule Clinical Visit</h3>
                    <p className="text-xs text-slate-500">Choose your specialty treatment and desired specialist doctor.</p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {/* Patient Name */}
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-slate-700 uppercase tracking-wider block">
                        Patient Full Name <span className="text-rose-500">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        value={patientName}
                        onChange={(e) => setPatientName(e.target.value)}
                        placeholder="Enter full name"
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-brand-500 focus:ring-1 focus:ring-brand-500 text-slate-800 text-sm outline-none transition"
                      />
                    </div>

                    {/* Mobile/WhatsApp */}
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-slate-700 uppercase tracking-wider block">
                        Mobile Number <span className="text-rose-500">*</span>
                      </label>
                      <input
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="Enter 10-digit phone"
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-brand-500 focus:ring-1 focus:ring-brand-500 text-slate-800 text-sm outline-none transition"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {/* Service Selection */}
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-slate-700 uppercase tracking-wider block">
                        Select Treatment Service
                      </label>
                      <select
                        id="service-select"
                        value={serviceId}
                        onChange={(e) => setServiceId(e.target.value)}
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-brand-500 text-slate-800 text-sm outline-none bg-white transition"
                      >
                        {SERVICES.map((srv) => (
                          <option key={srv.id} value={srv.id}>
                            {srv.title} ({srv.category})
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* Doctor Selection */}
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-slate-700 uppercase tracking-wider block">
                        Preferred Specialist
                      </label>
                      <select
                        value={doctorId}
                        onChange={(e) => setDoctorId(e.target.value)}
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-brand-500 text-slate-800 text-sm outline-none bg-white transition"
                      >
                        <option value="any">Any Specialist (Fastest Routing)</option>
                        {TEAM_DOCTORS.map((doc) => (
                          <option key={doc.id} value={doc.id}>
                            {doc.name} - {doc.specialty}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Date Input */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-700 uppercase tracking-wider block">
                      Desired Appointment Date <span className="text-rose-500">*</span>
                    </label>
                    <input
                      type="date"
                      required
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-brand-500 text-slate-800 text-sm outline-none bg-white transition"
                    />
                  </div>

                  {/* Time Slot Picker */}
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-700 uppercase tracking-wider block">
                      Select Desired Time Slot <span className="text-rose-500">*</span>
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2">
                      {timeSlots.map((slot) => {
                        const isSelected = timeSlot === slot;
                        return (
                          <button
                            key={slot}
                            type="button"
                            onClick={() => setTimeSlot(slot)}
                            className={`py-2 px-3 text-center rounded-xl text-xs font-semibold border transition ${
                              isSelected
                                ? 'bg-brand-600 text-white border-brand-600 shadow-md shadow-brand-100'
                                : 'bg-slate-50 text-slate-600 hover:bg-slate-100 border-slate-200'
                            }`}
                          >
                            {slot}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Notes / Health concerns */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-700 uppercase tracking-wider block">
                      Brief Notes / Health History (Optional)
                    </label>
                    <textarea
                      rows={3}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="e.g. Toothache since 3 days, allergic to antibiotics, bleeding gums, etc."
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-brand-500 text-slate-800 text-sm outline-none transition resize-none"
                    />
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    className="w-full py-4 bg-brand-600 hover:bg-brand-700 text-white font-bold rounded-2xl shadow-lg shadow-brand-200 hover:shadow-xl transition-all duration-350 text-base flex items-center justify-center gap-2"
                  >
                    <LucideIcon name="Calendar" size={18} />
                    Confirm Request &amp; Book Slot
                  </button>

                  <p className="text-[10px] text-slate-400 text-center leading-normal">
                    🔒 Rest assured, your personal info is stored safely on your browser and only submitted directly to Global Dental Clinic desk for routing.
                  </p>
                </form>
              ) : (
                /* SUCCESS STATE VIEW */
                <div className="text-center space-y-6 py-6 animate-fadeIn">
                  <div className="w-16 h-16 rounded-full bg-accent-100 text-accent-600 flex items-center justify-center mx-auto border-2 border-accent-200 shadow-sm">
                    <LucideIcon name="Check" size={32} className="stroke-[3]" />
                  </div>
                  
                  <div className="space-y-2">
                    <h3 className="font-display font-extrabold text-slate-900 text-2xl">Appointment Requested!</h3>
                    <p className="text-slate-500 text-sm max-w-md mx-auto">
                      Thank you for scheduling with Global Dental Clinic. We have captured your slot request locally. To lock in this slot instantly, please click the button below to confirm with our Ranchi Lalpur desk on WhatsApp!
                    </p>
                  </div>

                  {/* Summary receipt card */}
                  {lastBookedAppt && (
                    <div className="bg-slate-50 p-6 rounded-2xl border border-slate-150 text-left max-w-md mx-auto space-y-3.5 shadow-inner">
                      <div className="flex justify-between items-center border-b border-slate-200/60 pb-2.5">
                        <span className="text-[10px] uppercase font-bold text-slate-400">Patient Invoice/Summary</span>
                        <span className="text-xs font-mono font-bold text-slate-800">{lastBookedAppt.id}</span>
                      </div>
                      
                      <div className="space-y-2 text-xs sm:text-sm">
                        <div className="flex justify-between">
                          <span className="text-slate-400">Patient:</span>
                          <span className="font-bold text-slate-800">{lastBookedAppt.patientName}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-slate-400">Treatment:</span>
                          <span className="font-bold text-slate-800">{getServiceName(lastBookedAppt.serviceId)}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-slate-400">Doctor Panel:</span>
                          <span className="font-bold text-slate-800">{getDoctorName(lastBookedAppt.doctorId)}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-slate-400">Date slot:</span>
                          <span className="font-bold text-brand-700">{lastBookedAppt.date}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-slate-400">Time range:</span>
                          <span className="font-bold text-brand-700">{lastBookedAppt.timeSlot}</span>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Actions */}
                  <div className="space-y-3 pt-4">
                    <a
                      href={getWhatsAppMessage()}
                      target="_blank"
                      rel="noreferrer"
                      className="w-full max-w-sm mx-auto py-4 bg-accent-500 hover:bg-accent-600 text-white font-bold rounded-xl shadow-lg shadow-accent-100 transition-all flex items-center justify-center gap-2 text-sm"
                    >
                      <LucideIcon name="MessageSquare" size={16} />
                      Confirm Instantly on WhatsApp
                    </a>

                    <button
                      onClick={resetForm}
                      className="text-xs text-slate-400 hover:text-slate-700 font-semibold underline block mx-auto"
                    >
                      Request Another Appointment
                    </button>
                  </div>
                </div>
              )}

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
