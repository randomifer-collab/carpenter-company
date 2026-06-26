import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Sparkles, 
  Layers, 
  Flame, 
  Droplet, 
  Hammer, 
  Trash2, 
  Plus, 
  Check, 
  Info, 
  Maximize2, 
  RotateCcw,
  Star,
  ChevronLeft,
  ChevronRight,
  ShieldAlert,
  Sliders,
  DollarSign
} from 'lucide-react';
import { trackCTA, trackEvent } from '../lib/analytics';

// Material Interface definition
interface Material {
  id: string;
  name: string;
  tagline: string;
  category: 'Madera & Fibras' | 'Polímeros' | 'Piedra Sólida';
  description: string;
  advantages: string[];
  disadvantages: string[];
  applications: string[];
  maintenance: string;
  guarantee: string;
  
  // Dynamic specs (out of 10)
  moistureResistance: number;
  heatResistance: number;
  cleanliness: number;
  durability: number;
  luxuryLevel: number; // 1 to 5 stars
  priceLevel: number; // 1 to 5 dollar signs
  
  // Theme styling configurations
  gradientBg: string; // Dynamic screen background
  accentColor: string; // Core brand color
  textColor: string;
  glassStyle: string;
  
  // Custom SVG rendering function config
  renderTexture: () => React.JSX.Element;
  renderCabinetPreview: () => React.JSX.Element;
}

const MATERIALS: Material[] = [
  {
    id: 'mdf-rh',
    name: 'MDF RH (Hidrófugo)',
    tagline: 'Fibras de alta densidad resistentes a la humedad extrema',
    category: 'Madera & Fibras',
    description: 'Tablero de fibra de madera de densidad media con aditivos de resina hidrófuga que impiden la absorción de agua. Ideal para la estructura interna de cocinas de lujo y muebles de baño.',
    advantages: ['Máxima estabilidad dimensional', 'Excelente base para lacados y pintura', 'Soporta vapor e inmersiones breves'],
    disadvantages: ['Debe estar correctamente sellado en cantos', 'Más pesado que el MDF estándar'],
    applications: ['Puertas lacadas', 'Muebles de baño', 'Estructuras de cocinas residenciales'],
    maintenance: 'Limpiar con paño seco o ligeramente húmedo. Evitar acumulaciones de agua directa en uniones.',
    guarantee: '5 años contra deformación por humedad',
    moistureResistance: 8.5,
    heatResistance: 6.0,
    cleanliness: 7.5,
    durability: 8.0,
    luxuryLevel: 4,
    priceLevel: 3,
    gradientBg: 'from-emerald-950 via-slate-900 to-[#0F172A]',
    accentColor: '#10B981',
    textColor: 'text-emerald-400',
    glassStyle: 'border-emerald-500/20 bg-emerald-950/45',
    renderTexture: () => (
      <svg className="w-full h-full" viewBox="0 0 200 200">
        <defs>
          <radialGradient id="mdf-grad" cx="50%" cy="50%" r="75%">
            <stop offset="0%" stopColor="#2E5C43" />
            <stop offset="50%" stopColor="#1E3E2C" />
            <stop offset="100%" stopColor="#11241A" />
          </radialGradient>
          <pattern id="fiber-pattern" width="6" height="6" patternUnits="userSpaceOnUse">
            <rect width="6" height="6" fill="none" />
            <circle cx="2" cy="2" r="0.85" fill="#3D825A" opacity="0.45" />
            <circle cx="5" cy="5" r="0.6" fill="#1F4C33" opacity="0.7" />
          </pattern>
        </defs>
        <rect width="200" height="200" fill="url(#mdf-grad)" />
        <rect width="200" height="200" fill="url(#fiber-pattern)" />
        {/* Core moisture green accent strip */}
        <rect x="0" y="185" width="200" height="15" fill="#10B981" fillOpacity="0.4" />
        <line x1="0" y1="185" x2="200" y2="185" stroke="#10B981" strokeWidth="1.5" strokeDasharray="4,4" />
        <text x="15" y="30" fill="#10B981" fontSize="10" fontFamily="monospace" fontWeight="bold" opacity="0.8">RH / WATERPROOF CORE</text>
      </svg>
    ),
    renderCabinetPreview: () => (
      <g>
        {/* Frame Structure - MDF Green-tinged */}
        <rect x="20" y="20" width="160" height="260" fill="#1B3326" stroke="#254D37" strokeWidth="2" />
        {/* Dynamic drawer handles and lacquered green panels */}
        <rect x="30" y="30" width="140" height="60" fill="#10B981" fillOpacity="0.85" rx="1" />
        <rect x="30" y="105" width="140" height="160" fill="#0B2B1E" fillOpacity="0.9" rx="1" />
        {/* Shiny handles */}
        <rect x="80" y="60" width="40" height="5" rx="1" fill="#E2E8F0" />
        <rect x="80" y="130" width="40" height="5" rx="1" fill="#E2E8F0" />
      </g>
    )
  },
  {
    id: 'melamina',
    name: 'Melamina Premium',
    tagline: 'Superficies mate sedosas con tecnología anti-huellas',
    category: 'Madera & Fibras',
    description: 'Resinas sintéticas termoendurecidas sobre sustrato de alta calidad, con cantos de PVC fundidos con poliuretano reactivo (PUR). Resistente al desgaste diario y manchas difíciles.',
    advantages: ['Limpieza extremadamente sencilla', 'Costo-beneficio sobresaliente', 'Variedad de texturas sincronizadas al tacto'],
    disadvantages: ['Menor tolerancia al calor extremo directo', 'Reparación difícil si sufre ralladuras profundas'],
    applications: ['Interiores de closets', 'Gabinetería moderna', 'Muebles de oficina ejecutiva'],
    maintenance: 'Limpiar con un paño suave con microfibra, agua y jabón neutro. No usar esponjas abrasivas.',
    guarantee: '3 años de garantía residencial',
    moistureResistance: 6.5,
    heatResistance: 5.5,
    cleanliness: 9.0,
    durability: 7.5,
    luxuryLevel: 3,
    priceLevel: 2,
    gradientBg: 'from-slate-900 via-[#1e293b] to-[#0F172A]',
    accentColor: '#38BDF8',
    textColor: 'text-sky-400',
    glassStyle: 'border-sky-500/20 bg-slate-900/45',
    renderTexture: () => (
      <svg className="w-full h-full" viewBox="0 0 200 200">
        <defs>
          <linearGradient id="mel-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#334155" />
            <stop offset="50%" stopColor="#1E293B" />
            <stop offset="100%" stopColor="#0F172A" />
          </linearGradient>
          <pattern id="grain-fine" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M0 10 Q 10 15 20 10 T 40 10 M0 30 Q 10 25 20 30 T 40 30" fill="none" stroke="#475569" strokeWidth="0.5" opacity="0.25" />
          </pattern>
        </defs>
        <rect width="200" height="200" fill="url(#mel-grad)" />
        <rect width="200" height="200" fill="url(#grain-fine)" />
        {/* Finished edges */}
        <line x1="2" y1="0" x2="2" y2="200" stroke="#38BDF8" strokeWidth="3" opacity="0.7" />
        <text x="15" y="30" fill="#38BDF8" fontSize="10" fontFamily="monospace" fontWeight="bold" opacity="0.8">ABS EDGE BANDING 1MM</text>
      </svg>
    ),
    renderCabinetPreview: () => (
      <g>
        {/* Slate/blue cabinet structure */}
        <rect x="20" y="20" width="160" height="260" fill="#1E293B" stroke="#334155" strokeWidth="2" />
        <rect x="30" y="30" width="140" height="60" fill="#0F172A" rx="1" stroke="#38BDF8" strokeWidth="0.5" />
        <rect x="30" y="105" width="140" height="160" fill="#0F172A" rx="1" stroke="#38BDF8" strokeWidth="0.5" />
        {/* Silver contemporary handles */}
        <rect x="35" y="45" width="4" height="30" rx="1" fill="#94A3B8" />
        <rect x="35" y="120" width="4" height="50" rx="1" fill="#94A3B8" />
      </g>
    )
  },
  {
    id: 'pvc',
    name: 'PVC Estructural',
    tagline: 'Impermeabilidad absoluta y resistencia al salitre',
    category: 'Polímeros',
    description: 'Polímero termoplástico macizo de alta resistencia estructural, completamente inmune a la humedad, hongos y termitas. Es la opción predilecta para áreas exteriores o propensas a filtraciones de agua.',
    advantages: ['100% impermeable, inmune a inundaciones', 'No propaga llamas', 'No requiere pintura ni lacados'],
    disadvantages: ['Sensible a temperaturas superiores a 70°C', 'Aspecto estético más sintético si no se recubre'],
    applications: ['Bajos de fregaderos', 'Cocinas de exterior', 'Casas de playa y muelles'],
    maintenance: 'Limpiar simplemente con manguera, agua a presión o cualquier detergente común.',
    guarantee: '10 años contra descomposición por agua',
    moistureResistance: 10.0,
    heatResistance: 4.5,
    cleanliness: 9.5,
    durability: 8.5,
    luxuryLevel: 3,
    priceLevel: 4,
    gradientBg: 'from-blue-950 via-[#172554] to-[#0F172A]',
    accentColor: '#3B82F6',
    textColor: 'text-blue-400',
    glassStyle: 'border-blue-500/20 bg-blue-950/45',
    renderTexture: () => (
      <svg className="w-full h-full" viewBox="0 0 200 200">
        <defs>
          <linearGradient id="pvc-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#1E3A8A" />
            <stop offset="50%" stopColor="#172554" />
            <stop offset="100%" stopColor="#0F172A" />
          </linearGradient>
          <linearGradient id="sheen" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.15" />
            <stop offset="50%" stopColor="#ffffff" stopOpacity="0.0" />
            <stop offset="100%" stopColor="#000000" stopOpacity="0.3" />
          </linearGradient>
        </defs>
        <rect width="200" height="200" fill="url(#pvc-grad)" />
        <rect width="200" height="200" fill="url(#sheen)" />
        {/* Sleek lines showing high tech polymer structure */}
        <circle cx="100" cy="100" r="80" fill="none" stroke="#2563EB" strokeWidth="1" strokeDasharray="5,15" opacity="0.3" />
        <text x="15" y="30" fill="#3B82F6" fontSize="10" fontFamily="monospace" fontWeight="bold" opacity="0.8">UPVC POLYMER MATRICES</text>
      </svg>
    ),
    renderCabinetPreview: () => (
      <g>
        {/* Solid white/grey polymer appearance cabinet */}
        <rect x="20" y="20" width="160" height="260" fill="#2563EB" stroke="#3B82F6" strokeWidth="2" />
        <rect x="30" y="30" width="140" height="60" fill="#1E40AF" rx="1" />
        <rect x="30" y="105" width="140" height="160" fill="#1E40AF" rx="1" />
        {/* Dynamic water droplet icon stylized on cabinet */}
        <path d="M 100,160 C 95,160 90,155 90,150 C 90,143 100,135 100,135 C 100,135 110,143 110,150 C 110,155 105,160 100,160 Z" fill="#60A5FA" opacity="0.7" />
      </g>
    )
  },
  {
    id: 'madera',
    name: 'Madera Natural',
    tagline: 'La calidez incomparable del Roble y Nogal macizo',
    category: 'Madera & Fibras',
    description: 'Tablas seleccionadas de maderas nobles de origen sustentable, tratadas contra xilófagos y acabadas con barnices poliuretánicos de poro abierto para conservar la textura y el aroma original.',
    advantages: ['Estética y elegancia inigualables', 'Soporta cargas masivas sin doblarse', 'Se puede lijar y restaurar infinitas veces'],
    disadvantages: ['Sujeta a expansión por humedad ambiental', 'Requiere mayor cuidado frente a derrames químicos'],
    applications: ['Puertas señoriales', 'Mobiliario de acento', 'Repisas flotantes de gran espesor'],
    maintenance: 'Limpiar con aceites hidratantes especiales para madera. Secar inmediatamente cualquier derrame.',
    guarantee: '15 años de garantía estructural de herencia',
    moistureResistance: 5.0,
    heatResistance: 7.0,
    cleanliness: 6.5,
    durability: 9.0,
    luxuryLevel: 5,
    priceLevel: 4,
    gradientBg: 'from-[#2e1a05] via-[#1a0f02] to-[#0F172A]',
    accentColor: '#F59E0B',
    textColor: 'text-amber-400',
    glassStyle: 'border-amber-500/20 bg-amber-950/45',
    renderTexture: () => (
      <svg className="w-full h-full" viewBox="0 0 200 200">
        <defs>
          <linearGradient id="wood-grad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#45270A" />
            <stop offset="30%" stopColor="#5C340E" />
            <stop offset="70%" stopColor="#3B2007" />
            <stop offset="100%" stopColor="#291604" />
          </linearGradient>
          {/* Organic Wood Grain Lines */}
          <pattern id="wood-grain" width="100" height="200" patternUnits="userSpaceOnUse">
            <path d="M 10,0 Q 20,40 5,80 T 15,160 T 10,200" fill="none" stroke="#231203" strokeWidth="2.5" opacity="0.75" />
            <path d="M 30,0 Q 45,50 35,100 T 50,180 T 40,200" fill="none" stroke="#231203" strokeWidth="1.5" opacity="0.7" />
            <path d="M 60,0 Q 55,30 70,90 T 55,150 T 65,200" fill="none" stroke="#291604" strokeWidth="1.2" opacity="0.6" />
            <path d="M 85,0 Q 95,60 80,120 T 90,190 T 80,200" fill="none" stroke="#1D0E02" strokeWidth="2.0" opacity="0.8" />
            <circle cx="45" cy="115" r="4" fill="none" stroke="#1D0E02" strokeWidth="1.5" opacity="0.9" />
            <path d="M 45,119 C 40,125 35,135 42,145" fill="none" stroke="#1D0E02" strokeWidth="1.5" opacity="0.9" />
          </pattern>
        </defs>
        <rect width="200" height="200" fill="url(#wood-grad)" />
        <rect width="200" height="200" fill="url(#wood-grain)" />
        <text x="15" y="30" fill="#F59E0B" fontSize="10" fontFamily="monospace" fontWeight="bold" opacity="0.8">CERTIFIED AMERICAN OAK</text>
      </svg>
    ),
    renderCabinetPreview: () => (
      <g>
        {/* Beautiful wood cabinets */}
        <rect x="20" y="20" width="160" height="260" fill="#5C340E" stroke="#3B2007" strokeWidth="2" />
        {/* Drawers with fine wood lines */}
        <rect x="30" y="30" width="140" height="60" fill="#45270A" rx="1" />
        <line x1="30" y1="60" x2="170" y2="60" stroke="#231203" strokeWidth="2" />
        <rect x="30" y="105" width="140" height="160" fill="#3B2007" rx="1" />
        <circle cx="100" cy="180" r="10" fill="#F59E0B" fillOpacity="0.08" />
        {/* Warm golden knobs */}
        <circle cx="100" cy="60" r="4" fill="#F59E0B" />
        <circle cx="100" cy="150" r="4" fill="#F59E0B" />
      </g>
    )
  },
  {
    id: 'granito',
    name: 'Granito Exótico',
    tagline: 'Piedra ígnea natural con veteado irrepetible',
    category: 'Piedra Sólida',
    description: 'Roca cristalizada extraída de canteras selectas, pulida a espejo con diamantes industriales. Posee una resistencia soberbia al impacto directo y temperaturas elevadas de utensilios calientes.',
    advantages: ['Resistencia al calor extremo de sartenes', 'Cada plancha es una obra de arte única', 'Inmune a rayaduras accidentales de cuchillos'],
    disadvantages: ['Piedra natural porosa, requiere sellado anual', 'Altamente pesado, requiere estructuras reforzadas'],
    applications: ['Mesetas de cocina principal', 'Barras desayunadoras', 'Revestimiento de chimeneas'],
    maintenance: 'Aplicar sellador hidrofugante una vez al año. Limpieza diaria con agua y jabón suave neutro.',
    guarantee: '25 años de durabilidad garantizada',
    moistureResistance: 8.0,
    heatResistance: 10.0,
    cleanliness: 8.0,
    durability: 9.5,
    luxuryLevel: 4,
    priceLevel: 4,
    gradientBg: 'from-[#111827] via-slate-900 to-[#0F172A]',
    accentColor: '#94A3B8',
    textColor: 'text-slate-300',
    glassStyle: 'border-slate-500/20 bg-slate-900/45',
    renderTexture: () => (
      <svg className="w-full h-full" viewBox="0 0 200 200">
        <defs>
          <radialGradient id="granite-base" cx="50%" cy="50%" r="70%">
            <stop offset="0%" stopColor="#1E293B" />
            <stop offset="100%" stopColor="#0F172A" />
          </radialGradient>
          <pattern id="granite-flecks" width="50" height="50" patternUnits="userSpaceOnUse">
            {/* Speckled particles simulating quartz minerals */}
            <circle cx="5" cy="5" r="2" fill="#F1F5F9" opacity="0.4" />
            <circle cx="12" cy="22" r="1.5" fill="#94A3B8" opacity="0.6" />
            <circle cx="20" cy="8" r="3" fill="#020617" opacity="0.8" />
            <circle cx="35" cy="18" r="2.5" fill="#E2E8F0" opacity="0.5" />
            <circle cx="42" cy="40" r="1" fill="#D97706" opacity="0.3" /> {/* Amber feldspar fleck */}
            <path d="M 5,35 Q 15,20 30,38 T 45,15" fill="none" stroke="#F1F5F9" strokeWidth="0.75" opacity="0.25" /> {/* Quartz vein */}
            <path d="M 10,48 Q 28,45 48,28" fill="none" stroke="#475569" strokeWidth="1.2" opacity="0.4" />
          </pattern>
        </defs>
        <rect width="200" height="200" fill="url(#granite-base)" />
        <rect width="200" height="200" fill="url(#granite-flecks)" />
        <text x="15" y="30" fill="#94A3B8" fontSize="10" fontFamily="monospace" fontWeight="bold" opacity="0.8">NATURAL MONTERREY GRANITE</text>
      </svg>
    ),
    renderCabinetPreview: () => (
      <g>
        {/* Grey Granite Countertop structure on sleek dark base */}
        <rect x="20" y="55" width="160" height="225" fill="#0F172A" stroke="#1E293B" strokeWidth="2" />
        {/* Rich Granite Slab Countertop sitting proudly on top */}
        <rect x="15" y="20" width="170" height="35" fill="#1E293B" rx="1" stroke="#475569" strokeWidth="1.5" />
        {/* Drawers underneath */}
        <rect x="30" y="70" width="140" height="45" fill="#1E293B" opacity="0.6" />
        <rect x="30" y="130" width="140" height="130" fill="#1E293B" opacity="0.6" />
        {/* Sparkles on the stone */}
        <path d="M 40,35 L 43,30 L 40,25 L 37,30 Z" fill="#FFFFFF" opacity="0.8" />
        <path d="M 150,32 L 152,28 L 150,24 L 148,28 Z" fill="#FFFFFF" opacity="0.8" />
      </g>
    )
  },
  {
    id: 'cuarzo',
    name: 'Cuarzo Calacatta',
    tagline: 'Piedra de ingeniería pura e higiénica sin porosidad',
    category: 'Piedra Sólida',
    description: 'Sintetizado con un 93% de cristales de cuarzo natural y resinas poliméricas avanzadas. Ofrece el codiciado aspecto del mármol italiano clásico con resistencia total a los ácidos comunes de la cocina.',
    advantages: ['Superficie completamente aséptica e higiénica', 'Inmune a manchas de vino, limón o café', 'Veteado continuo continuo de alto impacto visual'],
    disadvantages: ['No tolerar sartenes ardiendo directo sin salvamanteles', 'Sensible a rayos UV directos continuos (interiores únicamente)'],
    applications: ['Islas de cocina de concepto abierto', 'Paredes contra salpicaduras', 'Baños principales de lujo'],
    maintenance: 'Limpiar con esponja ordinaria, agua tibia y detergente suave. No requiere sellado jamás.',
    guarantee: '15 años de respaldo internacional',
    moistureResistance: 9.5,
    heatResistance: 7.5,
    cleanliness: 10.0,
    durability: 9.0,
    luxuryLevel: 5,
    priceLevel: 5,
    gradientBg: 'from-slate-900 via-[#1e1e2d] to-[#0F172A]',
    accentColor: '#E2E8F0',
    textColor: 'text-white',
    glassStyle: 'border-white/10 bg-white/5',
    renderTexture: () => (
      <svg className="w-full h-full" viewBox="0 0 200 200">
        <defs>
          <linearGradient id="quartz-base" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="50%" stopColor="#FAFAFA" />
            <stop offset="100%" stopColor="#F4F4F5" />
          </linearGradient>
          {/* Calacatta Gray Elegant Marbling Veins */}
          <linearGradient id="vein-grad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#D4D4D8" stopOpacity="0.4" />
            <stop offset="50%" stopColor="#A1A1AA" stopOpacity="0.5" />
            <stop offset="100%" stopColor="#71717A" stopOpacity="0.1" />
          </linearGradient>
        </defs>
        <rect width="200" height="200" fill="url(#quartz-base)" />
        {/* Veins */}
        <path d="M 0,20 Q 30,50 40,80 T 110,120 T 150,150 T 200,165" fill="none" stroke="url(#vein-grad)" strokeWidth="3.5" strokeLinecap="round" />
        <path d="M 35,65 Q 45,95 65,100" fill="none" stroke="url(#vein-grad)" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M 120,40 Q 150,30 180,60 T 200,90" fill="none" stroke="url(#vein-grad)" strokeWidth="2.0" strokeLinecap="round" />
        <text x="15" y="30" fill="#71717A" fontSize="10" fontFamily="monospace" fontWeight="bold" opacity="0.8">ENGINEERED CALACATTA WHITE</text>
      </svg>
    ),
    renderCabinetPreview: () => (
      <g>
        {/* Crisp White Quartz Countertop structure */}
        <rect x="20" y="55" width="160" height="225" fill="#FAFAFA" stroke="#E4E4E7" strokeWidth="2" />
        {/* Marble Veined Top Countertop Slab */}
        <rect x="15" y="20" width="170" height="35" fill="#FFFFFF" rx="1" stroke="#D4D4D8" strokeWidth="1.5" />
        {/* Elegant light grey diagonal lines on slab */}
        <path d="M 25,25 L 80,45" stroke="#A1A1AA" strokeWidth="2" opacity="0.4" />
        <path d="M 120,22 L 160,35" stroke="#A1A1AA" strokeWidth="1" opacity="0.4" />
        {/* Sleek handle-less push-to-open drawer divider lines */}
        <line x1="30" y1="110" x2="170" y2="110" stroke="#E4E4E7" strokeWidth="1.5" />
        <line x1="30" y1="180" x2="170" y2="180" stroke="#E4E4E7" strokeWidth="1.5" />
        {/* Little Sparkle */}
        <path d="M 75,32 L 77,29 L 75,26 L 73,29 Z" fill="#38BDF8" opacity="0.8" />
      </g>
    )
  }
];

export default function MaterialComparer() {
  const [activeMaterial, setActiveMaterial] = useState<Material>(MATERIALS[3]); // Default Madera Natural
  const [selectedForCompare, setSelectedForCompare] = useState<Material[]>([]);
  const [compareMode, setCompareMode] = useState<boolean>(false);
  
  // Carousel scroll ref
  const carouselRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  // Mouse tilt tracking states (per material ID)
  const [tiltStyle, setTiltStyle] = useState<Record<string, string>>({});

  // Monitor horizontal scroll of the material carousel
  const checkScroll = () => {
    if (carouselRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = carouselRef.current;
      setCanScrollLeft(scrollLeft > 5);
      setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 5);
    }
  };

  useEffect(() => {
    const el = carouselRef.current;
    if (el) {
      el.addEventListener('scroll', checkScroll);
      window.addEventListener('resize', checkScroll);
      checkScroll();
    }
    return () => {
      if (el) {
        el.removeEventListener('scroll', checkScroll);
      }
      window.removeEventListener('resize', checkScroll);
    };
  }, []);

  const scroll = (direction: 'left' | 'right') => {
    if (carouselRef.current) {
      const offset = direction === 'left' ? -320 : 320;
      carouselRef.current.scrollBy({ left: offset, behavior: 'smooth' });
    }
  };

  // 3D Isometric tilt math for premium hover reaction
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>, matId: string) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left; // x coordinate within the element
    const y = e.clientY - rect.top;  // y coordinate within the element
    
    // Convert to percentage values (-0.5 to 0.5)
    const px = (x / rect.width) - 0.5;
    const py = (y / rect.height) - 0.5;
    
    // Calculate rotation bounds (max 10 degrees tilt)
    const rotateX = (-py * 14).toFixed(2);
    const rotateY = (px * 14).toFixed(2);
    
    setTiltStyle({
      [matId]: `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.04, 1.04, 1.04)`
    });
  };

  const handleMouseLeave = (matId: string) => {
    setTiltStyle({
      [matId]: 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)'
    });
  };

  // Material selection logic
  const selectMaterial = (mat: Material) => {
    setActiveMaterial(mat);
    trackEvent('view_material_texture', {
      material_id: mat.id,
      material_name: mat.name
    });
  };

  // Toggle multi-compare selection
  const toggleCompare = (mat: Material) => {
    if (selectedForCompare.some(m => m.id === mat.id)) {
      setSelectedForCompare(prev => prev.filter(m => m.id !== mat.id));
      trackEvent('compare_material_removed', { material_id: mat.id });
    } else {
      if (selectedForCompare.length >= 3) {
        // Limit to 3 materials
        return;
      }
      setSelectedForCompare(prev => [...prev, mat]);
      trackEvent('compare_material_added', { material_id: mat.id });
    }
  };

  const handleCompareToggleMode = (mode: boolean) => {
    setCompareMode(mode);
    if (mode && selectedForCompare.length === 0) {
      // Auto pre-populate comparison with active and next material
      const nextIndex = (MATERIALS.findIndex(m => m.id === activeMaterial.id) + 1) % MATERIALS.length;
      setSelectedForCompare([activeMaterial, MATERIALS[nextIndex]]);
    }
    trackCTA(mode ? 'Entrar Modo Comparación' : 'Salir Modo Comparación', 'Material Comparer');
  };

  return (
    <section 
      id="materiales" 
      className={`min-h-screen py-24 transition-all duration-1000 ease-in-out relative overflow-hidden bg-gradient-to-b ${activeMaterial.gradientBg}`}
    >
      {/* Absolute Cinematic floating ambient lights */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        <div className="absolute top-1/4 left-1/5 w-[500px] h-[500px] rounded-full bg-blue-500/10 blur-[130px] animate-pulse" />
        <div className="absolute bottom-1/3 right-1/4 w-[600px] h-[600px] rounded-full bg-emerald-500/5 blur-[160px] animate-pulse" />
      </div>

      {/* Grid Blueprint Background Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] bg-[size:3rem_3rem] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10 flex flex-col justify-between min-h-screen">
        
        {/* SECTION HEADER */}
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end mb-12 gap-6 border-b border-white/5 pb-8">
          <div>
            <div className="flex items-center gap-2 text-sky-400 text-xs font-bold tracking-[0.3em] uppercase mb-3">
              <Sparkles className="w-4.5 h-4.5 animate-spin-slow" />
              <span>Estudio de Acabados de Lujo</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-light tracking-tighter text-white">
              Compara Nuestros <br />
              <span className="font-bold italic text-slate-100">Materiales Nobles</span>
            </h2>
          </div>

          {/* Mode Switch Tab buttons */}
          <div className="flex bg-white/5 p-1 border border-white/10 rounded-[14px] w-full sm:w-auto shrink-0">
            <button
              onClick={() => handleCompareToggleMode(false)}
              className={`flex-1 sm:flex-none px-6 py-2.5 text-xs font-bold uppercase tracking-wider transition-all rounded-[14px] ${
                !compareMode 
                  ? 'bg-[#538AEE] text-white shadow-md' 
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Ficha Individual
            </button>
            <button
              onClick={() => handleCompareToggleMode(true)}
              className={`flex-1 sm:flex-none px-6 py-2.5 text-xs font-bold uppercase tracking-wider transition-all rounded-[14px] flex items-center justify-center gap-2 ${
                compareMode 
                  ? 'bg-[#538AEE] text-white shadow-md' 
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Sliders className="w-3.5 h-3.5" />
              Comparador ({selectedForCompare.length})
            </button>
          </div>
        </div>

        {/* ================= MODE 1: INDIVIDUAL PRESTIGE PROFILE VIEW ================= */}
        {!compareMode ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch mb-12">
            
            {/* Left: Dynamic 3D interactive sample display card */}
            <div className="lg:col-span-4 flex flex-col justify-between space-y-6">
              <div className="space-y-2">
                <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400">Presione para Cambiar Textura</span>
                
                {/* Horizontal Snap-scrolling Carousel Selector */}
                <div className="relative">
                  {/* Left navigation arrow */}
                  {canScrollLeft && (
                    <button 
                      onClick={() => scroll('left')}
                      className="absolute -left-4 top-1/2 -translate-y-1/2 z-20 bg-slate-900/80 border border-white/10 text-white p-1.5 hover:bg-slate-800 transition-colors rounded-[14px]"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                  )}

                  {/* Right navigation arrow */}
                  {canScrollRight && (
                    <button 
                      onClick={() => scroll('right')}
                      className="absolute -right-4 top-1/2 -translate-y-1/2 z-20 bg-slate-900/80 border border-white/10 text-white p-1.5 hover:bg-slate-800 transition-colors rounded-[14px]"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  )}

                  {/* Carousel body */}
                  <div 
                    ref={carouselRef}
                    className="flex overflow-x-auto gap-3 pb-3 scrollbar-none snap-x snap-mandatory pointer-events-auto"
                    style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
                  >
                    {MATERIALS.map((mat) => {
                      const isActive = activeMaterial.id === mat.id;
                      return (
                        <button
                          key={mat.id}
                          onClick={() => selectMaterial(mat)}
                          className={`flex-none w-[150px] snap-start border text-left p-3 flex flex-col justify-between aspect-square relative overflow-hidden transition-all duration-300 rounded-[14px] ${
                            isActive 
                              ? 'border-[#6F9EB8] bg-white/15 shadow-xl scale-95' 
                              : 'border-white/10 bg-white/5 hover:border-white/30 hover:bg-white/10'
                          }`}
                        >
                          {/* Mini textured display corner */}
                          <div className="absolute right-0 bottom-0 w-2/3 h-2/3 opacity-30 pointer-events-none scale-125 transform translate-x-1/4 translate-y-1/4">
                            {mat.renderTexture()}
                          </div>

                          <div className="relative z-10">
                            <span className="text-[9px] uppercase tracking-widest text-slate-400 font-mono block">
                              {mat.category}
                            </span>
                            <span className="text-sm font-bold text-white block mt-1.5 leading-tight">
                              {mat.name}
                            </span>
                          </div>

                          <div className="relative z-10 flex items-center justify-between mt-4">
                            {/* Compare checklist helper pin */}
                            <div 
                              onClick={(e) => {
                                e.stopPropagation();
                                toggleCompare(mat);
                              }}
                              className={`p-1 border rounded-[14px] transition-all ${
                                selectedForCompare.some(m => m.id === mat.id)
                                  ? 'border-[#538AEE] bg-[#538AEE] text-white'
                                  : 'border-white/25 text-white/50 hover:border-white'
                              }`}
                            >
                              {selectedForCompare.some(m => m.id === mat.id) ? (
                                <Check className="w-3 h-3" />
                              ) : (
                                <Plus className="w-3 h-3" />
                              )}
                            </div>
                            <span className="text-[10px] text-white/60 font-medium">Comparar</span>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Huge Realistic physical material slab with 3D Parallax Tilt effect on hover */}
              <div 
                className="w-full aspect-square relative overflow-hidden cursor-pointer bg-[#000]/20 border border-white/10 shadow-2xl group transition-all rounded-[14px]"
                onMouseMove={(e) => handleMouseMove(e, activeMaterial.id)}
                onMouseLeave={() => handleMouseLeave(activeMaterial.id)}
                style={{
                  transform: tiltStyle[activeMaterial.id] || 'perspective(1000px) rotateX(0) rotateY(0) scale3d(1, 1, 1)',
                  transition: 'transform 0.1s ease-out, box-shadow 0.3s'
                }}
              >
                {/* Texture render filling block */}
                <div className="absolute inset-0 w-full h-full transform scale-100 group-hover:scale-105 transition-transform duration-700">
                  {activeMaterial.renderTexture()}
                </div>

                {/* Elegant Glassmorphic Overlay info panel on bottom */}
                <div className="absolute bottom-0 inset-x-0 bg-black/40 backdrop-blur-md p-4 border-t border-white/10 flex justify-between items-center">
                  <div>
                    <span className="text-[9px] font-mono uppercase tracking-widest text-slate-300 block">Muestra de Poro Real</span>
                    <span className="text-base font-bold text-white tracking-tight">{activeMaterial.name}</span>
                  </div>
                  <div className="flex items-center gap-1 bg-white/10 px-2 py-1 border border-white/5">
                    <Maximize2 className="w-3.5 h-3.5 text-slate-300" />
                    <span className="text-[9px] uppercase tracking-widest text-slate-300 font-mono">Zoom</span>
                  </div>
                </div>

                {/* Soft glow highlight that reacts to cursor */}
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_var(--x,_50%)_var(--y,_50%),rgba(255,255,255,0.12)_0%,transparent_55%)] pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
            </div>

            {/* Center: Live-switching architectural furniture render preview */}
            <div className="lg:col-span-4 flex flex-col justify-center items-center bg-black/20 border border-white/5 p-8 relative overflow-hidden min-h-[350px] rounded-[14px]">
              <div className="absolute inset-0 bg-gradient-to-tr from-slate-950/40 to-transparent pointer-events-none" />
              
              {/* Overlay context */}
              <div className="absolute top-4 left-4 z-10">
                <span className="text-[10px] font-bold tracking-widest text-slate-400 block uppercase">Simulación 2D de Acabado</span>
                <span className="text-xs text-white/80">Estructura Modular de Ebanistería</span>
              </div>

              {/* Dynamic Vector Cabinet Model representation */}
              <div className="w-full max-w-[220px] aspect-[4/5] drop-shadow-[0_25px_45px_rgba(0,0,0,0.5)] transform hover:scale-105 transition-transform duration-500 relative flex items-center justify-center">
                <AnimatePresence mode="wait">
                  <motion.svg 
                    key={activeMaterial.id}
                    initial={{ opacity: 0, scale: 0.95, rotateY: 15 }}
                    animate={{ opacity: 1, scale: 1, rotateY: 0 }}
                    exit={{ opacity: 0, scale: 0.95, rotateY: -15 }}
                    transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                    className="w-full h-full"
                    viewBox="0 0 200 300"
                  >
                    {activeMaterial.renderCabinetPreview()}
                  </motion.svg>
                </AnimatePresence>
              </div>

              {/* Dynamic finish explanation text on bottom */}
              <div className="text-center mt-6 relative z-10 max-w-xs">
                <p className="text-xs text-slate-300 font-light leading-relaxed italic">
                  &ldquo;Aprecie cómo el acabado de <strong className="text-white font-bold">{activeMaterial.name}</strong> realza la solidez de las uniones y los cantos de la cocina.&rdquo;
                </p>
              </div>
            </div>

            {/* Right: Architectural Profile Detail specification panel */}
            <div className="lg:col-span-4 flex flex-col justify-between">
              
              {/* Premium Spec Card Sheet */}
              <div className="border border-white/10 bg-slate-900/40 backdrop-blur-xl p-6 relative overflow-hidden flex-1 flex flex-col justify-between rounded-[14px]">
                
                <div className="space-y-6">
                  <div>
                    <span className="text-[10px] font-bold text-[#6F9EB8] uppercase tracking-widest font-mono">Ficha de Ingeniería</span>
                    <h3 className="text-2xl font-bold text-white tracking-tight mt-1">{activeMaterial.name}</h3>
                    <p className="text-slate-400 text-xs font-light leading-relaxed mt-2">{activeMaterial.description}</p>
                  </div>

                  {/* Quantitative metrics (Animated Progress Bars) */}
                  <div className="space-y-3.5">
                    <span className="text-[9px] font-bold uppercase tracking-wider text-slate-500 block">Métricas de Resistencia & Presencia</span>
                    
                    {/* Metra 1: Humedad */}
                    <div className="space-y-1">
                      <div className="flex justify-between items-center text-xs text-slate-300">
                        <span className="flex items-center gap-1.5"><Droplet className="w-3.5 h-3.5 text-blue-400" /> Resistencia a la Humedad</span>
                        <span className="font-mono font-bold text-blue-400">{(activeMaterial.moistureResistance * 10).toFixed(0)}%</span>
                      </div>
                      <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                        <motion.div 
                          initial={{ width: 0 }}
                          animate={{ width: `${activeMaterial.moistureResistance * 10}%` }}
                          transition={{ duration: 1, ease: "easeOut" }}
                          className="h-full bg-blue-500 rounded-full"
                        />
                      </div>
                    </div>

                    {/* Metra 2: Calor */}
                    <div className="space-y-1">
                      <div className="flex justify-between items-center text-xs text-slate-300">
                        <span className="flex items-center gap-1.5"><Flame className="w-3.5 h-3.5 text-orange-400" /> Tolerancia Térmica (Calor)</span>
                        <span className="font-mono font-bold text-orange-400">{(activeMaterial.heatResistance * 10).toFixed(0)}%</span>
                      </div>
                      <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                        <motion.div 
                          initial={{ width: 0 }}
                          animate={{ width: `${activeMaterial.heatResistance * 10}%` }}
                          transition={{ duration: 1, delay: 0.1, ease: "easeOut" }}
                          className="h-full bg-orange-500 rounded-full"
                        />
                      </div>
                    </div>

                    {/* Metra 3: Limpieza */}
                    <div className="space-y-1">
                      <div className="flex justify-between items-center text-xs text-slate-300">
                        <span className="flex items-center gap-1.5"><Layers className="w-3.5 h-3.5 text-emerald-400" /> Higiene / Facilidad de Limpieza</span>
                        <span className="font-mono font-bold text-emerald-400">{(activeMaterial.cleanliness * 10).toFixed(0)}%</span>
                      </div>
                      <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                        <motion.div 
                          initial={{ width: 0 }}
                          animate={{ width: `${activeMaterial.cleanliness * 10}%` }}
                          transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
                          className="h-full bg-emerald-500 rounded-full"
                        />
                      </div>
                    </div>

                    {/* Metra 4: Durabilidad */}
                    <div className="space-y-1">
                      <div className="flex justify-between items-center text-xs text-slate-300">
                        <span className="flex items-center gap-1.5"><Hammer className="w-3.5 h-3.5 text-amber-400" /> Durabilidad Estructural</span>
                        <span className="font-mono font-bold text-amber-400">{(activeMaterial.durability * 10).toFixed(0)}%</span>
                      </div>
                      <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                        <motion.div 
                          initial={{ width: 0 }}
                          animate={{ width: `${activeMaterial.durability * 10}%` }}
                          transition={{ duration: 1, delay: 0.3, ease: "easeOut" }}
                          className="h-full bg-amber-500 rounded-full"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Stars representation */}
                  <div className="grid grid-cols-2 gap-4 border-t border-white/5 pt-4">
                    <div>
                      <span className="text-[10px] text-slate-500 uppercase tracking-widest font-mono">Nivel de Lujo</span>
                      <div className="flex gap-0.5 mt-1">
                        {Array.from({ length: 5 }).map((_, idx) => (
                          <Star 
                            key={idx} 
                            className={`w-3.5 h-3.5 ${
                              idx < activeMaterial.luxuryLevel ? 'fill-amber-400 text-amber-400' : 'text-slate-700'
                            }`} 
                          />
                        ))}
                      </div>
                    </div>
                    <div>
                      <span className="text-[10px] text-slate-500 uppercase tracking-widest font-mono">Rango de Inversión</span>
                      <div className="flex gap-0.5 mt-1">
                        {Array.from({ length: 5 }).map((_, idx) => (
                          <DollarSign 
                            key={idx} 
                            className={`w-3.5 h-3.5 ${
                              idx < activeMaterial.priceLevel ? 'text-emerald-400 font-bold' : 'text-slate-700'
                            }`} 
                          />
                        ))}
                      </div>
                    </div>
                  </div>

                </div>

                {/* Pros list */}
                <div className="mt-6 pt-4 border-t border-white/5 space-y-3">
                  <span className="text-[9px] font-bold uppercase tracking-wider text-emerald-400 block">Ventajas Destacadas</span>
                  <div className="space-y-1.5">
                    {activeMaterial.advantages.map((adv, idx) => (
                      <div key={idx} className="flex gap-2 text-xs text-slate-300">
                        <Check className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5" />
                        <span className="font-light">{adv}</span>
                      </div>
                    ))}
                  </div>
                </div>

              </div>

            </div>

          </div>
        ) : (
          
          // ================= MODE 2: SYNCHRONIZED MULTI-MATERIAL COMPARATOR =================
          <div className="mb-12 space-y-8">
            {/* Comparer Header and selector checklist */}
            <div className="bg-white/5 border border-white/10 p-5 flex flex-col md:flex-row justify-between items-center gap-4 rounded-[14px]">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-[#538AEE]/10 border border-[#538AEE]/20 text-[#538AEE] flex items-center justify-center rounded-[14px]">
                  <Sliders className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white uppercase tracking-wider">Comparador Arquitectónico</h4>
                  <p className="text-xs text-slate-400 font-light mt-0.5">Seleccione hasta 3 materiales de la lista inferior para sincronizar métricas.</p>
                </div>
              </div>

              {/* Active selections list to easily remove */}
              <div className="flex flex-wrap gap-2 items-center">
                {selectedForCompare.length === 0 ? (
                  <span className="text-xs text-amber-400 font-bold tracking-tight">Sin materiales seleccionados. Presione abajo para agregar.</span>
                ) : (
                  <>
                    <span className="text-[10px] uppercase tracking-wider text-slate-500 font-bold">Seleccionados:</span>
                    {selectedForCompare.map(mat => (
                      <div key={mat.id} className="flex items-center gap-1.5 bg-white/10 px-2.5 py-1 border border-white/10 text-xs text-white rounded-[14px]">
                        <span className="font-medium text-[11px]">{mat.name}</span>
                        <button 
                          onClick={() => toggleCompare(mat)}
                          className="text-slate-400 hover:text-white transition-colors p-0.5"
                        >
                          <Trash2 className="w-3 h-3" />
                        </button>
                      </div>
                    ))}
                    {selectedForCompare.length > 0 && (
                      <button
                        onClick={() => {
                          setSelectedForCompare([]);
                          trackEvent('compare_cleared');
                        }}
                        className="text-xs text-slate-400 hover:text-white flex items-center gap-1 underline underline-offset-4 ml-2"
                      >
                        <RotateCcw className="w-3.5 h-3.5" /> Limpiar
                      </button>
                    )}
                  </>
                )}
              </div>
            </div>

            {/* Quick addition drawer */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
              {MATERIALS.map(mat => {
                const isSelected = selectedForCompare.some(m => m.id === mat.id);
                return (
                  <button
                    key={mat.id}
                    onClick={() => toggleCompare(mat)}
                    disabled={!isSelected && selectedForCompare.length >= 3}
                    className={`p-3 text-left border flex flex-col justify-between gap-4 transition-all duration-300 rounded-[14px] ${
                      isSelected 
                        ? 'border-[#6F9EB8] bg-[#6F9EB8]/10 text-white font-bold' 
                        : selectedForCompare.length >= 3 
                          ? 'border-white/5 bg-white/2 opacity-40 cursor-not-allowed'
                          : 'border-white/10 bg-white/5 hover:border-[#6F9EB8]/30 hover:bg-white/10 text-slate-300'
                    }`}
                  >
                    <div className="text-[9px] uppercase tracking-widest text-slate-400 font-mono">
                      {mat.category}
                    </div>
                    <div className="flex justify-between items-center w-full">
                      <span className="text-xs font-bold truncate pr-2">{mat.name}</span>
                      <div className={`w-4.5 h-4.5 border text-xs flex items-center justify-center shrink-0 rounded-[14px] ${
                        isSelected ? 'border-[#6F9EB8] bg-[#6F9EB8] text-white' : 'border-white/20'
                      }`}>
                        {isSelected ? <Check className="w-3 h-3" /> : <Plus className="w-3 h-3" />}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Sized side-by-side card grid comparison */}
            {selectedForCompare.length > 0 ? (
              <div className={`grid grid-cols-1 md:grid-cols-${selectedForCompare.length === 1 ? '1' : selectedForCompare.length === 2 ? '2' : '3'} gap-6 items-stretch`}>
                <AnimatePresence mode="popLayout">
                  {selectedForCompare.map((mat) => (
                    <motion.div
                      key={mat.id}
                      layout
                      initial={{ opacity: 0, y: 30 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                      className="border border-white/10 bg-slate-900/50 backdrop-blur-md p-6 flex flex-col justify-between space-y-6 rounded-[14px]"
                    >
                      <div>
                        {/* Realistic Micro Texture rendering */}
                        <div className="w-full h-28 border border-white/10 relative overflow-hidden mb-4 rounded-[14px]">
                          <div className="absolute inset-0 w-full h-full scale-100">
                            {mat.renderTexture()}
                          </div>
                          <div className="absolute top-2 right-2 bg-slate-950/80 px-2 py-0.5 text-[8px] font-mono uppercase tracking-widest text-slate-300 border border-white/10 rounded-[14px]">
                            {mat.category}
                          </div>
                        </div>

                        <div>
                          <h3 className="text-xl font-bold text-white tracking-tight">{mat.name}</h3>
                          <p className="text-[11px] text-slate-400 font-light mt-1.5 leading-relaxed italic">&ldquo;{mat.tagline}&rdquo;</p>
                        </div>

                        {/* Animated progress indicators */}
                        <div className="space-y-3 pt-6 border-t border-white/5 mt-6">
                          
                          {/* Metra 1: Humedad */}
                          <div className="space-y-1">
                            <div className="flex justify-between items-center text-[11px]">
                              <span className="text-slate-400 flex items-center gap-1"><Droplet className="w-3 h-3 text-blue-400" /> Resistencia Humedad</span>
                              <span className="font-mono text-blue-400 font-bold">{(mat.moistureResistance * 10).toFixed(0)}%</span>
                            </div>
                            <div className="h-1 bg-white/5 rounded-full overflow-hidden">
                              <div className="h-full bg-blue-500 rounded-full" style={{ width: `${mat.moistureResistance * 10}%` }} />
                            </div>
                          </div>

                          {/* Metra 2: Calor */}
                          <div className="space-y-1">
                            <div className="flex justify-between items-center text-[11px]">
                              <span className="text-slate-400 flex items-center gap-1"><Flame className="w-3 h-3 text-orange-400" /> Resistencia Calor</span>
                              <span className="font-mono text-orange-400 font-bold">{(mat.heatResistance * 10).toFixed(0)}%</span>
                            </div>
                            <div className="h-1 bg-white/5 rounded-full overflow-hidden">
                              <div className="h-full bg-orange-500 rounded-full" style={{ width: `${mat.heatResistance * 10}%` }} />
                            </div>
                          </div>

                          {/* Metra 3: Limpieza */}
                          <div className="space-y-1">
                            <div className="flex justify-between items-center text-[11px]">
                              <span className="text-slate-400 flex items-center gap-1"><Layers className="w-3 h-3 text-emerald-400" /> Facilidad Limpieza</span>
                              <span className="font-mono text-emerald-400 font-bold">{(mat.cleanliness * 10).toFixed(0)}%</span>
                            </div>
                            <div className="h-1 bg-white/5 rounded-full overflow-hidden">
                              <div className="h-full bg-emerald-500 rounded-full" style={{ width: `${mat.cleanliness * 10}%` }} />
                            </div>
                          </div>

                          {/* Metra 4: Durabilidad */}
                          <div className="space-y-1">
                            <div className="flex justify-between items-center text-[11px]">
                              <span className="text-slate-400 flex items-center gap-1"><Hammer className="w-3 h-3 text-amber-400" /> Durabilidad</span>
                              <span className="font-mono text-amber-400 font-bold">{(mat.durability * 10).toFixed(0)}%</span>
                            </div>
                            <div className="h-1 bg-white/5 rounded-full overflow-hidden">
                              <div className="h-full bg-amber-500 rounded-full" style={{ width: `${mat.durability * 10}%` }} />
                            </div>
                          </div>

                        </div>

                        {/* Financial and luxury metrics */}
                        <div className="grid grid-cols-2 gap-4 border-t border-white/5 pt-4 mt-4">
                          <div>
                            <span className="text-[9px] text-slate-500 uppercase tracking-widest font-mono">Lujo Estético</span>
                            <div className="flex gap-0.5 mt-0.5">
                              {Array.from({ length: 5 }).map((_, idx) => (
                                <Star 
                                  key={idx} 
                                  className={`w-3 h-3 ${
                                    idx < mat.luxuryLevel ? 'fill-amber-400 text-amber-400' : 'text-slate-700'
                                  }`} 
                                />
                              ))}
                            </div>
                          </div>
                          <div>
                            <span className="text-[9px] text-slate-500 uppercase tracking-widest font-mono">Precio Relativo</span>
                            <div className="flex gap-0.5 mt-0.5">
                              {Array.from({ length: 5 }).map((_, idx) => (
                                <DollarSign 
                                  key={idx} 
                                  className={`w-3 h-3 ${
                                    idx < mat.priceLevel ? 'text-emerald-400 font-bold' : 'text-slate-700'
                                  }`} 
                                />
                              ))}
                            </div>
                          </div>
                        </div>

                        {/* Detailed pros/cons */}
                        <div className="space-y-4 border-t border-white/5 pt-4 mt-4">
                          <div>
                            <span className="text-[9px] text-slate-500 uppercase tracking-widest font-mono block mb-1">Aplicaciones de Planta</span>
                            <div className="flex flex-wrap gap-1">
                              {mat.applications.map((app, aIdx) => (
                                <span key={aIdx} className="text-[9px] bg-white/5 px-2 py-0.5 border border-white/5 text-slate-300">
                                  {app}
                                </span>
                              ))}
                            </div>
                          </div>

                          <div className="space-y-1.5">
                            <span className="text-[9px] font-bold uppercase tracking-wider text-emerald-400 block">Pros</span>
                            <p className="text-[11px] text-slate-300 font-light leading-relaxed">{mat.advantages[0]}</p>
                            <p className="text-[11px] text-slate-300 font-light leading-relaxed">{mat.advantages[1]}</p>
                          </div>

                          <div className="space-y-1.5">
                            <span className="text-[9px] font-bold uppercase tracking-wider text-rose-400 block">Contras</span>
                            <p className="text-[11px] text-slate-300 font-light leading-relaxed">{mat.disadvantages[0]}</p>
                          </div>

                          <div className="border-t border-white/5 pt-3 mt-3 text-[11px] text-slate-400">
                            <span className="font-bold text-slate-300">Garantía:</span> {mat.guarantee}
                          </div>
                        </div>
                      </div>

                      {/* Remove button */}
                      <button
                        onClick={() => toggleCompare(mat)}
                        className="w-full py-2.5 bg-white/5 hover:bg-rose-500/10 border border-white/10 hover:border-rose-500/20 text-xs font-bold uppercase tracking-wider transition-all text-slate-400 hover:text-rose-400 rounded-[14px] flex items-center justify-center gap-1.5"
                      >
                        <Trash2 className="w-3.5 h-3.5" /> Quitar de la Comparativa
                      </button>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
            ) : (
              <div className="py-24 text-center border border-dashed border-white/15 bg-white/2 max-w-xl mx-auto flex flex-col items-center justify-center space-y-4 rounded-[14px]">
                <Info className="w-8 h-8 text-slate-500" />
                <div>
                  <h5 className="text-base font-bold text-slate-200">Ningún Material Seleccionado</h5>
                  <p className="text-xs text-slate-500 mt-1 max-w-sm mx-auto font-light leading-relaxed">
                    Presione en cualquiera de los botones de arriba para añadirlos a las tarjetas de comparación sincronizadas.
                  </p>
                </div>
              </div>
            )}
          </div>

        )}

        {/* BOTTOM METADATA & CTA ACTION FOOTER */}
        <div className="border-t border-white/5 pt-8 mt-12 flex flex-col md:flex-row justify-between items-center gap-6 pb-4">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-white/5 border border-white/10 flex items-center justify-center rounded-[14px] text-white/70">
              <ShieldAlert className="w-4.5 h-4.5" />
            </div>
            <div>
              <span className="text-[10px] font-mono uppercase text-slate-500 block">Normativas de Planta</span>
              <span className="text-xs text-slate-300 font-light">Todas las muestras cumplen con la norma ISO-9001 de durabilidad estructural.</span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto">
            <button
              onClick={() => {
                const el = document.getElementById('calculadora');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
                trackCTA('Calcular Presupuesto con Materiales', 'Material Comparer');
              }}
              className="w-full sm:w-auto h-[56px] px-8 border border-white/25 hover:border-white text-white font-bold text-xs tracking-widest uppercase transition-all rounded-[14px] hover:-translate-y-0.5 text-center flex items-center justify-center"
            >
              Calcular Presupuesto Completo
            </button>
            <a
              href="#contacto"
              onClick={() => trackCTA('Solicitar Muestra Física', 'Material Comparer')}
              className="w-full sm:w-auto h-[56px] px-8 bg-[#6F9EB8] hover:bg-[#6F9EB8]/90 text-white font-bold text-xs tracking-widest uppercase transition-all rounded-[14px] hover:-translate-y-0.5 text-center shadow-lg flex items-center justify-center"
            >
              Solicitar Muestra Física
            </a>
          </div>
        </div>

      </div>
    </section>
  );
}
