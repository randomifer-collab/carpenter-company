"use client";

import React from 'react';
import { motion, AnimatePresence } from 'motion/react';

interface PreloaderProps {
  loading: boolean;
}

export default function Preloader({ loading }: PreloaderProps) {
  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          className="fixed inset-0 bg-charcoal z-50 flex flex-col items-center justify-center p-6 text-white"
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4 }}
        >
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center space-y-6"
          >
            {/* SVG Animated Logo */}
            <div className="border-[2px] border-brand-blue-light/30 px-8 py-3.5 flex items-center justify-center tracking-[0.2em]">
              <span className="text-xl md:text-3xl font-extrabold tracking-[0.25em] text-white mr-[-0.25em]">
                CARPENTER
              </span>
            </div>
            <div className="tracking-[0.8em] mr-[-0.8em] text-[10px] md:text-xs uppercase text-white/70 font-medium">
              COMPANY
            </div>
            
            <div className="w-48 h-[1px] bg-white/10 mx-auto relative overflow-hidden mt-4">
              <motion.div 
                className="absolute top-0 left-0 h-full bg-brand-blue-light"
                initial={{ width: 0 }}
                animate={{ width: '100%' }}
                transition={{ duration: 1.2, ease: 'easeInOut' }}
              />
            </div>
            
            <span className="block text-[9px] font-mono tracking-widest text-brand-blue-light uppercase">
              DISEÑO & CONSTRUCCIÓN MODULAR PREMIUM
            </span>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}