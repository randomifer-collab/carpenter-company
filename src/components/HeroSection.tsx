"use client";

import React, { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useMotionValueEvent } from 'motion/react';
import { Sparkles } from 'lucide-react';
import { trackCTA } from '../lib/analytics';
import { MOTION_CONFIG } from '../utils/motionConfig';
import MagneticButton from './MagneticButton';
import AnimatedCounter from './AnimatedCounter';

const FRAME_SCROLL_SENSITIVITY = 4; 

interface HeroSectionProps {
  onQuoteClick: () => void;
}

export default function HeroSection({ onQuoteClick }: HeroSectionProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  
  const [frameImages, setFrameImages] = useState<HTMLImageElement[]>([]);
  const [totalFrames, setTotalFrames] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  
  const currentFrameRef = useRef(0);
  
  useEffect(() => {
    try {
      const modules = import.meta.glob('../../video carpenter frames/*.jpg', { eager: true });
      const framesArray: { src: string; frameNumber: number }[] = Object.entries(modules).map(([path, module]: [string, any]) => {
        const match = path.match(/frame_(\d+)\.jpg$/);
        const frameNumber = match ? parseInt(match[1], 10) : 0;
        return { src: module.default, frameNumber };
      });
      
      framesArray.sort((a, b) => a.frameNumber - b.frameNumber);
      
      if (framesArray.length === 0) {
        setIsLoading(false);
        return;
      }
      
      const images: HTMLImageElement[] = [];
      let loadedCount = 0;
      const total = framesArray.length;
      
      framesArray.forEach(({ src, frameNumber }) => {
        const img = new Image();
        img.src = src;
        img.onload = () => {
          while (images.length < frameNumber) images.push(null as any);
          images[frameNumber - 1] = img;
          loadedCount++;
          if (loadedCount === total) {
            const cleanImages = images.filter(Boolean) as HTMLImageElement[];
            setFrameImages(cleanImages);
            setTotalFrames(cleanImages.length);
            setIsLoading(false);
          }
        };
        img.onerror = () => {
          loadedCount++;
          if (loadedCount === total) {
            const cleanImages = images.filter(Boolean) as HTMLImageElement[];
            setFrameImages(cleanImages);
            setTotalFrames(cleanImages.length);
            setIsLoading(false);
          }
        };
      });
    } catch (e) {
      console.error("Error loading frames:", e);
      setIsLoading(false);
    }
  }, []);
  
  const drawFrame = (frameIndex: number) => {
    const canvas = canvasRef.current;
    if (!canvas || frameImages.length === 0) return;
    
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

    const r = Math.max(canvasWidth / imgWidth, canvasHeight / imgHeight);
    const nw = imgWidth * r;
    const nh = imgHeight * r;
    const cx = (canvasWidth - nw) / 2;
    const cy = (canvasHeight - nh) / 2;

    ctx.clearRect(0, 0, canvasWidth, canvasHeight);
    ctx.drawImage(img, cx, cy, nw, nh);
  };

  useEffect(() => {
    if (!isLoading && frameImages.length > 0) {
      const timer = setTimeout(() => drawFrame(0), 100);
      return () => clearTimeout(timer);
    }
  }, [isLoading, frameImages]);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    if (totalFrames === 0) return;
    const frameIndex = Math.min(totalFrames - 1, Math.max(0, Math.floor(latest * (totalFrames - 1))));
    if (frameIndex !== currentFrameRef.current) {
      currentFrameRef.current = frameIndex;
      drawFrame(frameIndex);
    }
  });

  const scrollDistance = totalFrames > 0 ? Math.min(Math.max(totalFrames * FRAME_SCROLL_SENSITIVITY, 700), 1400) : 0;

  // Animaciones de entrada escalonadas para el contenido del Hero
  const revealVariants = {
    hidden: { opacity: 0, y: 35 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: MOTION_CONFIG.durations.slow,
        ease: MOTION_CONFIG.easings.luxury,
      }
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
        delayChildren: 0.2
      }
    }
  };

  return (
    <div 
      id="inicio" 
      ref={containerRef} 
      className="relative w-full scroll-mt-[90px]" 
      style={{ height: totalFrames > 0 ? `calc(100vh + ${scrollDistance}px)` : 'auto' }}
    >
      <section className="sticky top-[90px] min-h-[calc(100vh-90px)] h-auto w-full flex items-center overflow-hidden bg-charcoal z-10 py-12 md:py-20">
        
        {totalFrames > 0 ? (
          <canvas ref={canvasRef} className="absolute inset-0 w-full h-full object-cover pointer-events-none z-0" />
        ) : (
          <div className="absolute inset-0 bg-charcoal z-0" />
        )}

        <div className="absolute inset-0 bg-gradient-to-r from-charcoal via-charcoal/80 to-transparent z-10 pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20 w-full">
          <motion.div 
            className="max-w-3xl space-y-6 sm:space-y-8"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {/* Badge Sparkles Animado */}
            <motion.div 
              className="inline-flex items-center space-x-2 bg-white/5 border border-white/10 px-3.5 py-1.5 backdrop-blur-md rounded-none text-brand-blue-light"
              variants={revealVariants}
            >
              <motion.div
                animate={{ rotate: [0, 10, -10, 0] }}
                transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
              >
                <Sparkles className="w-4 h-4 text-brand-blue-light" />
              </motion.div>
              <span className="text-[10px] md:text-xs tracking-[0.2em] uppercase font-mono font-bold">
                Carpintería Residencial de Alta Gama
              </span>
            </motion.div>

            {/* Split Header Reveal de Lujo */}
            <div className="space-y-4">
              <motion.h1 
                className="text-3xl sm:text-5xl lg:text-7xl font-extrabold text-white tracking-tight leading-[1.1] font-sans overflow-hidden"
                style={{ fontSize: 'clamp(2rem, 8vw, 4.5rem)' }}
                variants={revealVariants}
              >
                Transformamos espacios comunes en <span className="text-brand-blue-light underline decoration-brand-blue/50 underline-offset-8">cocinas extraordinarias</span>.
              </motion.h1>
              
              <motion.p 
                className="text-xs sm:text-base md:text-lg text-white/80 font-light font-sans max-w-xl leading-relaxed"
                variants={revealVariants}
              >
                Diseño modular de patente europea y herrajes importados. Creamos mobiliario inteligente, closets a medida y remodelaciones de lujo que redefinen su calidad de vida.
              </motion.p>
            </div>

            {/* Magnetic CTAs con Micro-inclinación */}
            <motion.div className="flex flex-wrap items-center gap-4 pt-2" variants={revealVariants}>
              <MagneticButton onClick={onQuoteClick} className="w-full sm:w-auto bg-white hover:bg-white/95 text-[#0F172A] font-bold text-xs tracking-widest uppercase px-8 py-4 shadow-lg transition-all rounded-none cursor-pointer">
                Solicitar Cotización
              </MagneticButton>
              <MagneticButton onClick={() => document.getElementById('proyectos')?.scrollIntoView({ behavior: 'smooth' })} className="w-full sm:w-auto bg-white/10 hover:bg-white/15 border border-white/20 text-white font-bold text-xs tracking-widest uppercase px-8 py-4 transition-all rounded-none cursor-pointer">
                Ver Proyectos
              </MagneticButton>
            </motion.div>

            {/* Contadores Animados con Reset In View */}
            <motion.div 
              className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-8 md:pt-12 border-t border-white/10 max-w-2xl"
              variants={revealVariants}
            >
              <div>
                <span className="block text-xl md:text-2xl font-bold font-mono text-brand-blue-light">
                  <AnimatedCounter value="500+" />
                </span>
                <span className="block text-[9px] md:text-[10px] tracking-wider text-white/50 uppercase font-mono leading-tight">Proyectos Entregados</span>
              </div>
              <div>
                <span className="block text-xl md:text-2xl font-bold font-mono text-brand-blue-light">
                  <AnimatedCounter value="10 Años" />
                </span>
                <span className="block text-[9px] md:text-[10px] tracking-wider text-white/50 uppercase font-mono leading-tight">De Trayectoria</span>
              </div>
              <div>
                <span className="block text-xl md:text-2xl font-bold font-mono text-brand-blue-light">
                  <AnimatedCounter value="100%" />
                </span>
                <span className="block text-[9px] md:text-[10px] tracking-wider text-white/50 uppercase font-mono leading-tight">Personalizable</span>
              </div>
              <div>
                <span className="block text-xl md:text-2xl font-bold font-mono text-brand-blue-light">
                  <AnimatedCounter value="98%" />
                </span>
                <span className="block text-[9px] md:text-[10px] tracking-wider text-white/50 uppercase font-mono leading-tight">Satisfacción</span>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}