"use client";

import React from 'react';
import { motion } from 'motion/react';
import { Sparkles } from 'lucide-react';
import { trackCTA } from '../lib/analytics';

interface HeroSectionProps {
  onQuoteClick: () => void;
}

export default function HeroSection({ onQuoteClick }: HeroSectionProps) {
  return (
    <section id="inicio" className="relative min-h-screen flex items-center pt-24 pb-16 overflow-hidden bg-charcoal">
      {/* Background Image of custom luxury kitchen */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-r from-charcoal via-charcoal/80 to-transparent z-10" />
        <img 
          src="/src/assets/images/kitchen_hero_1782429963344.jpg" 
          alt="Cocina Modular Premium" 
          className="w-full h-full object-cover object-center pointer-events-none opacity-85 select-none"
          referrerPolicy="no-referrer"
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20 w-full">
        <div className="max-w-3xl space-y-8">
          
          {/* Floating Intro Badge */}
          <motion.div 
            className="inline-flex items-center space-x-2 bg-white/5 border border-white/10 px-3.5 py-1.5 backdrop-blur-md rounded-none text-brand-blue-light"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Sparkles className="w-4 h-4 text-brand-blue-light animate-pulse" />
            <span className="text-[10px] md:text-xs tracking-[0.2em] uppercase font-mono font-bold">
              Carpintería Residencial de Alta Gama
            </span>
          </motion.div>

          {/* Main Heading title */}
          <div className="space-y-4">
            <motion.h1 
              className="text-4xl sm:text-5xl lg:text-7xl font-extrabold text-white tracking-tight leading-[1.1] font-sans"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
            >
              Transformamos espacios comunes en <span className="text-brand-blue-light underline decoration-brand-blue/50 underline-offset-8">cocinas extraordinarias</span>.
            </motion.h1>
            
            <motion.p 
              className="text-sm sm:text-base md:text-lg text-white/80 font-light font-sans max-w-xl leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.25 }}
            >
              Diseño modular de patente europea y herrajes importados. Creamos mobiliario inteligente, closets a medida y remodelaciones de lujo que redefinen su calidad de vida.
            </motion.p>
          </div>

          {/* Action Buttons */}
          <motion.div 
            className="flex flex-wrap items-center gap-4 pt-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <button
              onClick={() => {
                onQuoteClick();
                trackCTA('Solicitar Cotización', 'Hero Principal');
              }}
              className="bg-white hover:bg-white/95 text-[#0F172A] font-bold text-xs tracking-widest uppercase px-8 py-4 shadow-lg transition-all rounded-none hover:translate-y-[-2px] cursor-pointer"
            >
              Solicitar Cotización
            </button>
            <button
              onClick={() => {
                const el = document.getElementById('proyectos');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
                trackCTA('Ver Proyectos', 'Hero Secundario');
              }}
              className="bg-white/10 hover:bg-white/15 border border-white/20 text-white font-bold text-xs tracking-widest uppercase px-8 py-4 transition-all rounded-none hover:translate-y-[-2px] cursor-pointer"
            >
              Ver Proyectos
            </button>
          </motion.div>

          {/* Indicators / statistics badges inside Hero */}
          <motion.div 
            className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-12 border-t border-white/10 max-w-2xl"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.55 }}
          >
            <div className="space-y-1">
              <span className="block text-2xl font-bold font-mono text-brand-blue-light">+500</span>
              <span className="block text-[10px] tracking-wider text-white/50 uppercase font-mono">Proyectos Entregados</span>
            </div>
            <div className="space-y-1">
              <span className="block text-2xl font-bold font-mono text-brand-blue-light">10 Años</span>
              <span className="block text-[10px] tracking-wider text-white/50 uppercase font-mono">De Trayectoria</span>
            </div>
            <div className="space-y-1">
              <span className="block text-2xl font-bold font-mono text-brand-blue-light">100%</span>
              <span className="block text-[10px] tracking-wider text-white/50 uppercase font-mono">Personalizable</span>
            </div>
            <div className="space-y-1">
              <span className="block text-2xl font-bold font-mono text-brand-blue-light">98%</span>
              <span className="block text-[10px] tracking-wider text-white/50 uppercase font-mono">Satisfacción</span>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}