"use client";

import React, { useEffect, useState, useRef } from 'react';
import { motion, useInView } from 'motion/react';
import { MOTION_CONFIG } from '../utils/motionConfig';

interface AnimatedCounterProps {
  value: string; // Ej. "500+", "10 Años", "98%"
  className?: string;
}

export default function AnimatedCounter({ value, className = '' }: AnimatedCounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [displayValue, setDisplayValue] = useState('');

  useEffect(() => {
    if (!isInView) return;

    // Extraer número del string (ej: "500+" -> 500, "98%" -> 98)
    const numberMatch = value.match(/\d+/);
    if (!numberMatch) {
      setDisplayValue(value);
      return;
    }

    const targetNumber = parseInt(numberMatch[0], 10);
    const suffix = value.replace(numberMatch[0], '');
    const prefix = value.substring(0, value.indexOf(numberMatch[0]));

    let start = 0;
    const duration = MOTION_CONFIG.durations.slow * 1000; // ms
    const startTime = performance.now();

    const animate = (currentTime: number) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);

      // Easing Bézier aproximado para requestAnimationFrame
      const easeProgress = 1 - Math.pow(1 - progress, 4); 
      const currentCount = Math.round(easeProgress * targetNumber);

      setDisplayValue(`${prefix}${currentCount}${suffix}`);

      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };

    requestAnimationFrame(animate);
  }, [value, isInView]);

  return (
    <span ref={ref} className={className}>
      {displayValue || value}
    </span>
  );
}