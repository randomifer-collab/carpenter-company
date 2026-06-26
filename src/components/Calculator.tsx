import React, { useState, useMemo } from 'react';
import { motion } from 'motion/react';
import { Calculator, Clock, HelpCircle, Check, Hammer, Palette, ArrowRight } from 'lucide-react';
import { CALCULATOR_COEFFICIENTS, WHATSAPP_LINK } from '../data';
import { CalculatorState } from '../types';
import { trackCTA } from '../lib/analytics';


interface CalculatorProps {
  onQuoteRequested: (details: string) => void;
}

export default function CalculatorComponent({ onQuoteRequested }: CalculatorProps) {
  // State for selections
  const [selections, setSelections] = useState<CalculatorState>({
    projectType: 'cocina',
    size: 'mediano',
    material: 'mdf-rh',
    countertop: 'cuarzo',
    accessories: {
      softClose: true,
      ledLighting: true,
      organizers: false,
      premiumHandles: false,
    },
    color: 'gris',
  });

  // Calculate price, time and level
  const calculationResult = useMemo(() => {
    const { projectType, size, material, countertop, accessories } = selections;

    const typeConfig = CALCULATOR_COEFFICIENTS.projectType[projectType];
    const sizeConfig = CALCULATOR_COEFFICIENTS.size[size];
    const materialConfig = CALCULATOR_COEFFICIENTS.material[material];
    const countertopConfig = CALCULATOR_COEFFICIENTS.countertop[countertop];

    // Compute base price factored by size and material multiplier
    let subtotal = typeConfig.basePrice * sizeConfig.multiplier * materialConfig.multiplier;

    // Add countertop flat price if applicable (only kitchens or remodeling have countertops usually)
    const isCountertopApplicable = projectType === 'cocina' || projectType === 'remodelacion';
    if (isCountertopApplicable) {
      subtotal += countertopConfig.flatPrice;
    }

    // Add selected accessory prices
    let accessoriesTotal = 0;
    Object.keys(accessories).forEach((key) => {
      const accKey = key as keyof typeof selections.accessories;
      if (accessories[accKey]) {
        accessoriesTotal += CALCULATOR_COEFFICIENTS.accessories[accKey].flatPrice;
      }
    });
    subtotal += accessoriesTotal;

    // Estimate time
    let timeDays = typeConfig.timeDays;
    if (size === 'grande') timeDays += 5;
    if (size === 'pequeno') timeDays -= 3;
    if (material === 'madera-natural') timeDays += 7; // carpentry with real wood takes longer

    // Determine project level
    let level = 'Estándar';
    const totalScore = sizeConfig.multiplier * materialConfig.multiplier;
    if (totalScore >= 2.5 || material === 'madera-natural') {
      level = 'Luxury Residencial';
    } else if (totalScore >= 1.5) {
      level = 'Premium';
    } else {
      level = 'Esencial';
    }

    return {
      price: Math.round(subtotal),
      time: timeDays,
      level,
      isCountertopApplicable,
    };
  }, [selections]);

  const handleAccessoryToggle = (key: keyof CalculatorState['accessories']) => {
    setSelections((prev) => ({
      ...prev,
      accessories: {
        ...prev.accessories,
        [key]: !prev.accessories[key],
      },
    }));
  };

  const handleOptionChange = <K extends keyof CalculatorState>(key: K, value: CalculatorState[K]) => {
    setSelections((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  const sendDetailsToContact = () => {
    const typeLabel = CALCULATOR_COEFFICIENTS.projectType[selections.projectType].text;
    const sizeLabel = CALCULATOR_COEFFICIENTS.size[selections.size].label;
    const materialLabel = CALCULATOR_COEFFICIENTS.material[selections.material].label;
    const countertopLabel = selectionSummary.countertopLabel;
    
    let accsSelected: string[] = [];
    if (selections.accessories.softClose) accsSelected.push('Soft Close');
    if (selections.accessories.ledLighting) accsSelected.push('Luces LED');
    if (selections.accessories.organizers) accsSelected.push('Organizadores');
    if (selections.accessories.premiumHandles) accsSelected.push('Tiradores Italianos');

    const message = `Cotización Estimada de Calculadora:
• Proyecto: ${typeLabel} (${selections.color.toUpperCase()})
• Tamaño: ${sizeLabel}
• Materiales: ${materialLabel}
• Encimera: ${countertopLabel}
• Accesorios: ${accsSelected.join(', ') || 'Ninguno'}
• Nivel Estimado: ${calculationResult.level}
• Estimación: $${calculationResult.price.toLocaleString('en-US')} USD`;

    onQuoteRequested(message);

    trackCTA('Solicitar Cotización Cerrada', 'Calculadora de Presupuestos', {
      projectType: selections.projectType,
      size: selections.size,
      material: selections.material,
      estimatedPrice: calculationResult.price,
      level: calculationResult.level
    });
  };

  // Human-friendly labels for selections helper
  const selectionSummary = useMemo(() => {
    return {
      typeLabel: CALCULATOR_COEFFICIENTS.projectType[selections.projectType].text,
      sizeLabel: CALCULATOR_COEFFICIENTS.size[selections.size].label,
      materialLabel: CALCULATOR_COEFFICIENTS.material[selections.material].label,
      countertopLabel: selections.projectType === 'cocina' || selections.projectType === 'remodelacion'
        ? CALCULATOR_COEFFICIENTS.countertop[selections.countertop].label
        : 'No aplica para este proyecto',
    };
  }, [selections]);

  return (
    <div className="w-full">
      <div className="text-center mb-12 max-w-2xl mx-auto">
        <div className="inline-flex items-center space-x-2 bg-[#6F9EB8]/15 px-3.5 py-1.5 rounded-[14px] mb-3 text-[#538AEE]">
          <Calculator className="w-3.5 h-3.5" />
          <span className="text-[10px] tracking-[0.2em] uppercase font-sans font-semibold">Simulador de Presupuestos</span>
        </div>
        <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-[#000000] mb-4 font-sans">
          Configure su Proyecto Ideal
        </h2>
        <p className="text-sm text-[#34344F] font-light font-sans">
          Estime al instante el presupuesto y los tiempos de fabricación de su mobiliario. Ajuste las dimensiones y los materiales nobles según su visión de diseño.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Form Selections Column */}
        <div className="lg:col-span-7 bg-white p-6 md:p-8 shadow-sm border border-[#CACACB]/80 rounded-[14px] space-y-8">
          
          {/* Tipo de Proyecto */}
          <div>
            <label className="block text-xs uppercase font-semibold tracking-wider text-[#000000] mb-4 flex items-center space-x-2 font-sans">
              <span className="bg-[#538AEE] text-white w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-mono">1</span>
              <span>Tipo de Proyecto</span>
            </label>
            <div className="grid grid-cols-2 gap-3">
              {(Object.keys(CALCULATOR_COEFFICIENTS.projectType) as Array<CalculatorState['projectType']>).map((type) => (
                <button
                  key={type}
                  onClick={() => handleOptionChange('projectType', type)}
                  className={`px-4 py-3.5 text-xs tracking-wide uppercase font-semibold text-center border cursor-pointer transition-all rounded-[14px] ${
                    selections.projectType === type
                      ? 'border-[#538AEE] bg-[#538AEE]/5 text-[#538AEE]'
                      : 'border-[#CACACB] text-[#34344F]/70 hover:border-[#6F9EB8]'
                  }`}
                >
                  {CALCULATOR_COEFFICIENTS.projectType[type].text.split(' ')[0]}
                  <span className="block text-[10px] font-normal capitalize text-[#34344F]/60 mt-1">
                    {CALCULATOR_COEFFICIENTS.projectType[type].text}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Tamaño del Espacio */}
          <div>
            <label className="block text-xs uppercase font-semibold tracking-wider text-[#000000] mb-4 flex items-center space-x-2 font-sans">
              <span className="bg-[#538AEE] text-white w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-mono">2</span>
              <span>Dimensión y Envergadura</span>
            </label>
            <div className="space-y-2.5">
              {(Object.keys(CALCULATOR_COEFFICIENTS.size) as Array<CalculatorState['size']>).map((sz) => (
                <button
                  key={sz}
                  onClick={() => handleOptionChange('size', sz)}
                  className={`w-full flex items-center justify-between px-5 py-3.5 text-xs tracking-wide uppercase border text-left cursor-pointer transition-all rounded-[14px] ${
                    selections.size === sz
                      ? 'border-[#538AEE] bg-[#538AEE]/5 text-[#538AEE] font-bold'
                      : 'border-[#CACACB] text-[#34344F] hover:border-[#6F9EB8]'
                  }`}
                >
                  <span>{sz}</span>
                  <span className="text-[10px] font-sans font-normal text-[#34344F]/60">
                    {CALCULATOR_COEFFICIENTS.size[sz].label}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Material */}
          <div>
            <label className="block text-xs uppercase font-semibold tracking-wider text-[#000000] mb-4 flex items-center space-x-2 font-sans">
              <span className="bg-[#538AEE] text-white w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-mono">3</span>
              <span>Calidad y Tipo de Tablero</span>
            </label>
            <div className="grid grid-cols-2 gap-3">
              {(Object.keys(CALCULATOR_COEFFICIENTS.material) as Array<CalculatorState['material']>).map((mat) => (
                <button
                  key={mat}
                  onClick={() => handleOptionChange('material', mat)}
                  className={`px-4 py-3.5 text-[11px] tracking-wide uppercase text-left border cursor-pointer transition-all rounded-[14px] ${
                    selections.material === mat
                      ? 'border-[#538AEE] bg-[#538AEE]/5 text-[#538AEE] font-semibold'
                      : 'border-[#CACACB] text-[#34344F] hover:border-[#6F9EB8]'
                  }`}
                >
                  <span className="block font-bold">{mat.replace('-', ' ')}</span>
                  <span className="block text-[9px] text-[#34344F]/75 font-normal truncate mt-0.5 font-sans">
                    {CALCULATOR_COEFFICIENTS.material[mat].label}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Encimera (Conditional rendering for Kitchens and Remodelaciones) */}
          {calculationResult.isCountertopApplicable && (
            <div>
              <label className="block text-xs uppercase font-semibold tracking-wider text-[#000000] mb-4 flex items-center space-x-2 font-sans">
                <span className="bg-[#538AEE] text-white w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-mono">4</span>
                <span>Encimera o Tope de Piedra</span>
              </label>
              <div className="grid grid-cols-3 gap-2">
                {(Object.keys(CALCULATOR_COEFFICIENTS.countertop) as Array<CalculatorState['countertop']>).map((ct) => (
                  <button
                    key={ct}
                    onClick={() => handleOptionChange('countertop', ct)}
                    className={`px-2 py-4 text-[10px] tracking-wide uppercase font-semibold text-center border cursor-pointer transition-all rounded-[14px] ${
                      selections.countertop === ct
                        ? 'border-[#538AEE] bg-[#538AEE]/5 text-[#538AEE]'
                        : 'border-[#CACACB] text-[#34344F] hover:border-[#6F9EB8]'
                    }`}
                  >
                    <span>{ct}</span>
                    <span className="block text-[8px] font-normal text-[#34344F]/60 mt-1 truncate">
                      {CALCULATOR_COEFFICIENTS.countertop[ct].label.split(' ')[0]}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Acabado Cromático / Color */}
          <div>
            <label className="block text-xs uppercase font-semibold tracking-wider text-[#000000] mb-4 flex items-center space-x-2 font-sans">
              <span className="bg-[#538AEE] text-white w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-mono">5</span>
              <span>Paleta de Color Base</span>
            </label>
            <div className="grid grid-cols-4 gap-3">
              {(['blanco', 'gris', 'madera', 'negro'] as Array<CalculatorState['color']>).map((col) => {
                const bgClass = {
                  blanco: 'bg-white border-gray-300',
                  gris: 'bg-gray-400 border-gray-400',
                  madera: 'bg-amber-800 border-amber-800',
                  negro: 'bg-[#213B54] border-[#213B54]',
                }[col];
                
                return (
                  <button
                    key={col}
                    onClick={() => handleOptionChange('color', col)}
                    className={`flex flex-col items-center justify-center p-3 border cursor-pointer transition-all rounded-[14px] ${
                      selections.color === col 
                        ? 'border-[#538AEE] ring-1 ring-[#538AEE] bg-gray-50' 
                        : 'border-[#CACACB] hover:border-[#6F9EB8]'
                    }`}
                  >
                    <div className={`w-5 h-5 rounded-full ${bgClass} border shadow-inner mb-2`} />
                    <span className="text-[9px] tracking-widest uppercase font-semibold font-sans">{col}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Accesorios Premium */}
          <div>
            <label className="block text-xs uppercase font-semibold tracking-wider text-[#000000] mb-4 flex items-center space-x-2 font-sans">
              <span className="bg-[#538AEE] text-white w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-mono">6</span>
              <span>Accesorios de Alta Gama</span>
            </label>
            <div className="grid grid-cols-2 gap-3">
              {(Object.keys(CALCULATOR_COEFFICIENTS.accessories) as Array<keyof CalculatorState['accessories']>).map((acc) => (
                <button
                  key={acc}
                  onClick={() => handleAccessoryToggle(acc)}
                  className={`flex items-center space-x-2.5 px-4 py-3.5 border text-left cursor-pointer transition-all rounded-[14px] ${
                    selections.accessories[acc]
                      ? 'border-[#538AEE] bg-[#538AEE]/5 text-[#538AEE] font-semibold'
                      : 'border-[#CACACB] text-[#34344F] hover:border-[#6F9EB8]'
                  }`}
                >
                  <div className={`w-4 h-4 rounded-[4px] border flex items-center justify-center transition-all ${
                    selections.accessories[acc] ? 'bg-[#538AEE] border-[#538AEE] text-white' : 'border-[#CACACB]'
                  }`}>
                    {selections.accessories[acc] && <Check className="w-3 h-3 stroke-[3]" />}
                  </div>
                  <span className="text-[11px] tracking-wide uppercase font-sans">
                    {CALCULATOR_COEFFICIENTS.accessories[acc].label.split(' ')[0]}
                    <span className="block text-[8px] font-normal text-[#34344F]/65 truncate">
                      {CALCULATOR_COEFFICIENTS.accessories[acc].label}
                    </span>
                  </span>
                </button>
              ))}
            </div>
          </div>

        </div>

        {/* Dynamic Pricing Estimate Output Side Card */}
        <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-6">
          <div className="bg-[#213B54] text-white p-6 md:p-8 rounded-[14px] border border-[#213B54] relative overflow-hidden shadow-md">
            <div className="absolute right-[-40px] top-[-40px] w-32 h-32 bg-[#6F9EB8]/15 rounded-full blur-2xl pointer-events-none" />
            
            <div className="border-b border-white/10 pb-5 mb-5">
              <span className="text-[9px] font-sans tracking-[0.25em] text-[#6F9EB8] uppercase font-bold">
                Resumen de Cotización Técnica
              </span>
              <h3 className="text-lg font-extrabold tracking-tight mt-1.5 flex items-center space-x-2 font-sans">
                <Hammer className="w-5 h-5 text-[#6F9EB8]" />
                <span>Carpenter Co. Spec Sheet</span>
              </h3>
            </div>

            <div className="space-y-4 text-xs font-light tracking-wide border-b border-white/10 pb-6 font-sans">
              <div className="flex justify-between">
                <span className="text-white/60">Estructura Base:</span>
                <span className="font-semibold">{selectionSummary.typeLabel}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-white/60">Dimensión:</span>
                <span className="font-semibold">{selectionSummary.sizeLabel}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-white/60">Material de Tablero:</span>
                <span className="font-semibold text-[#6F9EB8]">{selectionSummary.materialLabel}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-white/60">Acabado Cromático:</span>
                <span className="font-semibold capitalize">{selections.color}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-white/60">Superficie / Tope:</span>
                <span className="font-semibold">{selectionSummary.countertopLabel}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-white/60">Herrajes y Luces:</span>
                <span className="font-semibold">
                  {Object.values(selections.accessories).filter(Boolean).length} seleccionados
                </span>
              </div>
            </div>

            {/* Time / Complexity indicators */}
            <div className="grid grid-cols-2 gap-4 py-5 border-b border-white/10 text-center font-sans">
              <div className="bg-white/5 p-3.5 rounded-[14px]">
                <span className="block text-[8px] uppercase tracking-widest text-white/50 mb-1">
                  Categoría
                </span>
                <span className="text-xs font-bold tracking-wider uppercase text-[#6F9EB8]">
                  {calculationResult.level}
                </span>
              </div>
              <div className="bg-white/5 p-3.5 rounded-[14px]">
                <span className="block text-[8px] uppercase tracking-widest text-white/50 mb-1">
                  Tiempo Estimado
                </span>
                <span className="text-xs font-bold tracking-wider uppercase text-white flex items-center justify-center space-x-1">
                  <Clock className="w-3.5 h-3.5 text-[#6F9EB8]" />
                  <span>{calculationResult.time} días</span>
                </span>
              </div>
            </div>

            {/* Dynamic Rolling-Style Pricing Display */}
            <div className="pt-6 pb-2 text-center">
              <span className="block text-[10px] font-sans tracking-widest uppercase text-[#6F9EB8] font-medium mb-1">
                PRESUPUESTO PRELIMINAR ESTIMADO
              </span>
              <div className="text-4xl md:text-5xl font-mono font-bold tracking-tight text-white flex items-center justify-center">
                <span className="text-[#6F9EB8] text-2xl mr-1">$</span>
                <span>{calculationResult.price.toLocaleString('en-US')}</span>
                <span className="text-sm font-light text-white/60 ml-2 font-sans">USD</span>
              </div>
              <p className="text-[10px] text-white/40 leading-relaxed max-w-xs mx-auto mt-4 italic font-sans">
                *Este precio es únicamente una estimación. Solicite una cotización técnica personalizada con visita física para fijar el costo cerrado.
              </p>
            </div>

            <motion.button
              onClick={sendDetailsToContact}
              className="mt-6 w-full h-[56px] bg-[#538AEE] hover:bg-[#538AEE]/90 text-white font-semibold text-xs tracking-widest uppercase flex items-center justify-center space-x-2 rounded-[14px] transition-all cursor-pointer shadow-sm"
              whileHover={{ scale: 1.02, y: -1 }}
              whileTap={{ scale: 0.98 }}
            >
              <span>Solicitar Cotización Cerrada</span>
              <ArrowRight className="w-4 h-4" />
            </motion.button>
          </div>

          {/* Quick contact suggestion */}
          <div className="bg-[#CACADE]/10 p-5 border border-[#CACACB] rounded-[14px] text-xs text-[#34344F]/90 flex items-start space-x-3">
            <HelpCircle className="w-5 h-5 text-[#538AEE] shrink-0 mt-0.5" />
            <div>
              <p className="font-semibold text-[#000000] mb-0.5 font-sans">¿Tiene dudas sobre medidas?</p>
              <p className="leading-relaxed font-sans font-light">
                Nuestros asesores técnicos pueden guiarle sin compromiso sobre las dimensiones recomendadas para su espacio por WhatsApp al <a href={WHATSAPP_LINK} className="font-bold underline text-[#538AEE]">829.342.9551</a>.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
