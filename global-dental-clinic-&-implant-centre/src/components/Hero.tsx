import React from 'react';
import { motion } from 'motion/react';
import { LucideIcon } from './LucideIcon';
import { CLINIC_INFO } from '../data';

export const Hero: React.FC = () => {
  const handleScrollToBooking = (e: React.MouseEvent<HTMLButtonElement | HTMLAnchorElement>) => {
    e.preventDefault();
    const element = document.querySelector('#contact');
    if (element) {
      const headerOffset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section id="home" className="relative overflow-hidden bg-gradient-to-b from-brand-50 via-white to-white pt-8 pb-16 lg:pt-16 lg:pb-24">
      {/* Abstract medical grids/dots background for premium feel */}
      <div className="absolute inset-0 bg-[radial-gradient(#bae0fd_1px,transparent_1px)] [background-size:24px_24px] opacity-30 pointer-events-none"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Hero Left Content */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Google Rating Trust Badge */}
            <motion.div
              initial={{ opacity: 0, y: -15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white border border-brand-100 shadow-sm"
            >
              <div className="flex text-yellow-400">
                {[...Array(5)].map((_, i) => (
                  <LucideIcon key={i} name="Star" className="fill-current text-yellow-400" size={14} />
                ))}
              </div>
              <span className="text-xs font-semibold text-brand-950">
                {CLINIC_INFO.gRating}/5
              </span>
              <span className="text-xs text-slate-500">
                ({CLINIC_INFO.reviewCount} Google Reviews)
              </span>
            </motion.div>

            {/* Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-brand-950 leading-tight"
            >
              Advanced Dental Care <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-600 to-accent-600">
                For Your Complete Smile
              </span>
            </motion.h1>

            {/* Reassuring Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-base sm:text-lg text-slate-600 max-w-xl leading-relaxed"
            >
              Experience painless implant surgery, computerized root canal therapies, and cosmetic smile corrections. We combine specialized doctors, premium hygiene, and warm hospitality in Ranchi.
            </motion.p>

            {/* Key Action CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2"
            >
              <button
                onClick={handleScrollToBooking}
                className="bg-brand-600 hover:bg-brand-700 text-white font-semibold py-4 px-8 rounded-xl shadow-lg shadow-brand-200 hover:shadow-xl hover:shadow-brand-300 transition-all duration-300 flex items-center justify-center gap-2 group text-base"
              >
                <LucideIcon name="Calendar" size={18} />
                Book Free Consultation
                <LucideIcon name="ArrowRight" className="group-hover:translate-x-1 transition-transform" size={16} />
              </button>
              
              <a
                href={`tel:${CLINIC_INFO.rawPhone}`}
                className="bg-white hover:bg-brand-50 text-slate-800 border-2 border-slate-200 hover:border-brand-200 font-semibold py-4 px-8 rounded-xl transition-colors duration-300 flex items-center justify-center gap-2 text-base"
              >
                <LucideIcon name="PhoneCall" className="text-brand-600" size={18} />
                Call: {CLINIC_INFO.phone}
              </a>
            </motion.div>

            {/* Quick trust bullet points */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="grid grid-cols-2 sm:grid-cols-3 gap-y-4 gap-x-2 pt-6 border-t border-slate-100"
            >
              <div className="flex items-center gap-2">
                <div className="w-5 h-5 rounded-full bg-accent-100 flex items-center justify-center text-accent-700">
                  <LucideIcon name="Check" size={12} />
                </div>
                <span className="text-xs font-semibold text-slate-700">100% Sterile Protocol</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-5 h-5 rounded-full bg-accent-100 flex items-center justify-center text-accent-700">
                  <LucideIcon name="Check" size={12} />
                </div>
                <span className="text-xs font-semibold text-slate-700">Painless Laser Tech</span>
              </div>
              <div className="flex items-center gap-2 col-span-2 sm:col-span-1">
                <div className="w-5 h-5 rounded-full bg-accent-100 flex items-center justify-center text-accent-700">
                  <LucideIcon name="Check" size={12} />
                </div>
                <span className="text-xs font-semibold text-slate-700">ISO Certified Clinic</span>
              </div>
            </motion.div>

          </div>

          {/* Hero Right Visuals - Image container */}
          <div className="lg:col-span-5 relative mt-8 lg:mt-0">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="relative mx-auto max-w-md lg:max-w-none"
            >
              {/* Backglow gradient */}
              <div className="absolute -inset-4 rounded-3xl bg-gradient-to-tr from-brand-300 to-accent-300 opacity-20 blur-2xl -z-10 animate-pulse"></div>

              {/* Main Image frame with premium double-border */}
              <div className="relative rounded-2xl overflow-hidden shadow-2xl border-4 border-white bg-slate-100 aspect-4/3 lg:aspect-square">
                <img
                  src="/src/assets/images/dental_hero_1783496365300.jpg"
                  alt="Global Dental Clinic &amp; Implant Centre Interior"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                  onError={(e) => {
                    // Fallback to picsum if local image fails to load
                    e.currentTarget.src = "https://picsum.photos/seed/dentalclinic/800/800";
                  }}
                />
                
                {/* Visual Overlay gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/40 via-transparent to-transparent"></div>
              </div>

              {/* Floating doctor credential tag */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.5 }}
                className="absolute -bottom-6 -right-4 sm:right-4 bg-white p-4 rounded-2xl shadow-xl border border-brand-50 flex items-center gap-3.5 max-w-xs"
              >
                <div className="w-10 h-10 rounded-full bg-brand-100 flex items-center justify-center text-brand-600 shrink-0">
                  <LucideIcon name="Award" size={20} />
                </div>
                <div>
                  <h4 className="font-display font-bold text-slate-900 text-sm leading-tight">ISO 9001:2015</h4>
                  <p className="text-xs text-slate-500 leading-normal">International sterilization &amp; hygiene protocols</p>
                </div>
              </motion.div>

              {/* Floating review count badge */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.6 }}
                className="absolute -top-6 -left-4 bg-white p-3.5 rounded-2xl shadow-xl border border-brand-50 flex items-center gap-3"
              >
                <div className="w-9 h-9 rounded-full bg-accent-100 flex items-center justify-center text-accent-600 shrink-0">
                  <LucideIcon name="Smile" size={18} />
                </div>
                <div>
                  <h4 className="font-display font-bold text-slate-900 text-sm leading-tight">10,000+</h4>
                  <p className="text-[11px] text-slate-500">Perfect Smiles Restored</p>
                </div>
              </motion.div>

            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
};
