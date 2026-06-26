"use client";

import React from 'react';
import { Award, Palette, Layers, Wrench, HeartHandshake } from 'lucide-react';

export default function TrustBar() {
  return (
    <section className="bg-white border-y border-gray-150 py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8">
          
          <div className="flex items-center space-x-3">
            <div className="p-2.5 bg-brand-blue/10 text-brand-blue rounded-none shrink-0">
              <Award className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-charcoal">5 Años Garantía</h4>
              <span className="text-[10px] text-muted-text">Certificada por escrito</span>
            </div>
          </div>

          <div className="flex items-center space-x-3">
            <div className="p-2.5 bg-brand-blue/10 text-brand-blue rounded-none shrink-0">
              <Palette className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-charcoal">Diseño Propio 3D</h4>
              <span className="text-[10px] text-muted-text">Renders realistas gratis</span>
            </div>
          </div>

          <div className="flex items-center space-x-3">
            <div className="p-2.5 bg-brand-blue/10 text-brand-blue rounded-none shrink-0">
              <Layers className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-charcoal">Material Premium</h4>
              <span className="text-[10px] text-muted-text">MDF RH e hidrófugos</span>
            </div>
          </div>

          <div className="flex items-center space-x-3 col-span-2 md:col-span-1">
            <div className="p-2.5 bg-brand-blue/10 text-brand-blue rounded-none shrink-0">
              <Wrench className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-charcoal">Instaladores Expertos</h4>
              <span className="text-[10px] text-muted-text">Gente capacitada propia</span>
            </div>
          </div>

          <div className="flex items-center space-x-3 col-span-2 md:col-span-1 lg:col-span-1">
            <div className="p-2.5 bg-brand-blue/10 text-brand-blue rounded-none shrink-0">
              <HeartHandshake className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-charcoal">Trato Exclusivo</h4>
              <span className="text-[10px] text-muted-text">Atención uno a uno</span>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}