import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { LucideIcon } from './LucideIcon';
import { SERVICES, CLINIC_INFO } from '../data';
import { Service } from '../types';

export const Services: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const categories = ['All', 'General', 'Cosmetic', 'Surgical', 'Pediatric', 'Orthodontics'];

  const filteredServices = activeCategory === 'All'
    ? SERVICES
    : SERVICES.filter(service => service.category === activeCategory);

  const handleBookNow = (serviceTitle: string) => {
    // Populate service selection in the form and scroll
    const serviceSelect = document.querySelector('#service-select') as HTMLSelectElement;
    if (serviceSelect) {
      // Find matching option
      const options = Array.from(serviceSelect.options);
      const match = options.find(opt => opt.text.toLowerCase().includes(serviceTitle.toLowerCase()) || serviceTitle.toLowerCase().includes(opt.text.toLowerCase()));
      if (match) {
        serviceSelect.value = match.value;
        // trigger change event
        const event = new Event('change', { bubbles: true });
        serviceSelect.dispatchEvent(event);
      }
    }
    
    const contactSection = document.querySelector('#contact');
    if (contactSection) {
      const headerOffset = 80;
      const elementPosition = contactSection.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section id="services" className="py-20 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-brand-600 font-bold text-xs tracking-widest uppercase bg-brand-50 px-3.5 py-1.5 rounded-full border border-brand-100">
            Our Specialties
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-brand-950 mt-4 leading-tight">
            Comprehensive Dental Care &amp; <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-600 to-accent-600">
              Aesthetic Dental Solutions
            </span>
          </h2>
          <p className="text-slate-500 mt-4 text-sm sm:text-base">
            From routine maintenance scaling to advanced complex implant surgical procedures, our MDS consultants offer complete painless oral therapies.
          </p>
        </div>

        {/* Filter Categories Bar */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 ${
                activeCategory === category
                  ? 'bg-brand-600 text-white shadow-lg shadow-brand-100 border-2 border-brand-600'
                  : 'bg-slate-50 text-slate-600 hover:text-brand-600 hover:bg-brand-50 border-2 border-transparent'
              }`}
            >
              {category === 'All' ? 'All Services' : `${category} Care`}
            </button>
          ))}
        </div>

        {/* Services Cards Grid with layout motion */}
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredServices.map((service) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                key={service.id}
                onMouseEnter={() => setHoveredId(service.id)}
                onMouseLeave={() => setHoveredId(null)}
                className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-100 shadow-sm hover:shadow-xl hover:border-brand-100/50 transition-all duration-300 relative flex flex-col justify-between overflow-hidden group"
              >
                {/* Accent top-bar */}
                <div className="absolute top-0 inset-x-0 h-1.5 bg-gradient-to-r from-brand-500 to-accent-400 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></div>

                <div>
                  {/* Icon & Duration Header */}
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-12 h-12 rounded-2xl bg-brand-50 text-brand-600 flex items-center justify-center border border-brand-100/60 group-hover:scale-110 group-hover:bg-brand-600 group-hover:text-white transition-all duration-300">
                      <LucideIcon name={service.iconName} size={22} />
                    </div>
                    <span className="inline-flex items-center gap-1 text-[11px] font-semibold bg-slate-50 text-slate-500 px-2.5 py-1 rounded-md border border-slate-100">
                      <LucideIcon name="Clock" size={10} />
                      {service.duration}
                    </span>
                  </div>

                  {/* Title & Description */}
                  <h3 className="font-display font-bold text-slate-900 text-lg leading-tight mb-2.5 group-hover:text-brand-600 transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-slate-500 text-xs sm:text-sm leading-relaxed mb-6">
                    {service.description}
                  </p>

                  {/* Bullet Benefits list */}
                  <div className="space-y-2 mb-8">
                    {service.benefits.map((benefit, bIdx) => (
                      <div key={bIdx} className="flex items-start gap-2">
                        <div className="w-4 h-4 rounded-full bg-accent-50 text-accent-600 flex items-center justify-center shrink-0 mt-0.5 border border-accent-100">
                          <LucideIcon name="Check" size={10} className="stroke-[3]" />
                        </div>
                        <span className="text-[11px] sm:text-xs text-slate-600 leading-normal font-medium">{benefit}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Card CTA Buttons footer */}
                <div className="flex gap-2.5 pt-4 border-t border-slate-50">
                  <button
                    onClick={() => handleBookNow(service.title)}
                    className="flex-1 bg-slate-50 hover:bg-brand-600 text-slate-700 hover:text-white py-2.5 px-3 rounded-xl text-xs font-semibold transition-all border border-slate-100 hover:border-brand-600 flex items-center justify-center gap-1.5"
                  >
                    <LucideIcon name="Calendar" size={12} />
                    Book Slots
                  </button>
                  <a
                    href={`${CLINIC_INFO.whatsappLink}%20for%20${encodeURIComponent(service.title)}`}
                    target="_blank"
                    rel="noreferrer"
                    className="p-2.5 bg-accent-50 hover:bg-accent-500 text-accent-700 hover:text-white rounded-xl text-xs font-semibold transition-colors border border-accent-100 hover:border-accent-500 flex items-center justify-center"
                    title="Inquire on WhatsApp"
                  >
                    <LucideIcon name="MessageSquare" size={14} />
                  </a>
                </div>

              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Bottom Banner */}
        <div className="mt-16 bg-gradient-to-r from-brand-950 to-brand-900 text-white p-8 sm:p-10 rounded-3xl relative overflow-hidden shadow-xl shadow-brand-950/20">
          <div className="absolute inset-0 bg-[radial-gradient(#38a9f8_1px,transparent_1px)] [background-size:20px_20px] opacity-15 pointer-events-none"></div>
          
          <div className="relative flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="max-w-xl text-center md:text-left space-y-2">
              <span className="text-accent-400 font-bold text-xs uppercase tracking-wider">Unsure of which dental treatment you need?</span>
              <h3 className="font-display text-xl sm:text-2xl font-bold">Schedule a Free Digital Examination Today</h3>
              <p className="text-brand-200 text-xs sm:text-sm">
                Get a comprehensive oral evaluation with high-precision intraoral digital scans to identify decayed teeth, bone health, or cosmetic misalignment.
              </p>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-3 shrink-0 w-full md:w-auto">
              <button
                onClick={() => handleBookNow('General Dentistry')}
                className="bg-accent-500 hover:bg-accent-600 text-white font-semibold py-3 px-6 rounded-xl transition duration-200 text-xs sm:text-sm text-center flex items-center justify-center gap-1.5"
              >
                <LucideIcon name="Calendar" size={14} />
                Book Free Checkup
              </button>
              <a
                href={`tel:${CLINIC_INFO.rawPhone}`}
                className="bg-transparent hover:bg-white/10 text-white font-semibold py-3 px-6 rounded-xl border border-white/20 transition duration-200 text-xs sm:text-sm text-center flex items-center justify-center gap-1.5"
              >
                <LucideIcon name="PhoneCall" size={14} />
                Call: {CLINIC_INFO.phone}
              </a>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
