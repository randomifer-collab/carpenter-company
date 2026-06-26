"use client";

import React from 'react';
import { Smartphone, Check, Eye } from 'lucide-react';
import { trackCTA } from '../lib/analytics';
import MagneticButton from './MagneticButton';

interface Showcase3DSectionProps {
  onQuoteClick: () => void;
}

export default function Showcase3DSection({ onQuoteClick }: Showcase3DSectionProps) {
  return (
    <section className="py-24 bg-charcoal text-white overflow-hidden relative border-b border-charcoal">
      <div className="absolute right-0 top-0 w-1/2 h-full bg-brand-blue/5 blur-3xl pointer-events-none" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          <div className="lg:col-span-5 space-y-6">
            <div className="inline-flex items-center space-x-2 bg-brand-blue/15 px-3 py-1 rounded-none border border-brand-blue/20 text-brand-blue-light">
              <Smartphone className="w-4 h-4 text-brand-blue-light" />
              <span className="text-[10px] tracking-widest uppercase font-mono font-bold">Inmersión Tecnológica</span>
            </div>
            <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight leading-tight">
              Camine su Proyecto Antes de Fabricarlo
            </h2>
            <div className="h-[2px] w-12 bg-brand-blue" />
            <p className="text-sm text-white/80 leading-relaxed font-light font-sans">
              Entendemos que tomar una decisión de interiorismo puede ser retador. Por ello, nuestro proceso integra el desarrollo de un modelado fotorrealista en 3D (Renders de alta definición) completamente libre de costos.
            </p>
            
            <ul className="space-y-3.5 text-xs font-sans text-white/70">
              <li className="flex items-start space-x-2.5">
                <div className="bg-brand-blue text-white rounded-full p-1 mt-0.5 shrink-0">
                  <Check className="w-3 h-3 stroke-[3]" />
                </div>
                <span>Visualice colores de pintura y texturas de madera de forma exacta.</span>
              </li>
              <li className="flex items-start space-x-2.5">
                <div className="bg-brand-blue text-white rounded-full p-1 mt-0.5 shrink-0">
                  <Check className="w-3 h-3 stroke-[3]" />
                </div>
                <span>Pruebe distribuciones de luces y flujos de trabajo ergonómicos.</span>
              </li>
              <li className="flex items-start space-x-2.5">
                <div className="bg-brand-blue text-white rounded-full p-1 mt-0.5 shrink-0">
                  <Check className="w-3 h-3 stroke-[3]" />
                </div>
                <span>Elimine por completo el riesgo de errores de encaje dimensional.</span>
              </li>
            </ul>

            <div className="pt-4">
              <MagneticButton 
                onClick={() => {
                  onQuoteClick();
                  trackCTA('Solicitar Render Gratuito', 'Showcase 3D');
                }}
                className="bg-white hover:bg-white/95 text-[#0F172A] font-bold text-xs tracking-widest uppercase px-6 py-3.5 shadow-md transition-colors cursor-pointer rounded-none w-full sm:w-auto text-center"
              >
                Solicitar Render Gratuito
              </MagneticButton>
            </div>
          </div>

          <div className="lg:col-span-7 relative">
            <div className="relative aspect-[16/10] overflow-hidden rounded-none border border-white/10 shadow-2xl">
              <img 
                src="/src/assets/images/walk_in_closet_1782429991402.jpg" 
                alt="Renderizado 3D de Closet" 
                className="w-full h-full object-cover pointer-events-none"
                referrerPolicy="no-referrer"
              />
              
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />
              
              {/* Render indicator label */}
              <div className="absolute left-4 bottom-4 bg-black/75 backdrop-blur-md px-3.5 py-1.5 text-[10px] font-mono tracking-widest uppercase text-brand-blue-light border border-white/10 flex items-center space-x-2">
                <Eye className="w-3.5 h-3.5 text-brand-blue animate-pulse" />
                <span>Simulación HD (Vista Showroom)</span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}