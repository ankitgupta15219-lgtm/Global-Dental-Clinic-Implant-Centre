import React from 'react';
import { TREATMENT_JOURNEY } from '../data';
import { LucideIcon } from './LucideIcon';

export const Procedure: React.FC = () => {
  return (
    <section id="procedure" className="py-20 bg-white relative overflow-hidden">
      {/* Background radial highlight */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-accent-50 rounded-full filter blur-3xl opacity-30 pointer-events-none translate-x-1/2"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-accent-600 font-bold text-xs tracking-widest uppercase bg-accent-50 px-3.5 py-1.5 rounded-full border border-accent-100">
            How We Care For You
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-brand-950 mt-4 leading-tight">
            Your Comfort-First <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-600 to-accent-600">
              Dental Treatment Journey
            </span>
          </h2>
          <p className="text-slate-500 mt-4 text-sm sm:text-base">
            We've streamlined our clinical procedures into a reassuring, transparent five-step path to eliminate any dental anxieties or confusion.
          </p>
        </div>

        {/* Steps Grid */}
        <div className="relative">
          {/* Connecting line for desktop */}
          <div className="hidden lg:block absolute top-[4.5rem] inset-x-12 h-1 bg-gradient-to-r from-brand-100 via-accent-100 to-brand-100 -z-10"></div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
            {TREATMENT_JOURNEY.map((step, index) => {
              // Dynamic icon matching for steps
              const stepIcons = ["Building", "Compass", "Calendar", "Activity", "ThumbsUp"];
              const stepColors = [
                "bg-brand-50 text-brand-600 border-brand-100",
                "bg-indigo-50 text-indigo-600 border-indigo-100",
                "bg-purple-50 text-purple-600 border-purple-100",
                "bg-orange-50 text-orange-600 border-orange-100",
                "bg-accent-50 text-accent-600 border-accent-100"
              ];

              return (
                <div
                  key={index}
                  className="flex flex-col items-center lg:items-start text-center lg:text-left space-y-4 group"
                >
                  {/* Step bubble */}
                  <div className="relative">
                    <div className={`w-16 h-16 rounded-2xl flex items-center justify-center border-2 shadow-xs group-hover:scale-105 transition-all duration-300 ${stepColors[index]}`}>
                      <LucideIcon name={stepIcons[index]} size={24} />
                    </div>
                    {/* Number badge */}
                    <span className="absolute -top-2.5 -right-2.5 bg-slate-900 text-white font-mono font-bold text-xs w-6 h-6 rounded-full flex items-center justify-center border-2 border-white shadow-sm">
                      {step.step}
                    </span>
                  </div>

                  {/* Text Details */}
                  <div className="space-y-1.5 px-2 lg:px-0">
                    <h3 className="font-display font-bold text-slate-900 text-base leading-snug group-hover:text-brand-600 transition-colors">
                      {step.title}
                    </h3>
                    <p className="text-slate-500 text-xs sm:text-sm leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Informative reassurance banner */}
        <div className="mt-16 text-center">
          <p className="text-xs sm:text-sm text-slate-500 font-semibold inline-flex items-center gap-1.5 bg-slate-50 border border-slate-200 px-4 py-2 rounded-full">
            <LucideIcon name="ShieldAlert" className="text-brand-500" size={14} />
            Our diagnostic team keeps you fully informed. We never perform any treatment without your explicit consent.
          </p>
        </div>

      </div>
    </section>
  );
};
