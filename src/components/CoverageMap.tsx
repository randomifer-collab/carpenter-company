import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  MapPin, 
  ShieldCheck, 
  Truck, 
  Compass, 
  CheckCircle2, 
  ChevronRight, 
  Info, 
  Navigation, 
  Locate,
  Clock,
  Milestone
} from 'lucide-react';
import { trackCTA, trackEvent } from '../lib/analytics';


interface Zone {
  id: string;
  name: string;
  description: string;
  type: 'principal' | 'extendida';
  deliveryTime: string;
  freightCost: string;
  sectors: string[];
}

const COVERAGE_ZONES: Zone[] = [
  {
    id: 'z1',
    name: 'Provincia Peravia (Sede / Taller)',
    description: 'Nuestra cuna y taller central de ebanistería fina. Cada mueble se diseña y fabrica aquí con los más altos estándares de calidad europeos.',
    type: 'principal',
    deliveryTime: 'Entrega Express en 24h',
    freightCost: '¡Sin Costo / Flete Gratis!',
    sectors: ['Baní Centro', 'Matanzas', 'Sombrero', 'Nizao', 'Paya', 'Las Salinas']
  },
  {
    id: 'z2',
    name: 'Gran Santo Domingo & Distrito Nacional',
    description: 'Zona de alta presencia diaria. Ofrecemos fletes propios con camiones acolchados para trasladar e instalar sus proyectos de cocinas y closets premium con cuidado absoluto.',
    type: 'principal',
    deliveryTime: '24-48 horas post-fabricación',
    freightCost: 'Flete Premium Gratis',
    sectors: ['Piantini', 'Naco', 'Bella Vista', 'Arroyo Hondo', 'Anacaona', 'Gazcue']
  },
  {
    id: 'z3',
    name: 'Zona Norte / Región Cibao',
    description: 'Atención especializada y fletes recurrentes semanales para llevar la máxima elegancia y precisión arquitectónica a los hogares del norte del país.',
    type: 'principal',
    deliveryTime: '48-72 horas programado',
    freightCost: 'Instalación Incluida',
    sectors: ['Santiago', 'La Vega', 'San Francisco de Macorís', 'Moca', 'Puerto Plata', 'Jarabacoa']
  },
  {
    id: 'z4',
    name: 'Zona Este / Villas & Proyectos Turísticos',
    description: 'Especialistas en el desarrollo de mobiliario modular de alta gama para villas vacacionales, apartamentos costeros y complejos residenciales exclusivos.',
    type: 'extendida',
    deliveryTime: 'Programación Especial',
    freightCost: 'Flete Preferencial Especial',
    sectors: ['Punta Cana Resort', 'Cap Cana', 'Casa de Campo', 'Bávaro', 'Las Terrenas (Samaná)', 'La Romana']
  }
];

export default function CoverageMap() {
  const [selectedZone, setSelectedZone] = useState<Zone>(COVERAGE_ZONES[0]);
  const [hoveredZone, setHoveredZone] = useState<Zone | null>(null);
  const [activePin, setActivePin] = useState<string | null>('z1');

  // Routing and geolocation states
  const [showRoute, setShowRoute] = useState(false);
  const [geoState, setGeoState] = useState<'idle' | 'loading' | 'success' | 'fallback'>('idle');
  const [userCoords, setUserCoords] = useState<{ lat: number; lng: number } | null>(null);
  const [routeInfo, setRouteInfo] = useState<{
    distance: string;
    time: string;
    originName: string;
    routeSteps: string[];
    svgStartPoint: { x: number; y: number };
  } | null>(null);

  const getZonePercentX = (id: string) => {
    switch (id) {
      case 'z1': return 53.3; // Peravia (Bani)
      case 'z2': return 63.3; // Santo Domingo
      case 'z3': return 48.3; // Cibao
      case 'z4': return 81.6; // Zona Este
      default: return 50;
    }
  };

  const getZonePercentY = (id: string) => {
    switch (id) {
      case 'z1': return 63.4; // Peravia
      case 'z2': return 60.5; // Santo Domingo
      case 'z3': return 34.3; // Cibao
      case 'z4': return 51.4; // Zona Este
      default: return 50;
    }
  };

  const handleZoneSelect = (zone: Zone) => {
    setSelectedZone(zone);
    setActivePin(zone.id);

    // Track zone selection in GA4
    trackEvent('select_coverage_zone', {
      zone_id: zone.id,
      zone_name: zone.name,
      zone_type: zone.type
    });
  };

  // Haversine formula to calculate distance in km to Baní, Peravia (18.2778, -70.3311)
  const calculateDistanceToBani = (lat: number, lng: number) => {
    const BANI_LAT = 18.2778;
    const BANI_LNG = -70.3311;
    const R = 6371; // Earth's radius in km
    const dLat = (BANI_LAT - lat) * (Math.PI / 180);
    const dLng = (BANI_LNG - lng) * (Math.PI / 180);
    const a = 
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(lat * (Math.PI / 180)) * Math.cos(BANI_LAT * (Math.PI / 180)) * 
      Math.sin(dLng / 2) * Math.sin(dLng / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return Math.round(R * c);
  };

  const triggerGeolocation = () => {
    if (showRoute) {
      // Toggle off if already showing
      setShowRoute(false);
      setGeoState('idle');
      return;
    }

    setGeoState('loading');
    
    // Track geolocator CTA clicked in GA4
    trackCTA('Trazar Ruta de Flete', 'Mapa de Cobertura');
    
    if (!navigator.geolocation) {
      applyFallbackRoute("Geolocalización no soportada por el navegador");
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        setUserCoords({ lat: latitude, lng: longitude });

        // Verify if coordinates are reasonably inside/near Dominican Republic (approx DR bounds)
        // Lat: 17.5 to 20.0, Lng: -72.0 to -68.0
        const isNearDR = latitude >= 17.0 && latitude <= 20.5 && longitude >= -72.5 && longitude <= -67.5;

        if (isNearDR) {
          const distance = calculateDistanceToBani(latitude, longitude);
          const estTimeMin = Math.round(distance * 1.2 + 15); // formula for rough travel time factoring Caribbean roads
          const hours = Math.floor(estTimeMin / 60);
          const mins = estTimeMin % 60;
          const timeStr = hours > 0 ? `${hours}h ${mins}m` : `${mins} min`;

          setRouteInfo({
            distance: `${distance} km`,
            time: timeStr,
            originName: 'Su ubicación actual (GPS)',
            routeSteps: [
              'Tome la autopista principal más cercana con dirección al Sur/Suroeste.',
              'Incorpórese a la Autopista Duarte o Autopista 6 de Noviembre con rumbo a San Cristóbal.',
              'Continúe por la Carretera Sánchez (Autopista #2) directo hacia el Oeste.',
              'Cruce el río Nizao e ingrese a la Provincia Peravia.',
              'Llegue al Taller Central y Oficinas de Carpenter Company en la Av. Fabio F. Herrera, Baní.'
            ],
            // Map coordinate interpolation (approximate based on user distance & direction)
            // Santo Domingo is roughly east, Santiago is north. Let's interpolate based on actual bearing
            svgStartPoint: {
              x: 320 + (longitude - (-70.3311)) * 40,
              y: 222 - (latitude - 18.2778) * 40
            }
          });
          setGeoState('success');
          setShowRoute(true);
        } else {
          // If user is far away (e.g. Europe, USA, Mexico), simulate a route from Santo Domingo (Las Américas Airport/Distrito Nacional)
          applyFallbackRoute("Ubicación fuera de cobertura. Simulación de ruta activa.");
        }
      },
      (error) => {
        applyFallbackRoute(`Permiso denegado o error: ${error.message}`);
      },
      { timeout: 8000 }
    );
  };

  const applyFallbackRoute = (reason: string) => {
    console.log("Fallback route applied:", reason);
    // Simulate from Santo Domingo (Polanco / Piantini area)
    setRouteInfo({
      distance: '63 km',
      time: '1h 12m',
      originName: 'Santo Domingo (Centro / Distrito Nacional)',
      routeSteps: [
        'Salga de Santo Domingo por el distribuidor de la Av. 27 de Febrero / Prolongación 27.',
        'Incorpórese a la autopista de peaje moderna Autopista 6 de Noviembre con dirección Suroeste.',
        'Siga recto superando el peaje y el bypass de San Cristóbal.',
        'Continúe por la Carretera Sánchez (RD-2) cruzando las hermosas llanuras del sur.',
        'Gire a la izquierda en la entrada de Baní rumbo al Taller Central de Carpenter Company.'
      ],
      svgStartPoint: { x: 380, y: 212 } // Santo Domingo coordinate
    });
    setGeoState('failed');
    setShowRoute(true);
  };

  return (
    <section id="cobertura" className="py-24 bg-white border-b border-[#CACACB]/30 relative overflow-hidden">
      {/* Dynamic Keyframes injected for animated marching ants route flow */}
      <style>{`
        @keyframes route-flow {
          to {
            stroke-dashoffset: -20;
          }
        }
        .animate-route-flow {
          animation: route-flow 1.2s linear infinite;
        }
      `}</style>

      {/* Decorative Grid Lines to match Architectural Theme */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#CACADE_1px,transparent_1px),linear-gradient(to_bottom,#CACADE_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-20 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10 font-sans">
        
        {/* Section Header */}
        <div className="text-center mb-16 md:mb-20 space-y-4">
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex items-center justify-center gap-3 mb-2"
          >
            <div className="h-[1px] w-12 bg-[#6F9EB8]/30" />
            <span className="text-[12px] font-bold tracking-[0.3em] uppercase text-[#6F9EB8]">Presencia Nacional</span>
            <div className="h-[1px] w-12 bg-[#6F9EB8]/30" />
          </motion.div>

          <motion.h2 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl md:text-5xl font-extrabold tracking-tight text-[#000000] font-sans"
          >
            Nuestras Áreas de <br />
            <span className="font-extrabold text-[#538AEE] italic">Cobertura e Instalación</span>
          </motion.h2>

          <motion.p 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-[#34344F]/80 max-w-2xl mx-auto font-light leading-relaxed text-sm md:text-base"
          >
            Garantizamos la entrega y el montaje impecable de su mobiliario premium en toda la República Dominicana. Desde nuestro taller central en Baní coordinamos logística propia a nivel nacional.
          </motion.p>
        </div>

        {/* Dynamic Map & Info Container Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          
          {/* Left Side: Dynamic Interactive SVG Map Visualization */}
          <div className="lg:col-span-7 flex flex-col justify-between bg-[#CACADE]/10 border border-[#CACACB]/50 p-6 md:p-8 rounded-[14px] relative min-h-[440px] lg:min-h-[540px] shadow-sm">
            
            {/* Map Header / Status Bar */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between pb-4 border-b border-[#CACACB]/40 gap-3">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#58DB98] animate-pulse" />
                <span className="text-[11px] font-bold uppercase tracking-widest text-[#34344F] font-sans">
                  {showRoute ? 'Ruta de Entrega Trazada' : 'Sistema de Cobertura Activo'}
                </span>
              </div>
              <div className="text-[10px] font-mono text-[#34344F]/60">
                Sede Central: Av. Fabio F. Herrera, Baní • 18.2778° N, 70.3311° W
              </div>
            </div>

            {/* Stylized Vector Architectural Map Container */}
            <div className="relative flex-1 flex items-center justify-center py-8">
              {/* Minimal Architectural Compass */}
              <div className="absolute top-2 right-2 text-[#6F9EB8]/60 opacity-60 flex flex-col items-center">
                <Compass className="w-8 h-8 stroke-1" />
                <span className="text-[8px] font-mono mt-1">N</span>
              </div>

              {/* Tooltip Overlay */}
              <AnimatePresence>
                {hoveredZone && !showRoute && (
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 8, scale: 0.95 }}
                    transition={{ duration: 0.15 }}
                    style={{
                      left: `${getZonePercentX(hoveredZone.id)}%`,
                      top: `${getZonePercentY(hoveredZone.id) - 4}%`,
                      transform: 'translate(-50%, -100%)',
                    }}
                    className="absolute z-30 pointer-events-none bg-[#213B54] text-white p-4 shadow-xl border border-[#6F9EB8]/30 rounded-[14px] min-w-[210px] font-sans"
                  >
                    <div className="text-[9px] uppercase tracking-widest text-[#CACADE] font-bold mb-1">
                      {hoveredZone.type === 'principal' ? 'Cobertura Directa' : 'Cobertura Especial'}
                    </div>
                    <div className="text-xs font-bold text-white mb-2">{hoveredZone.name}</div>
                    <div className="space-y-1 text-[10px] border-t border-white/10 pt-1.5">
                      <div className="flex justify-between gap-4">
                        <span className="text-[#CACADE]">Entrega:</span>
                        <span className="text-white font-medium">{hoveredZone.deliveryTime}</span>
                      </div>
                      <div className="flex justify-between gap-4">
                        <span className="text-[#CACADE]">Flete:</span>
                        <span className="text-[#58DB98] font-bold">{hoveredZone.freightCost}</span>
                      </div>
                    </div>
                    {/* Tooltip Arrow */}
                    <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-[100%] w-0 h-0 border-l-[6px] border-l-transparent border-r-[6px] border-r-transparent border-t-[6px] border-t-[#213B54]" />
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Route Marker Tooltip overlay (when route is computed) */}
              <AnimatePresence>
                {showRoute && routeInfo && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="absolute top-4 left-4 z-20 bg-[#213B54] text-white p-4 shadow-xl border border-[#6F9EB8]/30 rounded-[14px] max-w-[280px] font-sans"
                  >
                    <div className="flex items-center gap-1.5 mb-2 text-[#538AEE] font-bold text-[10px] tracking-widest uppercase">
                      <Navigation className="w-3.5 h-3.5 animate-bounce text-[#6F9EB8]" />
                      <span>LOGÍSTICA DE ACCESO</span>
                    </div>
                    <div className="space-y-3">
                      <div>
                        <div className="text-[10px] text-[#CACADE]">Desde:</div>
                        <div className="text-xs font-bold text-white truncate">{routeInfo.originName}</div>
                      </div>
                      <div>
                        <div className="text-[10px] text-[#CACADE]">Destino Sede:</div>
                        <div className="text-xs font-bold text-white">Av. Fabio Herrera, Baní, Peravia</div>
                      </div>
                      <div className="grid grid-cols-2 gap-4 border-t border-white/10 pt-2.5 mt-2">
                        <div className="flex items-center gap-1.5">
                          <Milestone className="w-4 h-4 text-[#CACADE] shrink-0" />
                          <div>
                            <div className="text-[9px] text-[#CACADE]">Distancia</div>
                            <div className="text-xs font-bold text-[#538AEE]">{routeInfo.distance}</div>
                          </div>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <Clock className="w-4 h-4 text-[#CACADE] shrink-0" />
                          <div>
                            <div className="text-[9px] text-[#CACADE]">Duración Est.</div>
                            <div className="text-xs font-bold text-white">{routeInfo.time}</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* The Styled SVG Map of Dominican Republic Coverage */}
              <svg 
                viewBox="0 0 600 350" 
                className="w-full max-w-[500px] h-auto drop-shadow-sm"
                style={{ filter: 'drop-shadow(0px 8px 24px rgba(33,59,84,0.06))' }}
              >
                {/* Grid Grid background pattern lines */}
                <defs>
                  <pattern id="map-grid" width="20" height="20" patternUnits="userSpaceOnUse">
                    <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#CACACB" strokeWidth="0.5" />
                  </pattern>
                </defs>
                <rect width="100%" height="100%" fill="url(#map-grid)" opacity="0.3" />

                {/* Concentric rings centered on Peravia (Bani) to show radius of reach */}
                <circle cx="320" cy="222" r="180" fill="none" stroke="#CACACB" strokeWidth="1" strokeDasharray="3,3" />
                <circle cx="320" cy="222" r="110" fill="none" stroke="#CACACB" strokeWidth="0.5" strokeDasharray="4,4" />
                <circle cx="320" cy="222" r="50" fill="none" stroke="#CACACB" strokeWidth="0.5" opacity="0.3" />

                {/* Haiti Outline Silhouette (Western neighbor, low opacity for context) */}
                <path 
                  d="M 50,80 C 70,85 100,75 120,95 C 130,105 140,100 150,110 C 155,115 160,135 155,150 C 150,165 140,170 120,180 C 100,190 70,180 50,200 C 30,220 10,210 20,240 C 30,270 60,265 90,250 C 120,235 140,240 170,220 C 170,200 175,175 180,150 L 180,100 Z" 
                  fill="#CACADE" 
                  stroke="#CACACB" 
                  strokeWidth="1.5"
                  opacity="0.25"
                />

                {/* Suroeste/Resto del país (Contexto general - No activo directamente) */}
                <path 
                  d="M 180,140 C 240,140 280,135 310,132 C 298,162 290,190 280,222 C 270,222 260,235 250,250 C 238,265 228,285 220,312 C 215,320 205,322 198,305 C 192,290 185,270 180,255 C 175,240 168,235 168,215 C 168,195 182,165 180,140 Z" 
                  fill="#1b2e40" 
                  stroke="#34344F" 
                  strokeWidth="1.2" 
                  className="transition-colors duration-300 opacity-80"
                />

                {/* Región Cibao / Norte (z3) */}
                <path 
                  d="M 180,105 C 190,95 210,80 230,82 C 245,84 255,75 270,78 C 290,82 300,75 320,80 C 340,85 360,78 380,95 C 400,92 410,102 430,100 C 450,98 470,102 485,108 C 492,111 498,114 485,120 C 470,126 450,124 430,128 C 415,130 405,138 390,142 C 370,138 340,132 310,132 C 280,135 240,140 180,140 Z" 
                  fill={selectedZone.id === 'z3' ? "#538AEE" : hoveredZone?.id === 'z3' ? "#6F9EB8" : "#213B54"} 
                  stroke="#34344F" 
                  strokeWidth="1.2" 
                  className="cursor-pointer transition-colors duration-300"
                  onClick={() => handleZoneSelect(COVERAGE_ZONES[2])}
                  onMouseEnter={() => setHoveredZone(COVERAGE_ZONES[2])}
                  onMouseLeave={() => setHoveredZone(null)}
                />

                {/* Zona Este (z4) */}
                <path 
                  d="M 390,142 C 410,146 445,145 480,148 C 500,150 520,152 535,158 C 548,164 558,172 552,185 C 545,198 525,205 505,208 C 485,210 460,208 440,210 C 420,210 405,212 390,212 C 390,190 392,165 390,142 Z" 
                  fill={selectedZone.id === 'z4' ? "#538AEE" : hoveredZone?.id === 'z4' ? "#6F9EB8" : "#213B54"} 
                  stroke="#34344F" 
                  strokeWidth="1.2" 
                  className="cursor-pointer transition-colors duration-300"
                  onClick={() => handleZoneSelect(COVERAGE_ZONES[3])}
                  onMouseEnter={() => setHoveredZone(COVERAGE_ZONES[3])}
                  onMouseLeave={() => setHoveredZone(null)}
                />

                {/* Gran Santo Domingo (z2) */}
                <path 
                  d="M 310,132 C 340,132 370,138 390,142 C 392,165 390,190 390,212 C 375,212 355,215 340,218 C 335,195 325,165 310,132 Z" 
                  fill={selectedZone.id === 'z2' ? "#538AEE" : hoveredZone?.id === 'z2' ? "#6F9EB8" : "#213B54"} 
                  stroke="#34344F" 
                  strokeWidth="1.2" 
                  className="cursor-pointer transition-colors duration-300"
                  onClick={() => handleZoneSelect(COVERAGE_ZONES[1])}
                  onMouseEnter={() => setHoveredZone(COVERAGE_ZONES[1])}
                  onMouseLeave={() => setHoveredZone(null)}
                />

                {/* Provincia Peravia / Bani (z1) */}
                <path 
                  d="M 310,132 C 325,165 335,195 340,218 C 332,221 324,226 325,234 C 326,242 318,239 313,232 C 304,229 290,222 280,222 C 290,190 298,162 310,132 Z" 
                  fill={selectedZone.id === 'z1' ? "#538AEE" : hoveredZone?.id === 'z1' ? "#6F9EB8" : "#213B54"} 
                  stroke="#6F9EB8" 
                  strokeWidth="1.5" 
                  className="cursor-pointer transition-colors duration-300"
                  onClick={() => handleZoneSelect(COVERAGE_ZONES[0])}
                  onMouseEnter={() => setHoveredZone(COVERAGE_ZONES[0])}
                  onMouseLeave={() => setHoveredZone(null)}
                />

                {/* Real-time Dynamic Route Line from user start coordinate to Baní (320, 222) */}
                {showRoute && routeInfo && (
                  <g>
                    {/* Glowing Route Backing */}
                    <path
                      d={`M ${routeInfo.svgStartPoint.x},${routeInfo.svgStartPoint.y} Q ${(routeInfo.svgStartPoint.x + 320) / 2},${Math.min(routeInfo.svgStartPoint.y, 222) - 25} 320,222`}
                      fill="none"
                      stroke="#538AEE"
                      strokeWidth="5"
                      strokeLinecap="round"
                      opacity="0.3"
                    />
                    {/* Animated Marching Ants Route Core */}
                    <path
                      d={`M ${routeInfo.svgStartPoint.x},${routeInfo.svgStartPoint.y} Q ${(routeInfo.svgStartPoint.x + 320) / 2},${Math.min(routeInfo.svgStartPoint.y, 222) - 25} 320,222`}
                      fill="none"
                      stroke="#538AEE"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeDasharray="8,6"
                      className="animate-route-flow"
                    />

                    {/* Origin Pin Marker */}
                    <g transform={`translate(${routeInfo.svgStartPoint.x}, ${routeInfo.svgStartPoint.y})`}>
                      <circle cx="0" cy="0" r="10" fill="#58DB98" fillOpacity="0.3" className="animate-ping" />
                      <circle cx="0" cy="0" r="5" fill="#58DB98" stroke="#ffffff" strokeWidth="1" />
                    </g>
                  </g>
                )}

                {/* Interactive hotspots (pins) for each zone with concentric pulsing waves */}
                
                {/* Hotspot 1: Peravia (Bani) - Headquarters exact position */}
                <g 
                  className="cursor-pointer" 
                  onClick={() => handleZoneSelect(COVERAGE_ZONES[0])}
                  onMouseEnter={() => setHoveredZone(COVERAGE_ZONES[0])}
                  onMouseLeave={() => setHoveredZone(null)}
                >
                  {/* Dynamic wave ring around HQ */}
                  <circle 
                    cx="320" 
                    cy="222" 
                    r={activePin === 'z1' || showRoute ? '24' : '14'} 
                    fill="#538AEE" 
                    fillOpacity="0.2" 
                    className="transition-all duration-300 animate-pulse"
                  />
                  <circle 
                    cx="320" 
                    cy="222" 
                    r={activePin === 'z1' ? '12' : '7'} 
                    fill="#538AEE" 
                    fillOpacity="0.4"
                    className="transition-all duration-300"
                  />
                  
                  {/* Exact Headquarters Star Badge Pin */}
                  <path 
                    d="M 320,215 L 322,219 L 327,219 L 323,222 L 325,227 L 320,224 L 315,227 L 317,222 L 313,219 L 318,219 Z" 
                    fill="#FFFFFF"
                    className="transition-all duration-300"
                  />
                </g>

                {/* Hotspot 2: Santo Domingo */}
                <g 
                  className="cursor-pointer" 
                  onClick={() => handleZoneSelect(COVERAGE_ZONES[1])}
                  onMouseEnter={() => setHoveredZone(COVERAGE_ZONES[1])}
                  onMouseLeave={() => setHoveredZone(null)}
                >
                  <circle 
                    cx="380" 
                    cy="212" 
                    r={activePin === 'z2' ? '18' : '10'} 
                    fill="#538AEE" 
                    fillOpacity={activePin === 'z2' ? '0.3' : '0.1'} 
                    className="transition-all duration-300"
                  />
                  <circle 
                    cx="380" 
                    cy="212" 
                    r="5" 
                    fill={activePin === 'z2' ? '#538AEE' : '#CACACB'} 
                    stroke="#ffffff"
                    strokeWidth="1.5"
                    className="transition-all duration-300"
                  />
                </g>

                {/* Hotspot 3: Cibao (Santiago) */}
                <g 
                  className="cursor-pointer" 
                  onClick={() => handleZoneSelect(COVERAGE_ZONES[2])}
                  onMouseEnter={() => setHoveredZone(COVERAGE_ZONES[2])}
                  onMouseLeave={() => setHoveredZone(null)}
                >
                  <circle 
                    cx="290" 
                    cy="120" 
                    r={activePin === 'z3' ? '18' : '10'} 
                    fill="#538AEE" 
                    fillOpacity={activePin === 'z3' ? '0.3' : '0.1'} 
                    className="transition-all duration-300"
                  />
                  <circle 
                    cx="290" 
                    cy="120" 
                    r="5" 
                    fill={activePin === 'z3' ? '#538AEE' : '#CACACB'} 
                    stroke="#ffffff"
                    strokeWidth="1.5"
                    className="transition-all duration-300"
                  />
                </g>

                {/* Hotspot 4: Zona Este (Punta Cana) */}
                <g 
                  className="cursor-pointer" 
                  onClick={() => handleZoneSelect(COVERAGE_ZONES[3])}
                  onMouseEnter={() => setHoveredZone(COVERAGE_ZONES[3])}
                  onMouseLeave={() => setHoveredZone(null)}
                >
                  <circle 
                    cx="490" 
                    cy="180" 
                    r={activePin === 'z4' ? '18' : '10'} 
                    fill="#538AEE" 
                    fillOpacity={activePin === 'z4' ? '0.3' : '0.1'} 
                    className="transition-all duration-300"
                  />
                  <circle 
                    cx="490" 
                    cy="180" 
                    r="5" 
                    fill={activePin === 'z4' ? '#538AEE' : '#CACACB'} 
                    stroke="#ffffff"
                    strokeWidth="1.5"
                    className="transition-all duration-300"
                  />
                </g>

              </svg>
            </div>

            {/* Interactive Control Trigger bar */}
            <div className="bg-[#CACADE]/20 p-4 border border-[#CACACB]/40 rounded-[14px] flex flex-col sm:flex-row justify-between items-center gap-3">
              <div className="flex items-center gap-2">
                <Locate className="w-4 h-4 text-[#213B54]" />
                <span className="text-xs font-bold text-[#213B54] tracking-tight font-sans">Geolocalizador de Flete e Instalación</span>
              </div>
              <button
                onClick={triggerGeolocation}
                className={`w-full sm:w-auto px-6 h-[56px] text-xs font-bold uppercase tracking-wider rounded-[14px] transition-all duration-300 cursor-pointer ${
                  showRoute 
                    ? 'bg-[#CACADE] text-[#34344F] hover:bg-[#CACADE]/80' 
                    : 'bg-[#538AEE] text-white hover:bg-[#538AEE]/90 shadow-sm'
                }`}
              >
                {geoState === 'loading' ? (
                  <span className="flex items-center gap-1.5 justify-center">
                    <span className="w-3.5 h-3.5 border-2 border-slate-400 border-t-white rounded-full animate-spin" />
                    Buscando Señal...
                  </span>
                ) : showRoute ? (
                  'Restaurar Vista Mapa'
                ) : (
                  'Trazar Ruta Desde Mi Ubicación'
                )}
              </button>
            </div>

            {/* Map footer help context */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between text-[11px] text-[#34344F]/60 border-t border-[#CACACB]/40 pt-4 mt-4 gap-2">
              <span className="flex items-center gap-1">
                <Info className="w-3.5 h-3.5 text-[#6F9EB8]" />
                Pase el cursor o presione los puntos para ver detalles de flete e instalación.
              </span>
              <div className="flex items-center gap-3 shrink-0">
                <span className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#538AEE]" /> Taller Sede (Peravia)
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#213B54]" /> Alcance Nacional
                </span>
              </div>
            </div>
          </div>

          {/* Right Side: Interactive coverage details & list */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
            
            {/* Direct selector tabs */}
            <div className="space-y-2">
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#6F9EB8] font-sans">Seleccione su Región</span>
              <div className="grid grid-cols-2 gap-2.5">
                {COVERAGE_ZONES.map((zone) => (
                  <button
                    key={zone.id}
                    onClick={() => handleZoneSelect(zone)}
                    onMouseEnter={() => setHoveredZone(zone)}
                    onMouseLeave={() => setHoveredZone(null)}
                    className={`p-3.5 text-left border rounded-[14px] transition-all duration-300 text-xs cursor-pointer ${
                      selectedZone.id === zone.id && !showRoute
                        ? 'border-[#538AEE] bg-[#538AEE] text-white font-bold' 
                        : 'border-[#CACACB] hover:border-[#6F9EB8]/70 bg-white text-[#34344F] font-medium'
                    }`}
                  >
                    <span className="block truncate font-sans">{zone.name}</span>
                    <span className={`text-[9px] block uppercase mt-0.5 tracking-wider ${
                      selectedZone.id === zone.id && !showRoute ? 'text-white/80' : 'text-[#34344F]/60'
                    }`}>
                      {zone.type === 'principal' ? 'Zona Principal' : 'Zona Especial'}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Conditional Detail Panel (Dynamic route directions OR standard selected zone details) */}
            <div className="border border-[#CACACB]/40 bg-[#CACADE]/10 p-6 rounded-[14px] flex-1 flex flex-col justify-between min-h-[300px]">
              <AnimatePresence mode="wait">
                {showRoute && routeInfo ? (
                  <motion.div
                    key="route-directions"
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -10 }}
                    className="space-y-5 font-sans"
                  >
                    <div>
                      <div className="flex items-center gap-2 mb-1.5">
                        <MapPin className="w-5 h-5 text-[#538AEE]" />
                        <span className="text-base font-extrabold text-[#000000] tracking-tight font-sans">Indicaciones de Tránsito Terrestre</span>
                      </div>
                      <p className="text-[11px] text-[#34344F]/70 font-light leading-relaxed">
                        Plan sugerido para el transporte seguro de materias primas y muebles armados hacia la Sede Central en Baní.
                      </p>
                    </div>

                    {/* Step-by-step directions list */}
                    <div className="space-y-2.5 max-h-[220px] overflow-y-auto pr-1">
                      {routeInfo.routeSteps.map((step, idx) => (
                        <div key={idx} className="flex gap-2.5 text-xs text-[#34344F] items-start">
                          <span className="w-5 h-5 rounded-full bg-white border border-[#CACACB] text-[#538AEE] font-bold text-[10px] flex items-center justify-center shrink-0 mt-0.5">
                            {idx + 1}
                          </span>
                          <span className="font-light leading-relaxed">{step}</span>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                ) : (
                  <motion.div
                    key="standard-zone-detail"
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -10 }}
                    transition={{ duration: 0.3 }}
                    className="space-y-6 font-sans"
                  >
                    <div>
                      <div className="flex items-center gap-2 mb-2">
                        <MapPin className="w-4.5 h-4.5 text-[#538AEE]" />
                        <span className="text-lg font-extrabold text-[#000000] tracking-tight font-sans">{selectedZone.name}</span>
                      </div>
                      <p className="text-[#34344F]/80 font-light text-xs leading-relaxed">
                        {selectedZone.description}
                      </p>
                    </div>

                    {/* Sectors/Neighborhoods grid */}
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-[#6F9EB8] block mb-3 font-sans">Sectores y Polos Atendidos</span>
                      <div className="grid grid-cols-2 gap-2">
                        {selectedZone.sectors.map((sector, sIdx) => (
                          <div key={sIdx} className="flex items-center gap-2 text-xs text-[#34344F] bg-white border border-[#CACACB]/30 rounded-[14px] p-2.5 shadow-sm">
                            <CheckCircle2 className="w-3.5 h-3.5 text-[#58DB98] shrink-0" />
                            <span className="truncate font-medium">{sector}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Direct delivery stats */}
                    <div className="space-y-2 pt-4 border-t border-[#CACACB]/40">
                      <div className="flex justify-between items-center text-xs">
                        <span className="text-[#34344F]/70 font-medium font-sans">Logística de Entrega</span>
                        <span className="font-semibold text-[#000000]">{selectedZone.deliveryTime}</span>
                      </div>
                      <div className="flex justify-between items-center text-xs">
                        <span className="text-[#34344F]/70 font-medium font-sans">Costo de Envío</span>
                        <span className="font-bold text-[#58DB98] uppercase tracking-wide">{selectedZone.freightCost}</span>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Action query */}
              <div className="mt-8 pt-4 border-t border-[#CACACB]/40 flex items-center justify-between gap-4">
                <span className="text-[11px] text-[#34344F]/70 font-light leading-relaxed">¿No encuentra su localidad en la lista? Consúltenos directamente.</span>
                <a 
                  href="#contacto"
                  onClick={() => trackCTA('Consultar Cobertura No Listada', 'Mapa de Cobertura')}
                  className="flex items-center gap-1.5 text-xs font-bold uppercase text-[#538AEE] tracking-wider hover:translate-x-1 transition-transform shrink-0 font-sans"
                >
                  Consultar Cobertura
                  <ChevronRight className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Core guarantees */}
            <div className="grid grid-cols-2 gap-4">
              <div className="flex items-start gap-3 p-4 border border-[#CACACB]/50 bg-white rounded-[14px] shadow-sm">
                <Truck className="w-5 h-5 text-[#538AEE] shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs font-bold text-[#000000] tracking-tight font-sans">Fletes Propios</h4>
                  <p className="text-[10px] text-[#34344F]/70 font-light leading-snug mt-1 font-sans">Unidades especiales y acolchadas de la empresa para evitar incidentes.</p>
                </div>
              </div>
              <div className="flex items-start gap-3 p-4 border border-[#CACACB]/50 bg-white rounded-[14px] shadow-sm">
                <ShieldCheck className="w-5 h-5 text-[#538AEE] shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs font-bold text-[#000000] tracking-tight font-sans">Seguridad de Obra</h4>
                  <p className="text-[10px] text-[#34344F]/70 font-light leading-snug mt-1 font-sans">Responsabilidad civil y maniobra asegurada en su hogar.</p>
                </div>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
