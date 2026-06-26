"use client";

import React, { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useMotionValueEvent } from 'motion/react';
import { Sparkles } from 'lucide-react';
import { trackCTA } from '../lib/analytics';

// CONSTANTE DE SENSIBILIDAD:
// Menor número = secuencia más rápida (menos scroll requerido)
// Mayor número = secuencia más lenta (más scroll requerido)
const FRAME_SCROLL_SENSITIVITY = 4; 

interface HeroSectionProps {
  onQuoteClick: () => void;
}

export default function HeroSection({ onQuoteClick }: HeroSectionProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  
  // State for frames
  const [frameImages, setFrameImages] = useState<HTMLImageElement[]>([]);
  const [totalFrames, setTotalFrames] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  
  // Current frame index
  const currentFrameRef = useRef(0);
  
  // Load frames using import.meta.glob (Vite feature)
  useEffect(() => {
    // Import all JPG files from the video carpenter frames directory in the root
    const modules = import.meta.glob('../../video carpenter frames/*.jpg', { eager: true });
    
    // Convert to array and sort by frame number
    const framesArray: { src: string; frameNumber: number }[] = Object.entries(modules).map(([path, module]: [string, any]) => {
      // Extract frame number from path like "../../video carpenter frames/frame_001.jpg"
      const match = path.match(/frame_(\d+)\.jpg$/);
      const frameNumber = match ? parseInt(match[1], 10) : 0;
      return { src: module.default, frameNumber };
    });
    
    // Sort by frame number ascending
    framesArray.sort((a, b) => a.frameNumber - b.frameNumber);
    
    if (framesArray.length === 0) {
      console.warn('No frames found in video carpenter frames/');
      setIsLoading(false);
      return;
    }
    
    // Preload images
    const images: HTMLImageElement[] = [];
    let loadedCount = 0;
    const total = framesArray.length;
    
    framesArray.forEach(({ src, frameNumber }) => {
      const img = new Image();
      img.src = src;
      img.onload = () => {
        // Ensure we have an array slot for this frame number (1-based index)
        while (images.length < frameNumber) {
          images.push(null as any); // placeholder
        }
        images[frameNumber - 1] = img; // store at index (frameNumber-1)
        loadedCount++;
        if (loadedCount === total) {
          // All images loaded
          const cleanImages = images.filter(Boolean) as HTMLImageElement[];
          setFrameImages(cleanImages);
          setTotalFrames(cleanImages.length);
          setIsLoading(false);
        }
      };
      img.onerror = (error) => {
        console.error(`Failed to load frame ${frameNumber}:`, error);
        loadedCount++;
        if (loadedCount === total) {
          const cleanImages = images.filter(Boolean) as HTMLImageElement[];
          setFrameImages(cleanImages);
          setTotalFrames(cleanImages.length);
          setIsLoading(false);
        }
      };
    });
  }, []);
  
  // Function to draw a specific frame on canvas
  const drawFrame = (frameIndex: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    
    const img = frameImages[frameIndex];
    if (!img) return;

    const rect = canvas.getBoundingClientRect();
    canvas.width = rect.width * window.devicePixelRatio;
    canvas.height = rect.height * window.devicePixelRatio;

    const canvasWidth = canvas.width;
    const canvasHeight = canvas.height;
    const imgWidth = img.width;
    const imgHeight = img.height;

    // Scale image to cover canvas while maintaining aspect ratio
    const r = Math.max(canvasWidth / imgWidth, canvasHeight / imgHeight);
    const nw = imgWidth * r;
    const nh = imgHeight * r;
    const cx = (canvasWidth - nw) / 2;
    const cy = (canvasHeight - nh) / 2;

    ctx.clearRect(0, 0, canvasWidth, canvasHeight);
    ctx.drawImage(img, cx, cy, nw, nh);
  };

  // Draw the first frame immediately when loaded
  useEffect(() => {
    if (!isLoading && frameImages.length > 0) {
      const timer = setTimeout(() => {
        drawFrame(0);
      }, 50);
      return () => clearTimeout(timer);
    }
  }, [isLoading, frameImages]);

  // Handle window resizing
  useEffect(() => {
    const handleResize = () => {
      const currentFrame = currentFrameRef.current;
      if (currentFrame >= 0 && currentFrame < frameImages.length) {
        drawFrame(currentFrame);
      }
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [frameImages]);

  // Handle scroll progress and update frame
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    if (totalFrames === 0) return;
    
    // Calculate frame index based on scroll progress (0 to 1)
    const frameIndex = Math.min(
      totalFrames - 1,
      Math.max(0, Math.floor(latest * (totalFrames - 1)))
    );

    if (frameIndex !== currentFrameRef.current) {
      currentFrameRef.current = frameIndex;
      drawFrame(frameIndex);
    }
  });

  // Show loading state while frames are being loaded
  if (isLoading) {
    return (
      <div ref={containerRef} className="relative w-full" style={{ height: '100vh' }}>
        <section className="sticky top-0 h-screen w-full flex items-center justify-center bg-charcoal z-10">
          <div className="text-white text-xl">Cargando secuencia...</div>
        </section>
      </div>
    );
  }

  // Calculate dynamic scroll distance based on total frames and sensitivity, clamped for optimal UX
  const scrollDistance = Math.min(Math.max(totalFrames * FRAME_SCROLL_SENSITIVITY, 700), 1400);

  return (
    <div id="inicio" ref={containerRef} className="relative w-full scroll-mt-[90px]" style={{ height: `calc(100vh + ${scrollDistance}px)` }}>
      {/* Sticky Container to Pin the Hero Section */}
      <section className="sticky top-0 h-screen w-full flex items-center overflow-hidden bg-charcoal z-10">
        
        {/* Canvas Background */}
        <canvas 
          ref={canvasRef} 
          className="absolute inset-0 w-full h-full object-cover pointer-events-none z-0"
        />

        {/* Gradient Overlay for Text Legibility */}
        <div className="absolute inset-0 bg-gradient-to-r from-charcoal via-charcoal/80 to-transparent z-10 pointer-events-none" />

        {/* Hero Content */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20 w-full pt-24 pb-12 md:pt-28 md:pb-16">
          <div className="max-w-3xl space-y-4 sm:space-y-6 lg:space-y-8">
            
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
            <div className="space-y-3 md:space-y-4">
              <motion.h1 
                className="text-3xl sm:text-5xl lg:text-7xl font-extrabold text-white tracking-tight leading-[1.1] font-sans"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.1 }}
              >
                Transformamos espacios comunes en <span className="text-brand-blue-light underline decoration-brand-blue/50 underline-offset-8">cocinas extraordinarias</span>.
              </motion.h1>
              
              <motion.p 
                className="text-xs sm:text-base md:text-lg text-white/80 font-light font-sans max-w-xl leading-relaxed"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.25 }}
              >
                Diseño modular de patente europea y herrajes importados. Creamos mobiliario inteligente, closets a medida y remodelaciones de lujo que redefinen su calidad de vida.
              </motion.p>
            </div>

            {/* Action Buttons */}
            <motion.div 
              className="flex flex-wrap items-center gap-3 sm:gap-4 pt-2"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              <button
                onClick={() => {
                  onQuoteClick();
                  trackCTA('Solicitar Cotización', 'Hero Principal');
                }}
                className="bg-white hover:bg-white/95 text-[#0F172A] font-bold text-xs tracking-widest uppercase px-6 sm:px-8 py-3 sm:py-4 shadow-lg transition-all rounded-none hover:translate-y-[-2px] cursor-pointer"
              >
                Solicitar Cotización
              </button>
              <button
                onClick={() => {
                  const el = document.getElementById('proyectos');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                  trackCTA('Ver Proyectos', 'Hero Secundario');
                }}
                className="bg-white/10 hover:bg-white/15 border border-white/20 text-white font-bold text-xs tracking-widest uppercase px-6 sm:px-8 py-3 sm:py-4 transition-all rounded-none hover:translate-y-[-2px] cursor-pointer"
              >
                Ver Proyectos
              </button>
            </motion.div>

            {/* Indicators / statistics badges inside Hero */}
            <motion.div 
              className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-6 md:pt-8 lg:pt-12 border-t border-white/10 max-w-2xl"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.55 }}
            >
              <div className="space-y-0.5 md:space-y-1">
                <span className="block text-xl md:text-2xl font-bold font-mono text-brand-blue-light">+500</span>
                <span className="block text-[9px] md:text-[10px] tracking-wider text-white/50 uppercase font-mono">Proyectos Entregados</span>
              </div>
              <div className="space-y-0.5 md:space-y-1">
                <span className="block text-xl md:text-2xl font-bold font-mono text-brand-blue-light">10 Años</span>
                <span className="block text-[9px] md:text-[10px] tracking-wider text-white/50 uppercase font-mono">De Trayectoria</span>
              </div>
              <div className="space-y-0.5 md:space-y-1">
                <span className="block text-xl md:text-2xl font-bold font-mono text-brand-blue-light">100%</span>
                <span className="block text-[9px] md:text-[10px] tracking-wider text-white/50 uppercase font-mono">Personalizable</span>
              </div>
              <div className="space-y-0.5 md:space-y-1">
                <span className="block text-xl md:text-2xl font-bold font-mono text-brand-blue-light">98%</span>
                <span className="block text-[9px] md:text-[10px] tracking-wider text-white/50 uppercase font-mono">Satisfacción</span>
              </div>
            </motion.div>

          </div>
        </div>
      </section>
    </div>
  );
}