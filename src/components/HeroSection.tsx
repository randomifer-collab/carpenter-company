"use client";

import React, { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useMotionValueEvent } from 'motion/react';
import { Sparkles } from 'lucide-react';
import { trackCTA } from '../lib/analytics';

interface HeroSectionProps {
  onQuoteClick: () => void;
}

export default function HeroSection({ onQuoteClick }: HeroSectionProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  
  // State to store all loaded frames
  const [frames, setFrames] = useState<HTMLImageElement[]>([]);
  const [totalFrames, setTotalFrames] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  
  // Current frame index
  const currentFrameRef = useRef(0);
  
  // Cache for loaded Image objects
  const imagesRef = useRef<Map<number, HTMLImageElement>>(new Map());

  // Function to extract frame number from filename
  const extractFrameNumber = (filename: string): number => {
    // Match patterns like frame_001.jpg, frame_123.jpg, frame_1.jpg
    const match = filename.match(/frame_(\d+)\.jpg$/);
    return match ? parseInt(match[1], 10) : 0;
  };

  // Function to load all frames from the folder
  const loadAllFrames = async () => {
    try {
      // List all files in the video carpenter frames folder
      const response = await fetch('/api/list-frames');
      if (!response.ok) {
        throw new Error('Failed to list frames');
      }
      
      const files = await response.json();
      
      // Filter only JPG files and extract frame numbers
      const frameFiles = files
        .filter((file: string) => file.toLowerCase().endsWith('.jpg'))
        .map((file: string) => {
          const frameNumber = extractFrameNumber(file);
          return { filename: file, frameNumber };
        })
        .filter(item => item.frameNumber > 0)
        .sort((a, b) => a.frameNumber - b.frameNumber); // Sort numerically

      if (frameFiles.length === 0) {
        console.error('No frame files found in the folder');
        return;
      }

      // Load all frames progressively
      const loadedFrames: HTMLImageElement[] = [];
      
      for (const frame of frameFiles) {
        const img = new Image();
        img.src = `/video%20carpenter%20frames/${frame.filename}`;
        
        await new Promise<void>((resolve, reject) => {
          img.onload = () => {
            imagesRef.current.set(frame.frameNumber, img);
            loadedFrames.push(img);
            resolve();
          };
          img.onerror = (error) => {
            console.error(`Failed to load frame ${frame.filename}:`, error);
            reject(error);
          };
        });
      }

      // Set the loaded frames and total count
      setFrames(loadedFrames);
      setTotalFrames(loadedFrames.length);
      setIsLoading(false);
      
      console.log(`Loaded ${loadedFrames.length} frames successfully`);
      
    } catch (error) {
      console.error('Error loading frames:', error);
      setIsLoading(false);
    }
  };

  // Function to draw a specific frame
  const drawFrame = (frameNumber: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    
    const img = imagesRef.current.get(frameNumber);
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

  // Initial load of all frames
  useEffect(() => {
    loadAllFrames();
  }, []);

  // Handle window resizing
  useEffect(() => {
    const handleResize = () => {
      const currentFrame = currentFrameRef.current;
      if (currentFrame > 0) {
        drawFrame(currentFrame);
      }
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Handle scroll progress and update frame
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    if (totalFrames === 0) return;
    
    // Calculate frame index based on scroll progress and total frames
    const frameIndex = Math.min(
      totalFrames,
      Math.max(1, Math.floor(latest * (totalFrames - 1)) + 1)
    );

    if (frameIndex !== currentFrameRef.current) {
      currentFrameRef.current = frameIndex;
      drawFrame(frameIndex);
    }
  });

  // Show loading state while frames are being loaded
  if (isLoading) {
    return (
      <div ref={containerRef} className="relative w-full" style={{ height: '300vh' }}>
        <section className="sticky top-0 h-screen w-full flex items-center justify-center bg-charcoal z-10">
          <div className="text-white text-xl">Cargando frames...</div>
        </section>
      </div>
    );
  }

  return (
    <div ref={containerRef} className="relative w-full" style={{ height: `${totalFrames * 100}vh` }}>
      {/* Sticky Container to Pin the Hero Section */}
      <section className="sticky top-0 h-screen w-full flex items-center overflow-hidden bg-charcoal z-10">
        
        {/* Canvas Background */}
        <canvas 
          ref={canvasRef} 
          className="absolute inset-0 w-full h-full object-cover pointer-events-none z-0 opacity-85"
        />

        {/* Gradient Overlay for Text Legibility */}
        <div className="absolute inset-0 bg-gradient-to-r from-charcoal via-charcoal/80 to-transparent z-10 pointer-events-none" />

        {/* Hero Content (Kept exactly identical) */}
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
    </div>
  );
}