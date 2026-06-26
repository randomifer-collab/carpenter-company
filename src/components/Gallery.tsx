"use client";

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Grid, X, ZoomIn, ArrowLeft, ArrowRight } from 'lucide-react';
import { GALLERY_ITEMS } from '../data';
import { MOTION_CONFIG } from '../utils/motionConfig';

export default function Gallery() {
  const [activeFilter, setActiveFilter] = useState<string>('todas');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filters = [
    { id: 'todas', label: 'Todas' },
    { id: 'cocinas', label: 'Cocinas' },
    { id: 'closets', label: 'Closets' },
    { id: 'luxury', label: 'Luxury' },
    { id: 'minimalistas', label: 'Minimalistas' },
    { id: 'modernas', label: 'Modernas' },
  ];

  // Filter items
  const filteredItems = GALLERY_ITEMS.filter((item) => {
    if (activeFilter === 'todas') return true;
    return item.category === activeFilter;
  });

  const openLightbox = (id: string) => {
    const index = GALLERY_ITEMS.findIndex((item) => item.id === id);
    if (index !== -1) {
      setLightboxIndex(index);
    }
  };

  const closeLightbox = () => {
    setLightboxIndex(null);
  };

  const showPrevImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (lightboxIndex !== null) {
      setLightboxIndex((prev) => (prev === null ? null : prev === 0 ? GALLERY_ITEMS.length - 1 : prev - 1));
    }
  };

  const showNextImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (lightboxIndex !== null) {
      setLightboxIndex((prev) => (prev === null ? null : prev === GALLERY_ITEMS.length - 1 ? 0 : prev + 1));
    }
  };

  const currentItem = lightboxIndex !== null ? GALLERY_ITEMS[lightboxIndex] : null;

  return (
    <div className="w-full font-sans">
      {/* Grid title */}
      <div className="text-center mb-10 max-w-2xl mx-auto">
        <div className="inline-flex items-center space-x-2 bg-[#6F9EB8]/10 px-4 py-1.5 rounded-[14px] mb-3 text-[#6F9EB8]">
          <Grid className="w-4 h-4" />
          <span className="text-[10px] tracking-widest uppercase font-semibold font-sans">Portafolio Premium</span>
        </div>
        <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-[#213B54] mb-4 font-sans">
          Nuestras Creaciones Finalizadas
        </h2>
        <p className="text-sm text-[#34344F]/80 font-light leading-relaxed font-sans">
          Explore proyectos completados en las residencias más exclusivas. Soluciones modulares donde la sobriedad arquitectónica se funde con la utilidad diaria.
        </p>
      </div>

      {/* Elegant Filter Slide buttons */}
      <div className="flex flex-wrap items-center justify-center gap-2 mb-12 max-w-3xl mx-auto">
        {filters.map((filter) => (
          <button
            key={filter.id}
            onClick={() => setActiveFilter(filter.id)}
            className={`px-5 py-2.5 text-xs uppercase tracking-widest font-bold rounded-[14px] cursor-pointer transition-all duration-300 ${
              activeFilter === filter.id
                ? 'bg-[#538AEE] text-white shadow-md'
                : 'bg-white border border-[#CACACB]/50 text-[#34344F] hover:border-[#6F9EB8]'
            }`}
          >
            {filter.label}
          </button>
        ))}
      </div>

      {/* Masonry / Custom Responsive Grid */}
      <motion.div 
        layout
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        <AnimatePresence mode="popLayout">
          {filteredItems.map((item) => (
            <motion.div
              key={item.id}
              layout
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.4 }}
              className={`group relative overflow-hidden bg-white shadow-sm border border-[#CACACB]/40 rounded-[14px] cursor-pointer ${
                item.size === 'large' ? 'sm:col-span-2 lg:col-span-2' : ''
              }`}
              onClick={() => openLightbox(item.id)}
            >
              {/* Aspect Ratio Container */}
              <div className={`relative w-full ${
                item.size === 'large' ? 'aspect-[16/10]' : 'aspect-square'
              } overflow-hidden bg-slate-50`}>
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 pointer-events-none"
                  referrerPolicy="no-referrer"
                />

                {/* Overlaid Info glassmorphism */}
                <div className="absolute inset-0 bg-[#213B54]/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                  <div className="bg-[#213B54]/85 backdrop-blur-md border border-white/25 p-4 rounded-[14px] transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                    <span className="text-[10px] font-mono tracking-widest text-[#6F9EB8] uppercase font-bold">
                      {item.category}
                    </span>
                    <h4 className="text-white text-base font-bold tracking-tight mt-1 flex items-center justify-between">
                      <span>{item.title}</span>
                      <ZoomIn className="w-4 h-4 text-[#6F9EB8]" />
                    </h4>
                    <p className="text-white/80 text-xs mt-1.5 leading-relaxed font-light font-sans truncate">
                      {item.description}
                    </p>
                  </div>
                </div>

                <div className="absolute top-4 left-4 bg-[#213B54]/80 text-white text-[9px] font-mono tracking-wider uppercase px-2.5 py-1 rounded-[14px] border border-white/10">
                  {item.category}
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {currentItem && (
          <motion.div
            className="fixed inset-0 z-60 bg-[#213B54]/95 backdrop-blur-md flex items-center justify-center p-4 md:p-12"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeLightbox}
          >
            {/* Close Button top-right */}
            <button
              onClick={closeLightbox}
              className="absolute top-6 right-6 p-2 text-white/70 hover:text-white bg-white/10 hover:bg-white/20 rounded-full cursor-pointer z-50 transition-colors"
              aria-label="Cerrar"
            >
              <X className="w-6 h-6" />
            </button>

            {/* Left Navigate */}
            <button
              onClick={showPrevImage}
              className="absolute left-4 md:left-8 p-3 text-white/70 hover:text-white bg-white/5 hover:bg-white/10 rounded-full cursor-pointer z-50 transition-colors"
              aria-label="Anterior"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>

            {/* Main Lightbox Content Card */}
            <motion.div
              className="relative max-w-5xl w-full bg-[#213B54] border border-white/10 shadow-2xl overflow-hidden flex flex-col md:flex-row rounded-[14px]"
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              transition={{ type: "spring", ...MOTION_CONFIG.springs.modal }}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Image side */}
              <div className="flex-1 max-h-[50vh] md:max-h-[75vh] bg-[#000]/40 flex items-center justify-center overflow-hidden">
                <img
                  src={currentItem.image}
                  alt={currentItem.title}
                  className="w-full h-full object-cover md:object-contain"
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Data panel side */}
              <div className="w-full md:w-80 p-6 md:p-8 flex flex-col justify-between text-white border-t md:border-t-0 md:border-l border-white/10">
                <div>
                  <span className="text-[10px] font-mono tracking-widest text-[#6F9EB8] uppercase font-bold block mb-2">
                    Proyecto {currentItem.category}
                  </span>
                  <h3 className="text-xl font-bold tracking-tight mb-4 font-sans">
                    {currentItem.title}
                  </h3>
                  <div className="h-[2px] w-12 bg-[#6F9EB8] mb-4" />
                  <p className="text-sm text-white/70 leading-relaxed font-light mb-6">
                    {currentItem.description}
                  </p>

                  <div className="space-y-3 font-sans text-xs">
                    <div className="flex justify-between border-b border-white/5 pb-2">
                      <span className="text-white/40">Garantía:</span>
                      <span className="font-medium text-[#58DB98]">5 Años Certificada</span>
                    </div>
                    <div className="flex justify-between border-b border-white/5 pb-2">
                      <span className="text-white/40">Fabricación:</span>
                      <span className="font-medium">CNC de Precisión Alemana</span>
                    </div>
                    <div className="flex justify-between border-b border-white/5 pb-2">
                      <span className="text-white/40">Herraje Base:</span>
                      <span className="font-medium">Soft Close Blum®</span>
                    </div>
                  </div>
                </div>

                <div className="mt-8">
                  <p className="text-[10px] font-mono text-white/40 tracking-wider mb-3">¿Desea cotizar un diseño similar?</p>
                  <a
                    href={`https://wa.me/18293429551?text=Hola%20Carpenter%20Company,%20me%20interes%C3%B3%20el%20proyecto%20"${encodeURIComponent(currentItem.title)}"%20de%20su%20galer%C3%ADa.`}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-center h-[56px] text-center bg-[#6F9EB8] hover:bg-[#6F9EB8]/90 text-white text-xs tracking-widest font-bold uppercase rounded-[14px] transition-colors cursor-pointer"
                  >
                    Cotizar este Estilo
                  </a>
                </div>
              </div>
            </motion.div>

            {/* Right Navigate */}
            <button
              onClick={showNextImage}
              className="absolute right-4 md:right-8 p-3 text-white/70 hover:text-white bg-white/5 hover:bg-white/10 rounded-full cursor-pointer z-50 transition-colors"
              aria-label="Siguiente"
            >
              <ArrowRight className="w-5 h-5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}