import React from 'react';
import { STATS } from '../data';
import { LucideIcon } from './LucideIcon';

export const Stats: React.FC = () => {
  return (
    <section className="bg-brand-950 py-12 text-white relative overflow-hidden border-y border-brand-900">
      {/* Pattern background */}
      <div className="absolute inset-0 bg-[radial-gradient(#38a9f8_1px,transparent_1px)] [background-size:24px_24px] opacity-10 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {STATS.map((stat) => (
            <div
              key={stat.id}
              className="text-center space-y-2 border-r last:border-r-0 border-brand-800/40 p-4 last:border-0"
            >
              <div className="mx-auto w-10 h-10 rounded-xl bg-brand-900/80 text-brand-400 flex items-center justify-center mb-3">
                <LucideIcon name={stat.iconName} size={20} />
              </div>
              
              <div className="font-display font-black text-3xl sm:text-4xl text-transparent bg-clip-text bg-gradient-to-b from-white to-brand-100">
                {stat.value}
              </div>
              
              <div className="font-display font-bold text-xs sm:text-sm text-brand-300">
                {stat.label}
              </div>
              
              <div className="text-[10px] sm:text-xs text-brand-400/80 max-w-xs mx-auto leading-tight">
                {stat.description}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
