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
  
  // State for frames
  const [frameImages, setFrameImages] = useState<HTMLImageElement[]>([]);
  const [totalFrames, setTotalFrames] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  
  // Current frame index
  const currentFrameRef = useRef(0);
  
  // Load frames using import.meta.glob (Vite feature)
  // This assumes frames are placed in src/assets/frames/ as JPG files named frame_001.jpg, frame_002.jpg, etc.
  // To update frames: add/remove JPG files in src/assets/frames/ and restart dev server.
  useEffect(() => {
    // Import all JPG files from the frames directory
    const modules = import.meta.glob('/src/assets/frames/*.jpg', { eager: true });
    
    // Convert to array and sort by frame number
    const framesArray: { src: string; frameNumber: number }[] = Object.entries(modules).map(([path, module]: [string, any]) => {
      // Extract frame number from path like "/src/assets/frames/frame_001.jpg"
      const match = path.match(/frame_(\d+)\.jpg$/);
      const frameNumber = match ? parseInt(match[1], 10) : 0;
      return { src: module.default, frameNumber };
    };
    });
    });
    
    // Sort by frame number ascending
    framesArray.sort((a, b) => a.frameNumber - b.frameNumber);
    
    if (framesArray.length === 0) {
      console.warn('No frames found in src/assets/frames/');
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
          setFrameImages(images.filter(Boolean) as HTMLImageElement[]);
          setTotalFrames(images.filter(Boolean).length);
          setIsLoading(false);
        }
      };
      img.onerror = (error) => {
        console.error(`Failed to load frame ${frameNumber}:`, error);
        loadedCount++;
        if (loadedCount === total) {
          setFrameImages(images.filter(Boolean) as HTMLImageElement[]);
          setTotalFrames(images.filter(Boolean).length);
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
    // Map to frame index: 0 at start, totalFrames-1 at end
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

  return (
    <div ref={containerRef} className="relative w-full" style={{ height: `${totalFrames * 100}vh` }}>
      {/* Sticky Container to Pin the Hero Section */}
      <section className="sticky top-0 h-screen w-full flex items-center overflow-hidden bg-charcoal z-10">
        
        {/* Canvas Background */}
        <canvas 
          ref={canvasRef} 
          className="absolute inset-0 w-full h-full object-cover pointer-events-none z-0"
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

/*
  HERO BACKGROUND IMPLEMENTATION NOTES:
  
  1. Frame Detection:
     - Uses Vite's import.meta.glob to dynamically import all JPG files from src/assets/frames/
     - Files must be named with a numeric pattern: frame_001.jpg, frame_002.jpg, etc.
     - The glob returns modules with their default export being the image URL.
     
  2. Frame Ordering:
     - Extracts frame number from filename using regex /frame_(\d+)\.jpg$/
     - Sorts the frame objects by frameNumber ascending to ensure correct sequence.
     
  3. Frame Index Calculation:
     - scrollYProgress provides a value between 0 (start) and 1 (end) of the hero's scrollable area.
     - Maps to frame index: frameIndex = floor(progress * (totalFrames - 1))
     - This ensures:
         * At progress 0 → frameIndex 0 (first frame)
         * At progress 1 → frameIndex totalFrames-1 (last frame)
     
  4. Scroll Pinning Behavior:
     - The hero container's height is set to totalFrames * 100vh.
     - With position: sticky; top: 0, the hero remains pinned while scrolling through its height.
     - Once the user has scrolled past the hero's full height (totalFrames * 100vh), 
       the hero unpins and normal page scrolling continues.
     
  5. Maintenance / Frame Replacement:
     - To update the frame sequence:
         * Add or remove JPG files in src/assets/frames/
         * Ensure files follow the naming pattern: frame_XXX.jpg
         * Restart the dev server (or Vite will hot-reload the new imports)
     - No hardcoded frame counts or manual array updates needed.
     
  6. Error Handling:
     - If individual frames fail to load, they are skipped but the sequence continues.
     - If no frames are found, a warning is logged and the hero shows a loading state indefinitely.
     
  7. Performance:
     - Images are preloaded and cached in memory.
     - Canvas is used for efficient frame drawing with hardware acceleration.
     - Only the current frame is drawn on each scroll change event.
*/