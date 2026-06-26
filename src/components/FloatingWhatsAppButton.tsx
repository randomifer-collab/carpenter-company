"use client";

import React from 'react';
import { motion } from 'motion/react';
import { WHATSAPP_LINK } from '../data';
import { trackCTA } from '../lib/analytics';

export default function FloatingWhatsAppButton() {
  return (
    <div className="fixed bottom-6 right-6 z-40">
      <motion.a
        href={WHATSAPP_LINK}
        target="_blank"
        rel="noreferrer"
        onClick={() => trackCTA('WhatsApp Flotante', 'Pantalla Completa')}
        className="flex items-center justify-center w-14 h-14 bg-[#25D366] hover:bg-[#20ba5a] text-white rounded-full shadow-2xl relative group cursor-pointer transition-transform"
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.95 }}
      >
        {/* Pulsing visual outer ring */}
        <span className="absolute inset-0 rounded-full bg-[#25D366]/40 animate-ping" />
        
        <svg 
          className="w-7 h-7 fill-current" 
          viewBox="0 0 24 24"
        >
          <path d="M12.012 2c-5.506 0-9.988 4.482-9.988 9.988 0 1.76.458 3.41 1.258 4.86L2 22l5.316-1.396a9.937 9.937 0 004.696 1.18c5.506 0 9.988-4.482 9.988-9.988S17.518 2 12.012 2zm6.262 14.156c-.258.73-1.498 1.41-2.062 1.464-.564.054-1.128.272-3.626-.724-3.136-1.252-5.114-4.42-5.272-4.63-.158-.21-1.282-1.706-1.282-3.256 0-1.55.81-2.312 1.1-.258s.516.326.69.326.35-.008.5-.008c.158 0 .37-.058.564.412.194.47.666 1.624.724 1.74.058.118.098.254.018.412-.078.158-.118.254-.236.39-.118.136-.254.306-.364.412-.118.118-.242.248-.104.488.138.24 1.34 2.21 2.87 3.57.81.714 1.5.952 1.714 1.062.214.11.442.096.61-.1.17-.194.722-.84.912-1.128.19-.288.384-.242.646-.148.262.096 1.666.786 1.954.928.288.142.482.214.55.334.068.12.068.694-.19 1.424z" />
        </svg>

        {/* Hover Tooltip label */}
        <span className="absolute right-16 top-1/2 -translate-y-1/2 bg-charcoal text-white text-[10px] tracking-widest uppercase py-1.5 px-3 whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none rounded-none border border-white/10 shadow-lg font-mono">
          WhatsApp Activo
        </span>
      </motion.a>
    </div>
  );
}