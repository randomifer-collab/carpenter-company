"use client";

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Check, 
  Plus, 
  Trash2, 
  Info, 
  Sparkles, 
  Layers, 
  Flame, 
  Droplet, 
  Hammer, 
  ShieldCheck, 
  DollarSign,
  ArrowRight
} from 'lucide-react';
import { trackCTA, trackEvent } from '../lib/analytics';

interface Material {
  id: string;
  name: string;
  tagline: string;
  category: string;
  description: string;
  imagePath: string;
  fallbackImage: string;
  advantages: string[];
  maintenance: string;
  guarantee: string;
  recommendedApplication: string;
  
  // Metrics (out of 10)
  durability: number;
  moistureResistance: number;
  heatResistance: number;
  cleanliness: number;
  priceLevel: number; // 1 to 5
  premiumLevel: number; // 1 to 5
}

const MATERIALS: Material[] = [
  {
    id: 'mdf-rh',
    name: 'MDF RH (Hidrófugo)',
    tagline: 'Fibras de alta densidad resistentes a la humedad extrema',
    category: 'Madera & Fibras',
    description: 'Tablero de fibra de madera de densidad media con aditivos de resina hidrófuga que impiden la absorción de agua. Ideal para la estructura interna de cocinas de lujo y muebles de baño.',
    imagePath: '/materials/mdf-rh.jpg',
    fallbackImage: 'https://images.unsplash.com/photo-1533090161767-e6ffed986c88?auto=format&fit=crop&w=600&q=80',
    advantages: ['Máxima estabilidad dimensional', 'Excelente base para lacados', 'Soporta vapor e inmersiones breves'],
    maintenance: 'Limpiar con paño de microfibra seco o ligeramente húmedo. Evitar acumulaciones de agua directa.',
    guarantee: '5 años contra deformación por humedad',
    recommendedApplication: 'Estructuras de cocinas, puertas lacadas y muebles de baño.',
    durability: 8.0,
    moistureResistance: 8.5,
    heatResistance: 6.0,
    cleanliness: 7.5,
    priceLevel: 3,
    premiumLevel: 4
  },
  {
    id: 'melamina',
    name: 'Melamina Premium',
    tagline: 'Superficies mate sedosas con tecnología anti-huellas',
    category: 'Madera & Fibras',
    description: 'Resinas sintéticas termoendurecidas sobre sustrato de alta calidad, con cantos de PVC fundidos con poliuretano reactivo (PUR). Resistente al desgaste diario y manchas difíciles.',
    imagePath: '/materials/melamina.jpg',
    fallbackImage: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=600&q=80',
    advantages: ['Limpieza extremadamente sencilla', 'Costo-beneficio sobresaliente', 'Variedad de texturas sincronizadas'],
    maintenance: 'Limpiar con un paño suave con agua y jabón neutro. No usar esponjas abrasivas.',
    guarantee: '3 años de garantía residencial',
    recommendedApplication: 'Interiores de closets, gabinetería moderna y escritorios.',
    durability: 7.5,
    moistureResistance: 6.5,
    heatResistance: 5.5,
    cleanliness: 9.0,
    priceLevel: 2,
    premiumLevel: 3
  },
  {
    id: 'pvc',
    name: 'PVC Estructural',
    tagline: 'Impermeabilidad absoluta y resistencia al salitre',
    category: 'Polímeros',
    description: 'Polímero termoplástico macizo de alta resistencia estructural, completamente inmune a la humedad, hongos y termitas. Es la opción predilecta para áreas exteriores o propensas a filtraciones de agua.',
    imagePath: '/materials/pvc.jpg',
    fallbackImage: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=600&q=80',
    advantages: ['100% impermeable, inmune a inundaciones', 'No propaga llamas', 'No requiere pintura ni lacados'],
    maintenance: 'Limpiar simplemente con agua, paño húmedo o cualquier detergente común suave.',
    guarantee: '10 años contra descomposición por agua',
    recommendedApplication: 'Bajos de fregaderos, cocinas de exterior y casas de playa.',
    durability: 8.5,
    moistureResistance: 10.0,
    heatResistance: 4.5,
    cleanliness: 9.5,
    priceLevel: 4,
    premiumLevel: 3
  },
  {
    id: 'madera-natural',
    name: 'Madera Natural',
    tagline: 'La calidez incomparable del Roble y Nogal macizo',
    category: 'Madera & Fibras',
    description: 'Tablas seleccionadas de maderas nobles de origen sustentable, tratadas contra xilófagos y acabadas con barnices poliuretánicos de poro abierto para conservar la textura y el aroma original.',
    imagePath: '/materials/madera-natural.jpg',
    fallbackImage: 'https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=600&q=80',
    advantages: ['Estética y elegancia inigualables', 'Soporta cargas masivas sin doblarse', 'Se puede lijar y restaurar'],
    maintenance: 'Limpiar con aceites hidratantes especiales para madera. Secar inmediatamente cualquier derrame.',
    guarantee: '15 años de garantía estructural',
    recommendedApplication: 'Puertas señoriales, mobiliario de acento y repisas de gran espesor.',
    durability: 9.0,
    moistureResistance: 5.0,
    heatResistance: 7.0,
    cleanliness: 6.5,
    priceLevel: 4,
    premiumLevel: 5
  },
  {
    id: 'granito',
    name: 'Granito Exótico',
    tagline: 'Piedra ígnea natural con veteado irrepetible',
    category: 'Piedra Sólida',
    description: 'Roca cristalizada extraída de canteras selectas, pulida a espejo con diamantes industriales. Posee una resistencia soberbia al impacto directo y temperaturas elevadas de utensilios calientes.',
    imagePath: '/materials/granito.jpg',
    fallbackImage: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=600&q=80',
    advantages: ['Resistencia al calor extremo de sartenes', 'Cada plancha es una obra de arte única', 'Inmune a rayaduras accidentales'],
    maintenance: 'Aplicar sellador hidrofugante una vez al año. Limpieza diaria con agua y jabón neutro.',
    guarantee: '25 años de durabilidad garantizada',
    recommendedApplication: 'Mesetas de cocina principal, barras desayunadoras y chimeneas.',
    durability: 9.5,
    moistureResistance: 8.0,
    heatResistance: 10.0,
    cleanliness: 8.0,
    priceLevel: 4,
    premiumLevel: 4
  },
  {
    id: 'cuarzo',
    name: 'Cuarzo Calacatta',
    tagline: 'Piedra de ingeniería pura e higiénica sin porosidad',
    category: 'Piedra Sólida',
    description: 'Sintetizado con un 93% de cristales de cuarzo natural y resinas poliméricas avanzadas. Ofrece el codiciado aspecto del mármol italiano clásico con resistencia total a los ácidos comunes de la cocina.',
    imagePath: '/materials/cuarzo.jpg',
    fallbackImage: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=600&q=80',
    advantages: ['Superficie completamente aséptica e higiénica', 'Inmune a manchas de vino, limón o café', 'Veteado continuo de alto impacto visual'],
    maintenance: 'Limpiar con esponja ordinaria, agua tibia y detergente suave. No requiere sellado.',
    guarantee: '15 años de respaldo internacional',
    recommendedApplication: 'Islas de cocina de concepto abierto, salpicaderos y baños principales.',
    durability: 9.0,
    moistureResistance: 9.5,
    heatResistance: 7.5,
    cleanliness: 10.0,
    priceLevel: 5,
    premiumLevel: 5
  }
];

export default function MaterialComparer() {
  const [selectedMaterials, setSelectedMaterials] = useState<Material[]>([MATERIALS[0], MATERIALS[1]]);
  const [hoveredCardId, setHoveredCardId] = useState<string | null>(null);

  const handleSelectMaterial = (material: Material) => {
    if (selectedMaterials.some(m => m.id === material.id)) {
      // Remove if already selected
      setSelectedMaterials(prev => prev.filter(m => m.id !== material.id));
      trackEvent('compare_material_removed', { material_id: material.id });
    } else {
      // Add if under limit of 3
      if (selectedMaterials.length >= 3) return;
      setSelectedMaterials(prev => [...prev, material]);
      trackEvent('compare_material_added', { material_id: material.id });
    }
  };

  const handleCTAClick = () => {
    const el = document.getElementById('contacto');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
      trackCTA('Solicitar recomendación de material', 'Material Comparer');
    }
  };

  return (
    <section id="materiales" className="py-24 bg-[#CACADE]/10 border-b border-[#CACACB]/30 relative overflow-hidden font-sans">
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Header Section */}
        <div className="text-center mb-16 max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center space-x-2 bg-[#6F9EB8]/15 px-3.5 py-1.5 rounded-[14px] text-[#213B54]">
            <Sparkles className="w-3.5 h-3.5 text-[#6F9EB8]" />
            <span className="text-[10px] tracking-[0.2em] uppercase font-semibold">Estudio de Materiales Nobles</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-[#213B54]">
            Compara materiales para tu proyecto
          </h2>
          <p className="text-sm text-[#34344F] font-light leading-relaxed">
            Explora acabados reales, resistencia, mantenimiento y nivel de inversión para elegir el material ideal para tu cocina o armario modular.
          </p>
        </div>

        {/* Materials Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {MATERIALS.map((mat) => {
            const isSelected = selectedMaterials.some(m => m.id === mat.id);
            const isDimmed = hoveredCardId !== null && hoveredCardId !== mat.id;

            return (
              <div
                key={mat.id}
                onMouseEnter={() => setHoveredCardId(mat.id)}
                onMouseLeave={() => setHoveredCardId(null)}
                onClick={() => handleSelectMaterial(mat)}
                className={`bg-white border rounded-[14px] overflow-hidden cursor-pointer transition-all duration-300 flex flex-col justify-between relative ${
                  isSelected 
                    ? 'border-[#538AEE] ring-2 ring-[#538AEE]/20 shadow-md' 
                    : 'border-[#CACACB] hover:border-[#6F9EB8] hover:shadow-md'
                } ${isDimmed ? 'opacity-60 scale-[0.98]' : 'scale-100'}`}
              >
                {/* Material Image */}
                <div className="relative aspect-[16/10] overflow-hidden bg-[#CACADE]/20">
                  <img
                    src={mat.imagePath}
                    alt={mat.name}
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                    onError={(e) => {
                      const target = e.target as HTMLImageElement;
                      target.src = mat.fallbackImage;
                    }}
                  />
                  <div className="absolute top-3 left-3 bg-[#213B54]/90 text-white text-[9px] font-mono tracking-wider uppercase px-2.5 py-1 rounded-[14px]">
                    {mat.category}
                  </div>
                  
                  {/* Selection Checkbox Indicator */}
                  <div className={`absolute top-3 right-3 w-6 h-6 rounded-full border flex items-center justify-center transition-all ${
                    isSelected 
                      ? 'bg-[#538AEE] border-[#538AEE] text-white' 
                      : 'bg-white/80 border-[#CACACB] text-transparent'
                  }`}>
                    <Check className="w-3.5 h-3.5 stroke-[3]" />
                  </div>
                </div>

                {/* Card Content */}
                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <h3 className="text-lg font-bold text-[#213B54]">{mat.name}</h3>
                    <p className="text-xs text-[#34344F]/80 font-light leading-relaxed">{mat.description}</p>
                  </div>

                  {/* Quick Specs */}
                  <div className="space-y-2 pt-4 border-t border-[#CACACB]/30 text-xs">
                    <div className="flex justify-between">
                      <span className="text-[#34344F]/60">Humedad:</span>
                      <span className="font-semibold text-[#213B54]">{(mat.moistureResistance * 10).toFixed(0)}%</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[#34344F]/60">Mantenimiento:</span>
                      <span className="font-semibold text-[#213B54] truncate max-w-[160px]" title={mat.maintenance}>
                        {mat.maintenance}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[#34344F]/60">Aplicación:</span>
                      <span className="font-semibold text-[#213B54] truncate max-w-[160px]" title={mat.recommendedApplication}>
                        {mat.recommendedApplication}
                      </span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-[#34344F]/60">Inversión:</span>
                      <div className="flex">
                        {Array.from({ length: 5 }).map((_, idx) => (
                          <DollarSign 
                            key={idx} 
                            className={`w-3.5 h-3.5 ${
                              idx < mat.priceLevel ? 'text-[#58DB98] font-bold' : 'text-[#CACACB]'
                            }`} 
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* ================= COMPARATIVE PANEL ================= */}
        <div className="bg-white border border-[#CACACB] rounded-[14px] p-6 md:p-8 shadow-sm">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center pb-6 border-b border-[#CACACB]/40 gap-4 mb-8">
            <div>
              <h3 className="text-xl font-bold text-[#213B54] flex items-center gap-2">
                <Layers className="w-5 h-5 text-[#6F9EB8]" />
                <span>Panel Comparativo Sincronizado</span>
              </h3>
              <p className="text-xs text-[#34344F]/70 font-light mt-1">
                {selectedMaterials.length === 0 
                  ? 'Selecciona hasta 3 materiales arriba para ver la comparativa detallada.' 
                  : `Comparando ${selectedMaterials.length} de 3 materiales seleccionados.`}
              </p>
            </div>

            {selectedMaterials.length > 0 && (
              <button
                onClick={() => setSelectedMaterials([])}
                className="text-xs text-[#34344F]/60 hover:text-[#213B54] flex items-center gap-1.5 underline underline-offset-4 cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" /> Limpiar selección
              </button>
            )}
          </div>

          <AnimatePresence mode="wait">
            {selectedMaterials.length > 0 ? (
              <motion.div 
                key="comparison-active"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
              >
                {selectedMaterials.map((mat) => (
                  <div key={mat.id} className="space-y-6 border-r border-[#CACACB]/20 last:border-r-0 pr-0 md:pr-4">
                    <div className="flex items-center gap-3">
                      <img 
                        src={mat.imagePath} 
                        alt={mat.name} 
                        className="w-12 h-12 rounded-[8px] object-cover border border-[#CACACB]"
                        onError={(e) => {
                          const target = e.target as HTMLImageElement;
                          target.src = mat.fallbackImage;
                        }}
                      />
                      <div>
                        <h4 className="font-bold text-[#213B54] text-sm">{mat.name}</h4>
                        <span className="text-[10px] text-[#6F9EB8] uppercase tracking-wider font-semibold">{mat.category}</span>
                      </div>
                    </div>

                    {/* Comparative Bars */}
                    <div className="space-y-4 pt-4 border-t border-[#CACACB]/30">
                      
                      {/* Durabilidad */}
                      <div className="space-y-1">
                        <div className="flex justify-between text-xs">
                          <span className="text-[#34344F]/70 flex items-center gap-1"><Hammer className="w-3.5 h-3.5 text-[#213B54]" /> Durabilidad</span>
                          <span className="font-bold text-[#213B54]">{(mat.durability * 10).toFixed(0)}%</span>
                        </div>
                        <div className="h-2 bg-[#CACADE]/40 rounded-full overflow-hidden">
                          <div className="h-full bg-[#213B54] rounded-full" style={{ width: `${mat.durability * 10}%` }} />
                        </div>
                      </div>

                      {/* Humedad */}
                      <div className="space-y-1">
                        <div className="flex justify-between text-xs">
                          <span className="text-[#34344F]/70 flex items-center gap-1"><Droplet className="w-3.5 h-3.5 text-[#538AEE]" /> Resistencia Humedad</span>
                          <span className="font-bold text-[#538AEE]">{(mat.moistureResistance * 10).toFixed(0)}%</span>
                        </div>
                        <div className="h-2 bg-[#CACADE]/40 rounded-full overflow-hidden">
                          <div className="h-full bg-[#538AEE] rounded-full" style={{ width: `${mat.moistureResistance * 10}%` }} />
                        </div>
                      </div>

                      {/* Calor */}
                      <div className="space-y-1">
                        <div className="flex justify-between text-xs">
                          <span className="text-[#34344F]/70 flex items-center gap-1"><Flame className="w-3.5 h-3.5 text-[#894753]" /> Resistencia Calor</span>
                          <span className="font-bold text-[#894753]">{(mat.heatResistance * 10).toFixed(0)}%</span>
                        </div>
                        <div className="h-2 bg-[#CACADE]/40 rounded-full overflow-hidden">
                          <div className="h-full bg-[#894753] rounded-full" style={{ width: `${mat.heatResistance * 10}%` }} />
                        </div>
                      </div>

                      {/* Limpieza */}
                      <div className="space-y-1">
                        <div className="flex justify-between text-xs">
                          <span className="text-[#34344F]/70 flex items-center gap-1"><ShieldCheck className="w-3.5 h-3.5 text-[#58DB98]" /> Facilidad Limpieza</span>
                          <span className="font-bold text-[#58DB98]">{(mat.cleanliness * 10).toFixed(0)}%</span>
                        </div>
                        <div className="h-2 bg-[#CACADE]/40 rounded-full overflow-hidden">
                          <div className="h-full bg-[#58DB98] rounded-full" style={{ width: `${mat.cleanliness * 10}%` }} />
                        </div>
                      </div>

                    </div>

                    {/* Extra Details */}
                    <div className="space-y-2 pt-4 border-t border-[#CACACB]/30 text-xs">
                      <div>
                        <span className="text-[#34344F]/60 block">Mantenimiento:</span>
                        <span className="font-medium text-[#213B54]">{mat.maintenance}</span>
                      </div>
                      <div>
                        <span className="text-[#34344F]/60 block">Garantía:</span>
                        <span className="font-medium text-[#213B54]">{mat.guarantee}</span>
                      </div>
                      <div>
                        <span className="text-[#34344F]/60 block">Aplicación Recomendada:</span>
                        <span className="font-medium text-[#213B54]">{mat.recommendedApplication}</span>
                      </div>
                    </div>

                    <button
                      onClick={() => handleSelectMaterial(mat)}
                      className="w-full py-2 bg-[#CACADE]/30 hover:bg-rose-50 text-xs font-semibold text-[#34344F] hover:text-rose-600 rounded-[8px] transition-colors cursor-pointer"
                    >
                      Quitar de la comparativa
                    </button>
                  </div>
                ))}
              </motion.div>
            ) : (
              <motion.div 
                key="comparison-empty"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="py-12 text-center flex flex-col items-center justify-center space-y-3"
              >
                <Info className="w-8 h-8 text-[#6F9EB8]" />
                <h4 className="text-sm font-bold text-[#213B54]">Ningún material seleccionado</h4>
                <p className="text-xs text-[#34344F]/70 max-w-md font-light">
                  Haz clic en las tarjetas de materiales de arriba para agregarlas a este panel y comparar sus especificaciones técnicas en tiempo real.
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Bottom CTA Action */}
        <div className="mt-12 flex flex-col sm:flex-row justify-between items-center gap-6 pt-8 border-t border-[#CACACB]/30">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-[#6F9EB8]/10 flex items-center justify-center rounded-[14px] text-[#6F9EB8]">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[10px] font-mono uppercase text-[#34344F]/60 block">Normativas de Calidad</span>
              <span className="text-xs text-[#34344F]/80 font-light">Todos nuestros materiales cumplen con certificaciones de durabilidad residencial.</span>
            </div>
          </div>

          <button
            onClick={handleCTAClick}
            className="w-full sm:w-auto h-[56px] px-8 bg-[#538AEE] hover:bg-[#538AEE]/90 text-white font-bold text-xs tracking-widest uppercase rounded-[14px] flex items-center justify-center gap-2 transition-all hover:-translate-y-0.5 shadow-sm cursor-pointer"
          >
            <span>Solicitar recomendación de material</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

      </div>
    </section>
  );
}