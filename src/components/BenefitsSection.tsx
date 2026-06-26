"use client";

import React from 'react';
import { motion } from 'motion/react';
import { Award } from 'lucide-react';
import { BENEFITS } from '../data';

export default function BenefitsSection() {
  return (
    <section className="py-24 bg-soft-gray border-b border-gray-150">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-16 max-w-2xl mx-auto">
          <div className="inline-flex items-center space-x-2 bg-brand-blue/10 px-3 py-1 rounded-full mb-3 text-brand-blue">
            <Award className="w-3.5 h-3.5" />
            <span className="text-[10px] tracking-widest uppercase font-mono font-semibold">Garantía de Satisfacción</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-charcoal mb-4">
            ¿Por Qué Elegir Carpenter Company?
          </h2>
          <p className="text-sm text-muted-text">
            Ofrecemos una propuesta técnica y comercial integrada. Más de una década creando estructuras duraderas en los principales polos urbanos.
          </p>
        </div>

        {/* Grid bento layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {BENEFITS.map((ben, idx) => (
            <motion.div
              key={ben.id}
              className="bg-white p-6 md:p-8 border border-gray-200 flex flex-col justify-between"
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.5, delay: idx * 0.05 }}
            >
              <div className="space-y-4">
                {/* Abstract icon and layout */}
                <div className="w-10 h-10 bg-brand-blue/10 border border-brand-blue/20 flex items-center justify-center text-brand-blue rounded-none">
                  <Award className="w-5 h-5" />
                </div>
                <h3 className="text-base font-bold text-charcoal tracking-tight">{ben.title}</h3>
                <p className="text-xs text-muted-text font-light font-sans leading-relaxed">
                  {ben.description}
                </p>
              </div>

              <div className="pt-6 mt-4 border-t border-gray-100 flex justify-between items-center text-[9px] font-mono text-muted-text">
                <span>Carpenter Co.</span>
                <span>100% Certificado</span>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}