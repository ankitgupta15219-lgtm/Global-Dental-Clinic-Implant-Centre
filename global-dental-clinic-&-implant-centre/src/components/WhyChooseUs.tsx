import React from 'react';
import { LucideIcon } from './LucideIcon';

export const WhyChooseUs: React.FC = () => {
  const highlights = [
    {
      title: "Board-Certified Specialists (MDS)",
      description: "Unlike general practitioners, we feature MDS dentists specializing in implants, endodontics, cosmetic restorations, and pediatric care.",
      iconName: "Award",
      bgClass: "bg-brand-50 text-brand-600 border-brand-100"
    },
    {
      title: "Painless Dental Technology",
      description: "We use high-precision computerized anesthesia, silent micromotors, and dental lasers to make procedures virtually sensation-free.",
      iconName: "Flame",
      bgClass: "bg-orange-50 text-orange-600 border-orange-100"
    },
    {
      title: "Uncompromising 100% Sterile Protocol",
      description: "Equipped with automated Class-B autoclave sterilizers, chemical indicators, and strict daily infection prevention auditing.",
      iconName: "ShieldCheck",
      bgClass: "bg-accent-50 text-accent-600 border-accent-100"
    },
    {
      title: "Honest & Transparent Treatment Fees",
      description: "No hidden charges or over-treatment plans. We display transparent estimates and offer flexible payment / interest-free EMI schemes.",
      iconName: "Building",
      bgClass: "bg-indigo-50 text-indigo-600 border-indigo-100"
    }
  ];

  const coreAttributes = [
    { label: "ISO 9001:2015 Certified", desc: "Global standards" },
    { label: "339+ Verified Reviews", desc: "Top-rated in Ranchi" },
    { label: "Modern Digital Scanners", desc: "Radiation-safe X-Rays" },
    { label: "Sunday Consultations", desc: "Flexible slots" }
  ];

  return (
    <section id="why-us" className="py-20 bg-slate-50 relative overflow-hidden">
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-brand-100 rounded-full filter blur-3xl opacity-30 pointer-events-none -translate-x-1/2"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Content Left side */}
          <div className="lg:col-span-5 space-y-6">
            <span className="text-brand-600 font-bold text-xs tracking-widest uppercase bg-brand-50 px-3.5 py-1.5 rounded-full border border-brand-100">
              Why Patients Trust Us
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-brand-950 mt-4 leading-tight">
              An Elevated Approach to <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-600 to-accent-600">
                Modern Family Dentistry
              </span>
            </h2>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              We understand that visiting a dentist can feel stressful. That's why we have created a clean, modern, spa-like environment in Ranchi where patient comfort is prioritized just as much as medical precision.
            </p>

            <div className="grid grid-cols-2 gap-4 pt-4">
              {coreAttributes.map((attr, idx) => (
                <div key={idx} className="bg-white p-4 rounded-xl border border-slate-200/60 shadow-xs flex items-start gap-2.5">
                  <div className="w-5 h-5 rounded-full bg-brand-100 text-brand-600 flex items-center justify-center shrink-0 mt-0.5">
                    <LucideIcon name="Check" size={12} className="stroke-[3]" />
                  </div>
                  <div>
                    <h4 className="text-xs sm:text-sm font-bold text-slate-800 leading-tight">{attr.label}</h4>
                    <p className="text-[10px] sm:text-xs text-slate-400 mt-0.5">{attr.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-4">
              <a
                href="#contact"
                className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-brand-600 hover:text-brand-700 transition"
              >
                Learn more about our clinical standards
                <LucideIcon name="ArrowRight" size={14} />
              </a>
            </div>
          </div>

          {/* Cards Right side */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {highlights.map((highlight, index) => (
              <div
                key={index}
                className="bg-white p-6 sm:p-8 rounded-2xl border border-slate-150 shadow-xs hover:shadow-lg transition-all duration-300"
              >
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-5 border ${highlight.bgClass}`}>
                  <LucideIcon name={highlight.iconName} size={22} />
                </div>
                <h3 className="font-display font-bold text-slate-900 text-base sm:text-lg mb-2.5 leading-tight">
                  {highlight.title}
                </h3>
                <p className="text-slate-500 text-xs sm:text-sm leading-relaxed">
                  {highlight.description}
                </p>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
};
