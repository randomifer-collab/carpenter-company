"use client";

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { HelpCircle, ChevronDown } from 'lucide-react';
import { FAQS } from '../data';
import { MOTION_CONFIG } from '../utils/motionConfig';

export default function FAQ() {
  const [openId, setOpenId] = useState<string | null>('f1'); // Open first by default

  const toggleFAQ = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <div className="w-full max-w-3xl mx-auto font-sans">
      {/* Title */}
      <div className="text-center mb-12">
        <div className="inline-flex items-center space-x-2 bg-[#6F9EB8]/10 px-4 py-1.5 rounded-[14px] mb-3 text-[#6F9EB8]">
          <HelpCircle className="w-4 h-4" />
          <span className="text-[10px] tracking-widest uppercase font-semibold font-sans">Resolviendo Dudas</span>
        </div>
        <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-[#213B54] mb-4 font-sans">
          Preguntas Frecuentes
        </h2>
        <p className="text-sm text-[#34344F]/80 font-light leading-relaxed font-sans max-w-xl mx-auto">
          Conozca todos los detalles sobre metodologías de ensamble, materias primas, esquemas de pago y cobertura de seguros residenciales.
        </p>
      </div>

      {/* Accordion List */}
      <div className="space-y-4">
        {FAQS.map((faq) => {
          const isOpen = openId === faq.id;

          return (
            <div 
              key={faq.id} 
              className="bg-white border border-[#CACACB]/40 rounded-[14px] shadow-sm hover:shadow-md transition-all duration-300 overflow-hidden"
            >
              <button
                onClick={() => toggleFAQ(faq.id)}
                className="w-full flex items-center justify-between p-5 text-left font-bold text-[#213B54] text-sm md:text-base cursor-pointer hover:bg-[#CACADE]/10 focus:outline-none transition-colors"
              >
                <span className="pr-4 leading-snug font-sans">{faq.question}</span>
                <motion.div
                  animate={{ rotate: isOpen ? 180 : 0 }}
                  transition={{ duration: MOTION_CONFIG.durations.fast, ease: MOTION_CONFIG.easings.smooth }}
                >
                  <ChevronDown className={`w-5 h-5 shrink-0 ${isOpen ? 'text-[#538AEE]' : 'text-[#34344F]/50'}`} />
                </motion.div>
              </button>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: MOTION_CONFIG.durations.fast, ease: 'easeInOut' }}
                  >
                    <div className="p-5 pt-0 border-t border-[#CACACB]/20 text-xs md:text-sm text-[#34344F]/80 leading-relaxed font-light font-sans">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </div>
  );
}