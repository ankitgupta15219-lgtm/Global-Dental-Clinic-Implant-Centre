import React, { useState } from 'react';
import { FAQS, CLINIC_INFO } from '../data';
import { LucideIcon } from './LucideIcon';

export const FAQ: React.FC = () => {
  const [openId, setOpenId] = useState<string | null>("faq-1");
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  const categories = ["All", "Treatments", "Appointments", "Emergency", "General"];

  const filteredFaqs = selectedCategory === "All"
    ? FAQS
    : FAQS.filter(faq => faq.category === selectedCategory);

  const toggleFaq = (id: string) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <section id="faq" className="py-20 bg-white relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-brand-600 font-bold text-xs tracking-widest uppercase bg-brand-50 px-3.5 py-1.5 rounded-full border border-brand-100">
            FAQ Guide
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-brand-950 mt-4 leading-tight">
            Frequently Asked <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-600 to-accent-600">
              Dental Questions
            </span>
          </h2>
          <p className="text-slate-500 mt-3 text-xs sm:text-sm">
            Have questions about your upcoming dentist visit? We've answered our most common patient queries below.
          </p>
        </div>

        {/* Categories filters for FAQ */}
        <div className="flex flex-wrap items-center justify-center gap-1.5 mb-8">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => {
                setSelectedCategory(cat);
                // Auto open first FAQ in the active category to prevent blank screen
                const first = FAQS.find(f => cat === "All" || f.category === cat);
                if (first) setOpenId(first.id);
              }}
              className={`px-4 py-1.5 rounded-lg text-xs font-semibold transition ${
                selectedCategory === cat
                  ? 'bg-brand-50 text-brand-700 border border-brand-200 shadow-xs'
                  : 'bg-slate-50 text-slate-500 hover:text-slate-800 border border-transparent'
              }`}
            >
              {cat === 'All' ? 'All FAQs' : `${cat}`}
            </button>
          ))}
        </div>

        {/* Accordion Questions Stack */}
        <div className="space-y-4">
          {filteredFaqs.map((faq) => {
            const isOpen = openId === faq.id;
            return (
              <div
                key={faq.id}
                className={`border rounded-2xl transition-all duration-200 ${
                  isOpen
                    ? 'border-brand-200 bg-brand-50/20 shadow-sm'
                    : 'border-slate-150 bg-white hover:bg-slate-50/50'
                }`}
              >
                {/* Question Header button */}
                <button
                  onClick={() => toggleFaq(faq.id)}
                  className="w-full flex items-center justify-between text-left p-5 sm:p-6 font-display font-bold text-slate-900 hover:text-brand-700 transition-colors focus:outline-none"
                >
                  <span className="text-sm sm:text-base pr-4">{faq.question}</span>
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center border transition-all ${
                    isOpen ? 'bg-brand-600 text-white border-brand-600' : 'bg-slate-100 text-slate-500 border-slate-200'
                  }`}>
                    <LucideIcon name={isOpen ? "ChevronUp" : "ChevronDown"} size={14} />
                  </div>
                </button>

                {/* Answer Content Panel */}
                <div
                  className={`overflow-hidden transition-all duration-300 ${
                    isOpen ? 'max-h-64 opacity-100 border-t border-slate-150' : 'max-h-0 opacity-0 pointer-events-none'
                  }`}
                >
                  <p className="p-5 sm:p-6 text-slate-600 text-xs sm:text-sm leading-relaxed bg-white rounded-b-2xl">
                    {faq.answer}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Extra contact box */}
        <div className="mt-12 bg-slate-50 p-6 rounded-2xl border border-slate-200 text-center space-y-3">
          <p className="text-slate-600 text-xs sm:text-sm font-semibold">
            Still have an unanswered question or specific concern?
          </p>
          <div className="flex flex-col sm:flex-row gap-3 items-center justify-center">
            <a
              href={`tel:${CLINIC_INFO.rawPhone}`}
              className="text-xs sm:text-sm font-bold text-brand-600 hover:text-brand-700 flex items-center gap-1"
            >
              <LucideIcon name="PhoneCall" size={12} />
              Call Specialist: {CLINIC_INFO.phone}
            </a>
            <span className="text-slate-300 hidden sm:inline">|</span>
            <a
              href={CLINIC_INFO.whatsappLink}
              target="_blank"
              rel="noreferrer"
              className="text-xs sm:text-sm font-bold text-accent-600 hover:text-accent-700 flex items-center gap-1"
            >
              <LucideIcon name="MessageSquare" size={12} />
              WhatsApp Diagnostic Support
            </a>
          </div>
        </div>

      </div>
    </section>
  );
};
