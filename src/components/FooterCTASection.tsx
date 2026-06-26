"use client";

import React from 'react';
import { motion } from 'motion/react';
import { WHATSAPP_LINK } from '../data';
import { trackCTA } from '../lib/analytics';
import MagneticButton from './MagneticButton';

interface FooterCTASectionProps {
  onQuoteClick: () => void;
}

export default function FooterCTASection({ onQuoteClick }: FooterCTASectionProps) {
  return (
    <section className="relative py-24 overflow-hidden bg-charcoal text-white text-center">
      {/* Background Image of high-end closet or kitchen */}
      <div className="absolute inset-0 z-0 opacity-20">
        <img 
          src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1920&q=80" 
          alt="Diseño Premium" 
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
      </div>
      
      <div className="absolute inset-0 bg-gradient-to-b from-charcoal/90 to-charcoal z-10" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20 space-y-8">
        <motion.div 
          className="inline-flex items-center space-x-2 bg-brand-blue/20 px-3 py-1 rounded-none text-brand-blue-light font-mono text-[10px] uppercase font-bold tracking-widest"
          animate={{ scale: [1, 1.03, 1] }}
          transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
        >
          <span>¿Comenzamos Hoy Mismo?</span>
        </motion.div>
        
        <h2 className="text-3xl md:text-5xl lg:text-6xl font-extrabold tracking-tight max-w-3xl mx-auto leading-tight">
          Haga Realidad el Espacio de sus Sueños Residenciales
        </h2>
        
        <p className="text-sm md:text-base text-white/70 max-w-lg mx-auto font-light leading-relaxed">
          Agende una cita técnica de medición láser sin costo. Reciba diseños conceptuales tridimensionales fotorrealistas y un desglose transparente de materiales europeos.
        </p>

        <div className="pt-4 flex flex-col sm:flex-row justify-center items-center gap-4">
          <MagneticButton
            onClick={() => {
              onQuoteClick();
              trackCTA('Solicitar Cotización Completa', 'Sección Final');
            }}
            className="w-full bg-white hover:bg-white/95 text-[#0F172A] font-bold text-xs tracking-widest uppercase h-[56px] px-8 shadow-lg transition-all rounded-none flex items-center justify-center cursor-pointer"
          >
            Solicitar Cotización Completa
          </MagneticButton>
          <MagneticButton
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noreferrer"
            onClick={() => trackCTA('Hablar Por WhatsApp', 'Sección Final')}
            className="w-full bg-white/10 hover:bg-white/15 border border-white/25 text-white font-bold text-xs tracking-widest uppercase h-[56px] px-8 transition-all rounded-none flex items-center justify-center text-center cursor-pointer"
          >
            Hablar Por WhatsApp
          </MagneticButton>
        </div>
      </div>
    </section>
  );
}