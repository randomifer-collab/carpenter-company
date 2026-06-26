import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'motion/react';
import { Sparkles, ArrowLeftRight } from 'lucide-react';

interface BeforeAfterSliderProps {
  beforeImage: string;
  afterImage: string;
}

export default function BeforeAfterSlider({ beforeImage, afterImage }: BeforeAfterSliderProps) {
  const [sliderPosition, setSliderPosition] = useState(50); // percentage 0 to 100
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMove = (clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPosition(percentage);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;
    handleMove(e.clientX);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!isDragging) return;
    if (e.touches[0]) {
      handleMove(e.touches[0].clientX);
    }
  };

  useEffect(() => {
    const handleMouseUp = () => setIsDragging(false);
    window.addEventListener('mouseup', handleMouseUp);
    window.addEventListener('touchend', handleMouseUp);
    return () => {
      window.removeEventListener('mouseup', handleMouseUp);
      window.removeEventListener('touchend', handleMouseUp);
    };
  }, []);

  return (
    <div className="w-full">
      <div className="text-center mb-8 max-w-2xl mx-auto">
        <div className="inline-flex items-center space-x-2 bg-[#6F9EB8]/15 px-3.5 py-1.5 rounded-[14px] mb-3 text-[#538AEE]">
          <Sparkles className="w-3.5 h-3.5" />
          <span className="text-[10px] tracking-[0.2em] uppercase font-sans font-semibold">Transformaciones Reales</span>
        </div>
        <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-[#000000] mb-4 font-sans">
          Visualice el Cambio Radial
        </h2>
        <p className="text-sm text-[#34344F] font-light font-sans">
          Arrastre el control deslizante central de izquierda a derecha para experimentar la evolución entre una cocina convencional antigua y nuestra propuesta modular de alto impacto visual.
        </p>
      </div>

      <div 
        ref={containerRef}
        className="relative w-full aspect-[16/10] md:aspect-[16/9] overflow-hidden rounded-[14px] shadow-sm select-none cursor-ew-resize bg-[#CACADE]/20 border border-[#CACACB]"
        onMouseMove={handleMouseMove}
        onTouchMove={handleTouchMove}
        onMouseDown={(e) => {
          e.preventDefault();
          setIsDragging(true);
          handleMove(e.clientX);
        }}
        onTouchStart={() => setIsDragging(true)}
      >
        {/* After Image (Full background) */}
        <img 
          src={afterImage} 
          alt="Cocina Modular Diseñada" 
          className="absolute inset-0 w-full h-full object-cover pointer-events-none"
          referrerPolicy="no-referrer"
        />
        <div className="absolute right-6 top-6 z-10 bg-[#538AEE]/95 text-white text-[11px] font-bold tracking-[0.2em] px-4 py-2.5 uppercase font-sans rounded-[14px] backdrop-blur-sm">
          DESPUÉS (Carpenter Company)
        </div>

        {/* Before Image (Clipping mask container) */}
        <div 
          className="absolute inset-0 w-full h-full object-cover pointer-events-none"
          style={{ clipPath: `polygon(0 0, ${sliderPosition}% 0, ${sliderPosition}% 100%, 0 100%)` }}
        >
          <img 
            src={beforeImage} 
            alt="Cocina Antigua" 
            className="absolute inset-0 w-full h-full object-cover pointer-events-none"
            referrerPolicy="no-referrer"
          />
          <div className="absolute left-6 top-6 z-10 bg-[#000000]/90 text-white text-[11px] font-bold tracking-[0.2em] px-4 py-2.5 uppercase font-sans rounded-[14px] backdrop-blur-sm">
            ANTES
          </div>
        </div>

        {/* Vertical Divider Slider Handle */}
        <div 
          className="absolute top-0 bottom-0 w-[3px] bg-white z-20 cursor-ew-resize shadow-lg flex items-center justify-center"
          style={{ left: `${sliderPosition}%` }}
        >
          {/* Visual Grip Button */}
          <div className="w-12 h-12 rounded-full bg-[#538AEE] hover:bg-[#538AEE]/90 border-2 border-white shadow-xl flex items-center justify-center text-white active:scale-95 transition-all">
            <ArrowLeftRight className="w-4 h-4 animate-pulse" />
          </div>
        </div>

        {/* Slide Hint Overlay */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-10 bg-[#213B54]/85 backdrop-blur-sm text-white text-[10px] tracking-wider px-4 py-2 rounded-[14px] pointer-events-none flex items-center space-x-1.5 font-sans font-medium">
          <span>Arrastre el círculo</span>
        </div>
      </div>
    </div>
  );
}
