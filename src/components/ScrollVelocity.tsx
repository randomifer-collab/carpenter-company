import React, { useRef } from 'react';
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
  useMotionValue,
  useVelocity,
  useAnimationFrame
} from 'motion/react';
import './ScrollVelocity.css';

// Simple wrap helper to ensure it's always defined
const wrap = (min: number, max: number, v: number) => {
  const rangeSize = max - min;
  return ((((v - min) % rangeSize) + rangeSize) % rangeSize) + min;
};

interface ParallaxProps {
  children: React.ReactNode;
  baseVelocity: number;
  damping?: number;
  stiffness?: number;
  numCopies?: number;
  velocityMapping?: { input: number[]; output: number[] };
  className?: string;
  parallaxClassName?: string;
  scrollerClassName?: string;
  key?: React.Key;
}

function ParallaxRow({
  children,
  baseVelocity = 100,
  damping = 50,
  stiffness = 400,
  numCopies = 8,
  velocityMapping,
  className = '',
  parallaxClassName = '',
  scrollerClassName = ''
}: ParallaxProps) {
  const baseX = useMotionValue(0);
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, {
    damping: damping,
    stiffness: stiffness
  });

  const inputArr = velocityMapping?.input || [0, 1000];
  const outputArr = velocityMapping?.output || [0, 5];
  const velocityFactor = useTransform(smoothVelocity, inputArr, outputArr, {
    clamp: false
  });

  const directionFactor = useRef<number>(1);
  
  useAnimationFrame((t, delta) => {
    // Delta in seconds
    const dt = Math.min(delta, 100) / 1000;
    
    // Get current smooth scroll velocity (pixels/second)
    const currentScrollVelocity = smoothVelocity.get();
    
    // Scale scroll velocity to a smooth, elegant speed boost
    // Using absolute value ensures both scrolling up and down increase the speed
    const scrollEffect = Math.abs(currentScrollVelocity) * 0.008;
    
    // Flow direction of the row
    const direction = baseVelocity > 0 ? 1 : -1;
    
    // Total speed includes base velocity plus the physical scroll speed boost
    const totalSpeed = baseVelocity + direction * scrollEffect;
    
    baseX.set(baseX.get() + totalSpeed * dt);
  });

  // Since children is repeated numCopies times inside the container,
  // we shift by exactly -100 / numCopies% to 0% for infinite scroll wrapping.
  const wrapMin = -100 / numCopies;
  const wrapMax = 0;
  
  // Custom transform to apply wrapping smoothly as percentage
  const x = useTransform(baseX, (v) => `${wrap(wrapMin, wrapMax, v)}%`);

  return (
    <div className={`overflow-hidden flex flex-nowrap w-full ${parallaxClassName}`}>
      <motion.div 
        className={`flex flex-nowrap shrink-0 ${scrollerClassName}`} 
        style={{ x }}
      >
        {Array.from({ length: numCopies }).map((_, i) => (
          <div key={i} className={`flex shrink-0 ${className}`}>
            {children}
          </div>
        ))}
      </motion.div>
    </div>
  );
}

interface ScrollVelocityProps {
  texts: React.ReactNode[];
  velocity?: number;
  damping?: number;
  stiffness?: number;
  numCopies?: number;
  velocityMapping?: { input: number[]; output: number[] };
  className?: string;
  parallaxClassName?: string;
  scrollerClassName?: string;
}

export default function ScrollVelocity({
  texts,
  velocity = 5,
  damping = 50,
  stiffness = 400,
  numCopies = 8,
  velocityMapping,
  className = '',
  parallaxClassName = '',
  scrollerClassName = ''
}: ScrollVelocityProps) {
  return (
    <div className="w-full overflow-hidden flex flex-col gap-4">
      {texts.map((node, index) => {
        // Alternate directions for each text row passed for a dynamic visual effect
        const baseVelocity = index % 2 === 0 ? velocity : -velocity;
        return (
          <ParallaxRow
            key={index}
            baseVelocity={baseVelocity}
            damping={damping}
            stiffness={stiffness}
            numCopies={numCopies}
            velocityMapping={velocityMapping}
            className={className}
            parallaxClassName={parallaxClassName}
            scrollerClassName={scrollerClassName}
          >
            {node}
          </ParallaxRow>
        );
      })}
    </div>
  );
}
