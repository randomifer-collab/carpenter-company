/**
 * Configuración Global del Diseño de Movimiento de Carpenter Company
 * Permite cambiar la escala, el comportamiento físico y la velocidad de todas las animaciones de la landing.
 */

export const MOTION_CONFIG = {
  // Curvas Bézier premium de nivel Awwwards (rápida aceleración, prolongada desaceleración)
  easings: {
    luxury: [0.16, 1, 0.3, 1], // Ultra-premium slow-down (Stripe style)
    smooth: [0.22, 1, 0.36, 1],
    organic: [0.25, 0.1, 0.25, 1],
  },
  
  // Duraciones estandarizadas en segundos
  durations: {
    fast: 0.35,
    medium: 0.65,
    slow: 0.95,
  },
  
  // Constantes físicas para resortes mecánicos interactivos (Framer Motion)
  springs: {
    hover: { damping: 25, stiffness: 350, mass: 0.5 },
    slider: { damping: 30, stiffness: 400, mass: 0.2 },
    modal: { damping: 28, stiffness: 250, mass: 0.8 },
  },
  
  // Multiplicador global de intensidad (puedes bajar a 0 para desactivar todo el movimiento de golpe)
  intensity: 1.0,
};