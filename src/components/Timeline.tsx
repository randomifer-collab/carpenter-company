import React from 'react';
import { motion } from 'motion/react';
import { Route, CheckCircle, Clock, Award } from 'lucide-react';
import { PROCESS_STEPS } from '../data';
import { MOTION_CONFIG } from '../utils/motionConfig';

export default function Timeline() {
  return (
    <div className="w-full font-sans">
      {/* Title */}
      <div className="text-center mb-16 max-w-2xl mx-auto">
        <div className="inline-flex items-center space-x-2 bg-[#6F9EB8]/10 px-4 py-1.5 rounded-[14px] mb-3 text-[#6F9EB8]">
          <Route className="w-4 h-4" />
          <span className="text-[10px] tracking-widest uppercase font-semibold font-sans">Flujo de Trabajo</span>
        </div>
        <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-[#213B54] mb-4 font-sans">
          Nuestra Ruta Hacia la Perfección
        </h2>
        <p className="text-sm text-[#34344F]/80 font-light leading-relaxed font-sans">
          Establecemos una planificación rigurosa y transparente desde el primer contacto digital hasta los ajustes finos de entrega, garantizando puntualidad absoluta.
        </p>
      </div>

      {/* Vertical Timeline Structure */}
      <div className="relative max-w-5xl mx-auto">
        
        {/* Central Vertical Connector Line (Desktop Only) with dynamic clip-path reveal */}
        <motion.div 
          className="absolute left-4 md:left-1/2 top-0 bottom-0 w-[1.5px] bg-[#CACACB]/40 -translate-x-1/2 z-0"
          initial={{ scaleY: 0 }}
          whileInView={{ scaleY: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          style={{ originY: 0 }}
          transition={{ duration: 1.5, ease: MOTION_CONFIG.easings.luxury }}
        />

        {/* Timeline items */}
        <div className="space-y-12 relative z-10">
          {PROCESS_STEPS.map((step, index) => {
            const isEven = index % 2 === 0;

            return (
              <motion.div
                key={step.stepNumber}
                className={`flex flex-col md:flex-row items-stretch ${
                  isEven ? 'md:flex-row-reverse' : ''
                }`}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: MOTION_CONFIG.durations.medium, ease: MOTION_CONFIG.easings.luxury, delay: index * 0.05 }}
              >
                {/* Spacer / Alternating Balance Column (Desktop Only) */}
                <div className="hidden md:block md:w-1/2" />

                {/* Core Connector Dot in the Middle */}
                <div className="absolute left-4 md:left-1/2 -translate-x-1/2 flex items-center justify-center">
                  <motion.div 
                    className="w-8 h-8 rounded-full bg-white border-2 border-[#6F9EB8] flex items-center justify-center shadow-md z-20"
                    whileHover={{ scale: 1.15, borderColor: '#538AEE' }}
                    transition={{ type: "spring", ...MOTION_CONFIG.springs.hover }}
                  >
                    <span className="text-[10px] font-bold text-[#213B54] font-sans">
                      {step.stepNumber}
                    </span>
                  </motion.div>
                </div>

                {/* Card Container Column with elegant tilt on hover */}
                <div className="pl-10 md:pl-0 md:w-1/2 md:px-12 flex flex-col justify-center">
                  <motion.div 
                    className="bg-white p-6 md:p-8 shadow-sm border border-[#CACACB]/40 rounded-[14px] relative transition-all"
                    whileHover={{ 
                      y: -4, 
                      scale: 1.01,
                      boxShadow: "0 15px 30px rgba(33, 59, 84, 0.08)"
                    }}
                    transition={{ type: "spring", ...MOTION_CONFIG.springs.hover }}
                  >
                    
                    {/* Step tag and duration */}
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                      <span className="text-[10px] font-mono tracking-widest uppercase text-[#6F9EB8] font-bold">
                        Paso {step.stepNumber}
                      </span>
                      <span className="inline-flex items-center space-x-1 bg-[#CACADE]/20 px-2.5 py-1 text-[10px] font-semibold text-[#34344F]/80 rounded-[14px]">
                        <Clock className="w-3 h-3 text-[#6F9EB8] shrink-0" />
                        <span>{step.duration}</span>
                      </span>
                    </div>

                    {/* Title */}
                    <h3 className="text-lg font-bold tracking-tight text-[#213B54] mb-3 font-sans">
                      {step.title}
                    </h3>

                    {/* Description */}
                    <p className="text-xs text-[#34344F]/80 leading-relaxed font-light mb-4 font-sans">
                      {step.description}
                    </p>

                    {/* Meticulous Sub-details checklists */}
                    <div className="space-y-2 pt-3 border-t border-[#CACACB]/20">
                      {step.details.map((detail, idx) => (
                        <div key={idx} className="flex items-start space-x-2 text-[10px] text-[#34344F]/80 font-sans">
                          <CheckCircle className="w-3.5 h-3.5 text-[#58DB98] shrink-0 mt-0.5" />
                          <span className="font-sans font-light">{detail}</span>
                        </div>
                      ))}
                    </div>

                  </motion.div>
                </div>

              </motion.div>
            );
          })}
        </div>

      </div>

      {/* Bottom assurance panel */}
      <motion.div 
        className="max-w-xl mx-auto text-center mt-12 bg-white p-5 border border-[#CACACB]/40 rounded-[14px] flex items-center justify-center space-x-3 shadow-sm"
        whileHover={{ y: -2 }}
        transition={{ type: "spring", ...MOTION_CONFIG.springs.hover }}
      >
        <Award className="w-5 h-5 text-[#58DB98] shrink-0" />
        <span className="text-[11px] tracking-wide text-[#213B54] font-semibold font-sans">
          Garantizamos contractualmente las fechas de entrega pactadas bajo cláusula de indemnización.
        </span>
      </motion.div>
    </div>
  );
}