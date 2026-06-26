"use client";

import React from 'react';
import { STATISTICS } from '../data';

export default function StatisticsSection() {
  return (
    <section className="py-20 bg-charcoal text-white border-b border-charcoal relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12 divide-y divide-white/5 lg:divide-y-0 lg:divide-x lg:divide-white/10">
          {STATISTICS.map((st, idx) => (
            <div key={idx} className="text-center pt-8 lg:pt-0 lg:px-6 flex flex-col justify-center items-center">
              <span className="block text-4xl md:text-5xl lg:text-6xl font-mono font-bold tracking-tight text-brand-blue-light">
                {st.value}
              </span>
              <span className="block text-xs uppercase font-bold tracking-widest text-white mt-3 mb-1 font-mono">
                {st.label}
              </span>
              <p className="text-[10px] text-white/50 max-w-xs font-light">
                {st.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}