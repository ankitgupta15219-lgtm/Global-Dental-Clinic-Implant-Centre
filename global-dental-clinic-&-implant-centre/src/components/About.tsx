import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { LucideIcon } from './LucideIcon';
import { TEAM_DOCTORS } from '../data';
import { Doctor } from '../types';

export const About: React.FC = () => {
  const [selectedDoctor, setSelectedDoctor] = useState<Doctor | null>(null);

  const keyQualities = [
    {
      title: "Patient-First Philosophy",
      description: "Every treatment starts with deep listening. We address your dental anxieties with warm, empathetic care and comfortable pacing.",
      iconName: "Smile"
    },
    {
      title: "Advanced Medical Technology",
      description: "Equipped with digital intraoral scanners, automated rotary endodontics, and low-radiation digital radiography for absolute precision.",
      iconName: "HeartPulse"
    },
    {
      title: "Sterile Hygiene Standards",
      description: "Rigorous Class-B autoclave sterilization, disposable clinic materials, and touchless sanitizers to maintain a highly sterile environment.",
      iconName: "ShieldCheck"
    },
    {
      title: "Tailored Treatment Journeys",
      description: "No cookie-cutter dental solutions. We curate clear diagnostic maps and detail alternative procedures for your specific budget.",
      iconName: "Award"
    }
  ];

  return (
    <section id="about" className="py-20 bg-slate-50 relative overflow-hidden">
      {/* Background shapes */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-brand-50 rounded-full filter blur-3xl opacity-40 -translate-y-12 translate-x-12"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent-50 rounded-full filter blur-3xl opacity-40 translate-y-12 -translate-x-12"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-brand-600 font-bold text-xs tracking-widest uppercase bg-brand-50 px-3.5 py-1.5 rounded-full border border-brand-100">
            About Our Clinic
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-brand-950 mt-4 leading-tight">
            Where Modern Technology Meets <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-600 to-accent-600">
              Personalized Patient Care
            </span>
          </h2>
          <p className="text-slate-600 mt-4 text-base sm:text-lg">
            Global Dental Clinic &amp; Implant Centre has established itself as Lalpur's most trusted name for advanced, painless dental surgery and dental health maintenance.
          </p>
        </div>

        {/* Intro Grid: Text on Left, Quality cards on Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mb-24">
          
          <div className="lg:col-span-5 space-y-6 lg:sticky lg:top-24">
            <h3 className="font-display text-2xl font-bold text-slate-900">
              Redefining Your Dental Experience
            </h3>
            <p className="text-slate-600 leading-relaxed text-sm sm:text-base">
              Founded with the vision to provide international-standard dentistry in Ranchi, we've carefully combined board-certified, experienced specialists under one roof. Our clinic eliminates the traditional fear of dentist visits through cutting-edge, patient-centric solutions.
            </p>
            <p className="text-slate-600 leading-relaxed text-sm sm:text-base">
              Whether you are looking to reconstruct missing teeth with stable titanium implants, transform your smile with designer veneers, or get a comfortable routine scaling, we walk with you at every single step.
            </p>

            <div className="pt-4 flex items-center gap-6">
              <div className="border-l-4 border-brand-600 pl-4">
                <span className="block font-display font-extrabold text-3xl text-brand-950">14+</span>
                <span className="text-xs text-slate-500 uppercase tracking-wide font-semibold">Years of Experience</span>
              </div>
              <div className="border-l-4 border-accent-500 pl-4">
                <span className="block font-display font-extrabold text-3xl text-brand-950">10k+</span>
                <span className="text-xs text-slate-500 uppercase tracking-wide font-semibold">Perfect Smiles</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {keyQualities.map((quality, index) => (
              <motion.div
                key={index}
                whileHover={{ y: -5, transition: { duration: 0.2 } }}
                className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-all duration-200 flex flex-col justify-between"
              >
                <div>
                  <div className="w-12 h-12 rounded-xl bg-brand-50 flex items-center justify-center text-brand-600 mb-4 border border-brand-100">
                    <LucideIcon name={quality.iconName} size={22} />
                  </div>
                  <h4 className="font-display font-bold text-slate-900 text-base mb-2">
                    {quality.title}
                  </h4>
                  <p className="text-slate-500 text-sm leading-relaxed">
                    {quality.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

        </div>

        {/* Doctor Specialists Grid */}
        <div className="pt-8 border-t border-slate-200">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-accent-600 font-bold text-xs tracking-widest uppercase bg-accent-50 px-3.5 py-1.5 rounded-full border border-accent-100">
              Our Medical Panel
            </span>
            <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-brand-950 mt-4">
              Meet Our Specialist Dentists
            </h3>
            <p className="text-slate-500 text-sm sm:text-base mt-2">
              Our multidisciplinary team of MDS specialists brings global expertise to Ranchi.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {TEAM_DOCTORS.map((doctor) => (
              <motion.div
                key={doctor.id}
                whileHover={{ y: -6 }}
                className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl border border-slate-100 transition-all duration-300 group flex flex-col justify-between"
              >
                <div>
                  <div className="relative aspect-4/5 overflow-hidden bg-slate-100">
                    <img
                      src={doctor.image}
                      alt={doctor.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
                      <span className="text-white text-xs font-semibold bg-brand-600/90 backdrop-blur-xs px-2.5 py-1 rounded-md">
                        {doctor.experience} Exp
                      </span>
                    </div>
                  </div>

                  <div className="p-5">
                    <h4 className="font-display font-bold text-slate-900 text-base leading-tight">
                      {doctor.name}
                    </h4>
                    <p className="text-brand-600 text-xs font-semibold tracking-wide uppercase mt-1">
                      {doctor.role}
                    </p>
                    <p className="text-slate-500 text-xs mt-2 line-clamp-1">
                      {doctor.specialty}
                    </p>
                  </div>
                </div>

                <div className="px-5 pb-5 pt-0">
                  <button
                    onClick={() => setSelectedDoctor(doctor)}
                    className="w-full py-2 bg-slate-50 hover:bg-brand-50 hover:text-brand-700 text-slate-600 rounded-xl text-xs font-medium transition-colors border border-slate-100 hover:border-brand-100 flex items-center justify-center gap-1"
                  >
                    View Biography &amp; Schedule
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

      </div>

      {/* Doctor Bio Modal Popup */}
      <AnimatePresence>
        {selectedDoctor && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-slate-950/60 backdrop-blur-xs z-50 flex items-center justify-center p-4"
            onClick={() => setSelectedDoctor(null)}
          >
            <motion.div
              initial={{ scale: 0.95, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 20 }}
              className="bg-white rounded-3xl max-w-2xl w-full overflow-hidden shadow-2xl border border-slate-100"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="grid grid-cols-1 md:grid-cols-12">
                <div className="md:col-span-5 bg-slate-100 aspect-square md:aspect-auto">
                  <img
                    src={selectedDoctor.image}
                    alt={selectedDoctor.name}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="md:col-span-7 p-6 sm:p-8 relative flex flex-col justify-between">
                  <button
                    onClick={() => setSelectedDoctor(null)}
                    className="absolute top-4 right-4 p-1.5 rounded-full hover:bg-slate-100 text-slate-400 hover:text-slate-600 transition"
                  >
                    <LucideIcon name="X" size={20} />
                  </button>

                  <div className="space-y-4">
                    <div>
                      <span className="text-brand-600 font-bold text-[10px] tracking-widest uppercase bg-brand-50 px-2 py-1 rounded-md">
                        {selectedDoctor.role}
                      </span>
                      <h3 className="font-display font-bold text-slate-900 text-xl sm:text-2xl mt-1.5">
                        {selectedDoctor.name}
                      </h3>
                      <p className="text-slate-500 text-xs sm:text-sm mt-0.5">
                        {selectedDoctor.education}
                      </p>
                    </div>

                    <div className="space-y-2 pt-2 border-t border-slate-100">
                      <div>
                        <span className="text-[11px] text-slate-400 uppercase font-semibold block">Primary Specialty</span>
                        <span className="text-xs sm:text-sm font-semibold text-slate-800">{selectedDoctor.specialty}</span>
                      </div>
                      <div>
                        <span className="text-[11px] text-slate-400 uppercase font-semibold block">Active Practice</span>
                        <span className="text-xs sm:text-sm font-semibold text-slate-800">{selectedDoctor.experience} of dedicated patient care</span>
                      </div>
                      <div>
                        <span className="text-[11px] text-slate-400 uppercase font-semibold block">Available Booking Days</span>
                        <div className="flex flex-wrap gap-1.5 mt-1">
                          {selectedDoctor.availableDays.map((day, dIdx) => (
                            <span key={dIdx} className="text-[10px] font-semibold bg-slate-100 text-slate-600 px-2.5 py-1 rounded-md">
                              {day}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="pt-6 mt-6 border-t border-slate-100 flex gap-3">
                    <button
                      onClick={() => {
                        setSelectedDoctor(null);
                        const element = document.querySelector('#contact');
                        if (element) {
                          const headerOffset = 80;
                          const elementPosition = element.getBoundingClientRect().top;
                          const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
                          window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
                        }
                      }}
                      className="flex-1 bg-brand-600 hover:bg-brand-700 text-white font-semibold py-3 rounded-xl text-xs sm:text-sm shadow-md shadow-brand-100 transition flex items-center justify-center gap-1.5"
                    >
                      <LucideIcon name="Calendar" size={14} />
                      Request Appointment
                    </button>
                    <button
                      onClick={() => setSelectedDoctor(null)}
                      className="px-4 py-3 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs sm:text-sm font-semibold transition-colors"
                    >
                      Close Details
                    </button>
                  </div>

                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </section>
  );
};
