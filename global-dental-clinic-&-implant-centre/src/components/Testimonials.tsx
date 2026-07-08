import React, { useState } from 'react';
import { TESTIMONIALS, CLINIC_INFO } from '../data';
import { LucideIcon } from './LucideIcon';

export const Testimonials: React.FC = () => {
  const [selectedFilter, setSelectedFilter] = useState<string>('All');

  // Dynamically extract unique treatments for filters
  const treatmentFilters = ['All', ...new Set(TESTIMONIALS.map(t => t.treatment))];

  const filteredReviews = selectedFilter === 'All'
    ? TESTIMONIALS
    : TESTIMONIALS.filter(t => t.treatment === selectedFilter);

  return (
    <section id="testimonials" className="py-20 bg-slate-50 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Rating and Title Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-16">
          <div className="lg:col-span-6 space-y-4">
            <span className="text-brand-600 font-bold text-xs tracking-widest uppercase bg-brand-50 px-3.5 py-1.5 rounded-full border border-brand-100">
              Patient Stories
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-brand-950 leading-tight">
              What Ranchi Says About <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-600 to-accent-600">
                Our Painless Clinical Care
              </span>
            </h2>
            <p className="text-slate-500 text-sm sm:text-base leading-relaxed">
              We take pride in maintaining an average {CLINIC_INFO.gRating}/5 rating on Google from over {CLINIC_INFO.reviewCount} local residents. Read real feedback from patients who completed their implant treatments, RCTs, and smile transformations with us.
            </p>
          </div>

          {/* Large Google Scorecard Trust Widget */}
          <div className="lg:col-span-6 bg-white p-8 rounded-3xl border border-slate-200/80 shadow-md flex flex-col sm:flex-row items-center justify-between gap-6 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-brand-50 to-transparent rounded-full -z-10"></div>
            
            <div className="space-y-2 text-center sm:text-left">
              <span className="text-slate-400 text-xs uppercase tracking-wider font-semibold">Google Verification</span>
              <div className="flex items-baseline justify-center sm:justify-start gap-2">
                <span className="text-4xl sm:text-5xl font-extrabold text-slate-900">{CLINIC_INFO.gRating}</span>
                <span className="text-slate-400 text-sm font-semibold">/ 5.0</span>
              </div>
              <div className="flex text-yellow-400 justify-center sm:justify-start">
                {[...Array(5)].map((_, i) => (
                  <LucideIcon key={i} name="Star" className="fill-current text-yellow-400" size={16} />
                ))}
              </div>
              <p className="text-xs text-slate-500 font-medium">Based on {CLINIC_INFO.reviewCount} patient submissions</p>
            </div>

            <div className="h-px w-full sm:h-16 sm:w-px bg-slate-150"></div>

            <div className="text-center sm:text-right space-y-3 shrink-0">
              <div className="flex items-center gap-2 justify-center sm:justify-end text-brand-600">
                <LucideIcon name="ShieldCheck" className="text-accent-500" size={18} />
                <span className="text-xs font-bold text-slate-800">100% Honest Reviews</span>
              </div>
              <a
                href="https://www.google.com/search?q=Global+Dental+Clinic+RS+Tower+Lalpur+Ranchi"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-bold bg-slate-950 text-white hover:bg-brand-600 py-2.5 px-4 rounded-xl transition"
              >
                Write A Review
                <LucideIcon name="ExternalLink" size={12} />
              </a>
            </div>
          </div>
        </div>

        {/* Dynamic Filters bar */}
        <div className="flex flex-wrap items-center gap-1.5 mb-8 pb-3 border-b border-slate-200">
          <span className="text-xs text-slate-400 font-bold uppercase mr-2">Filter Reviews:</span>
          {treatmentFilters.map((filter) => (
            <button
              key={filter}
              onClick={() => setSelectedFilter(filter)}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition ${
                selectedFilter === filter
                  ? 'bg-slate-900 text-white shadow-sm'
                  : 'bg-white text-slate-500 hover:text-slate-800 hover:bg-slate-100 border border-slate-200'
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        {/* Review Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredReviews.map((testimonial) => (
            <div
              key={testimonial.id}
              className="bg-white p-6 sm:p-8 rounded-2xl border border-slate-150 shadow-xs flex flex-col justify-between"
            >
              <div>
                {/* Header info */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <img
                      src={testimonial.avatarUrl}
                      alt={testimonial.name}
                      className="w-10 h-10 rounded-full object-cover bg-slate-100 border border-slate-200"
                      referrerPolicy="no-referrer"
                    />
                    <div>
                      <h4 className="font-display font-bold text-slate-900 text-sm sm:text-base leading-tight">
                        {testimonial.name}
                      </h4>
                      <p className="text-slate-400 text-[10px] sm:text-xs">
                        {testimonial.role} &bull; {testimonial.date}
                      </p>
                    </div>
                  </div>
                  
                  {/* Rating display */}
                  <div className="flex text-yellow-400 gap-0.5">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <LucideIcon key={i} name="Star" className="fill-current text-yellow-400" size={12} />
                    ))}
                  </div>
                </div>

                {/* Treatment Badge */}
                <span className="inline-flex items-center gap-1 text-[10px] font-bold bg-brand-50 text-brand-700 px-2 py-0.5 rounded-md mb-4 border border-brand-100">
                  <LucideIcon name="CheckCircle" size={10} />
                  Verified patient for: {testimonial.treatment}
                </span>

                {/* Content */}
                <p className="text-slate-600 text-xs sm:text-sm leading-relaxed italic">
                  "{testimonial.content}"
                </p>
              </div>

              {/* Verified Trust line */}
              <div className="pt-4 mt-6 border-t border-slate-50 flex items-center justify-between text-[10px] sm:text-xs text-slate-400 font-semibold">
                <span className="flex items-center gap-1">
                  <LucideIcon name="ShieldCheck" className="text-accent-500" size={12} />
                  Verified via Google Reviews
                </span>
                <span className="text-slate-300">Ranchi Patient</span>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
