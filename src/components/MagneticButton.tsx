"use client";

import React, { useRef, useState, useEffect } from 'react';
import { motion, useMotionValue, useSpring } from 'motion/react';

interface MagneticButtonProps {
  children: React.ReactNode;
  className?: string;
  onClick?: (e: React.MouseEvent<HTMLButtonElement | HTMLAnchorElement>) => void;
  id?: string;
  href?: string;
  target?: string;
  rel?: string;
  disabled?: boolean;
  type?: 'button' | 'submit' | 'reset';
}

export default function MagneticButton({
  children,
  className = '',
  onClick,
  id,
  href,
  target,
  rel,
  disabled = false,
  type = 'button'
}: MagneticButtonProps) {
  const ref = useRef<HTMLDivElement>(null);
  
  // Motion values para x e y
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  
  // Configuración de físicas de resorte suaves y amortiguadas
  const springConfig = { damping: 15, stiffness: 150, mass: 0.1 };
  const springX = useSpring(x, springConfig);
  const springY = useSpring(y, springConfig);
  
  const [isEnabled, setIsEnabled] = useState(false);

  useEffect(() => {
    // Verificamos si el usuario prefiere movimiento reducido y si el puntero es preciso (no mobile/touch)
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const pointerQuery = window.matchMedia('(hover: hover) and (pointer: fine)');
    
    const checkDevice = () => {
      setIsEnabled(!mediaQuery.matches && pointerQuery.matches);
    };

    checkDevice();
    
    mediaQuery.addEventListener('change', checkDevice);
    pointerQuery.addEventListener('change', checkDevice);
    
    return () => {
      mediaQuery.removeEventListener('change', checkDevice);
      pointerQuery.removeEventListener('change', checkDevice);
    };
  }, []);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isEnabled || !ref.current) return;
    
    const rect = ref.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    
    // Distancia del cursor respecto al centro del botón
    const pointerX = e.clientX - (rect.left + width / 2);
    const pointerY = e.clientY - (rect.top + height / 2);
    
    // Parámetros de control del efecto magnético (Máxima distancia 12px)
    const strength = 0.25;
    
    x.set(pointerX * strength);
    y.set(pointerY * strength);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  const wrapperClasses = "inline-block w-full sm:w-auto";

  return (
    <div 
      ref={ref} 
      onMouseMove={handleMouseMove} 
      onMouseLeave={handleMouseLeave}
      className={wrapperClasses}
    >
      <motion.div style={{ x: springX, y: springY }} className="w-full">
        {href ? (
          <a 
            href={href} 
            className={`${className} select-none`}
            onClick={onClick} 
            id={id}
            target={target}
            rel={rel}
          >
            {children}
          </a>
        ) : (
          <button 
            type={type} 
            className={`${className} select-none`}
            onClick={onClick} 
            id={id}
            disabled={disabled}
          >
            {children}
          </button>
        )}
      </motion.div>
    </div>
  );
}