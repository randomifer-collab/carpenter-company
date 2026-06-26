/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useScroll, useSpring } from 'motion/react';
import { 
  Shield, 
  Palette, 
  Layers, 
  Wrench, 
  HeartHandshake, 
  Sparkles, 
  Tv, 
  Maximize, 
  Briefcase, 
  Box, 
  LayoutGrid, 
  TrendingUp, 
  ShieldCheck, 
  Award, 
  Flame, 
  Clock, 
  Check, 
  ArrowRight,
  Eye,
  Smartphone
} from 'lucide-react';

// Child components
import Header from './components/Header';
import BeforeAfterSlider from './components/BeforeAfterSlider';
import CalculatorComponent from './components/Calculator';
import Gallery from './components/Gallery';
import Timeline from './components/Timeline';
import FAQ from './components/FAQ';
import ContactForm from './components/ContactForm';
import Footer from './components/Footer';
import Team from './components/Team';
import CoverageMap from './components/CoverageMap';
import MaterialComparer from './components/MaterialComparer';
import BrandVelocityCarousel from './components/BrandVelocityCarousel';

// Data imports
import { 
  SERVICES, 
  MATERIALS, 
  BENEFITS, 
  STATISTICS, 
  TESTIMONIALS, 
  PHONE_NUMBER, 
  WHATSAPP_LINK 
} from './data';
import { trackCTA } from './lib/analytics';


export default function App() {
  const [loading, setLoading] = useState(true);
  const [calculatorMessage, setCalculatorMessage] = useState<string>('');
  
  // Page Scroll Progress
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  // Preloader timeout
  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1600);
    return () => clearTimeout(timer);
  }, []);

  const handleQuoteClick = () => {
    const el = document.getElementById('contacto');
    if (el) {
      const offset = 80;
      const elementPosition = el.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  const handleCalculatorQuoteRequested = (details: string) => {
    setCalculatorMessage(details);
    // Auto-scrolling to ContactForm is handled inside the ContactForm component on prefilledMessage change.
  };

  const clearCalculatorMessage = () => {
    setCalculatorMessage('');
  };

  return (
    <>
      {/* 1. Preloader Screen */}
      <AnimatePresence>
        {loading && (
          <motion.div
            className="fixed inset-0 bg-charcoal z-50 flex flex-col items-center justify-center p-6 text-white"
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
          >
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center space-y-6"
            >
              {/* SVG Animated Logo */}
              <div className="border-[2px] border-brand-blue-light/30 px-8 py-3.5 flex items-center justify-center tracking-[0.2em]">
                <span className="text-xl md:text-3xl font-extrabold tracking-[0.25em] text-white mr-[-0.25em]">
                  CARPENTER
                </span>
              </div>
              <div className="tracking-[0.8em] mr-[-0.8em] text-[10px] md:text-xs uppercase text-white/70 font-medium">
                COMPANY
              </div>
              
              <div className="w-48 h-[1px] bg-white/10 mx-auto relative overflow-hidden mt-4">
                <motion.div 
                  className="absolute top-0 left-0 h-full bg-brand-blue-light"
                  initial={{ width: 0 }}
                  animate={{ width: '100%' }}
                  transition={{ duration: 1.2, ease: 'easeInOut' }}
                />
              </div>
              
              <span className="block text-[9px] font-mono tracking-widest text-brand-blue-light uppercase">
                DISEÑO & CONSTRUCCIÓN MODULAR PREMIUM
              </span>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Container */}
      <div className="min-h-screen bg-alabaster flex flex-col selection:bg-brand-blue-light selection:text-charcoal antialiased">
        
        {/* Scroll Progress Bar */}
        <motion.div 
          className="fixed top-0 left-0 right-0 h-[3px] bg-brand-blue z-50 scroll-progress"
          style={{ scaleX }}
        />

        {/* Floating WhatsApp Action Button */}
        <div className="fixed bottom-6 right-6 z-40">
          <motion.a
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noreferrer"
            onClick={() => trackCTA('WhatsApp Flotante', 'Pantalla Completa')}
            className="flex items-center justify-center w-14 h-14 bg-[#25D366] hover:bg-[#20ba5a] text-white rounded-full shadow-2xl relative group cursor-pointer transition-transform"
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.95 }}
          >
            {/* Pulsing visual outer ring */}
            <span className="absolute inset-0 rounded-full bg-[#25D366]/40 animate-ping" />
            
            <svg 
              className="w-7 h-7 fill-current" 
              viewBox="0 0 24 24"
            >
              <path d="M12.012 2c-5.506 0-9.988 4.482-9.988 9.988 0 1.76.458 3.41 1.258 4.86L2 22l5.316-1.396a9.937 9.937 0 004.696 1.18c5.506 0 9.988-4.482 9.988-9.988S17.518 2 12.012 2zm6.262 14.156c-.258.73-1.498 1.41-2.062 1.464-.564.054-1.128.272-3.626-.724-3.136-1.252-5.114-4.42-5.272-4.63-.158-.21-1.282-1.706-1.282-3.256 0-1.55.81-2.312 1.1-.258s.516.326.69.326.35-.008.5-.008c.158 0 .37-.058.564.412.194.47.666 1.624.724 1.74.058.118.098.254.018.412-.078.158-.118.254-.236.39-.118.136-.254.306-.364.412-.118.118-.242.248-.104.488.138.24 1.34 2.21 2.87 3.57.81.714 1.5.952 1.714 1.062.214.11.442.096.61-.1.17-.194.722-.84.912-1.128.19-.288.384-.242.646-.148.262.096 1.666.786 1.954.928.288.142.482.214.55.334.068.12.068.694-.19 1.424z" />
            </svg>

            {/* Hover Tooltip label */}
            <span className="absolute right-16 top-1/2 -translate-y-1/2 bg-charcoal text-white text-[10px] tracking-widest uppercase py-1.5 px-3 whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none rounded-none border border-white/10 shadow-lg font-mono">
              WhatsApp Activo
            </span>
          </motion.a>
        </div>

        {/* 2. Fixed/Sticky Navigation Header */}
        <Header onQuoteClick={() => {
          handleQuoteClick();
          trackCTA('Solicitar Cotización', 'Header Navigation');
        }} />

        {/* Page Content sections */}
        <main className="flex-1">

          {/* 3. HERO SECTION */}
          <section id="inicio" className="relative min-h-screen flex items-center pt-24 pb-16 overflow-hidden bg-charcoal">
            {/* Background Image of custom luxury kitchen */}
            <div className="absolute inset-0 z-0">
              <div className="absolute inset-0 bg-gradient-to-r from-charcoal via-charcoal/80 to-transparent z-10" />
              <img 
                src="/src/assets/images/kitchen_hero_1782429963344.jpg" 
                alt="Cocina Modular Premium" 
                className="w-full h-full object-cover object-center pointer-events-none opacity-85 select-none"
                referrerPolicy="no-referrer"
              />
            </div>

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
                      handleQuoteClick();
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


          {/* 4. BARRA DE CONFIANZA */}
          <section className="bg-white border-y border-gray-150 py-10">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8">
                
                <div className="flex items-center space-x-3">
                  <div className="p-2.5 bg-brand-blue/10 text-brand-blue rounded-none shrink-0">
                    <Award className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-wider text-charcoal">5 Años Garantía</h4>
                    <span className="text-[10px] text-muted-text">Certificada por escrito</span>
                  </div>
                </div>

                <div className="flex items-center space-x-3">
                  <div className="p-2.5 bg-brand-blue/10 text-brand-blue rounded-none shrink-0">
                    <Palette className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-wider text-charcoal">Diseño Propio 3D</h4>
                    <span className="text-[10px] text-muted-text">Renders realistas gratis</span>
                  </div>
                </div>

                <div className="flex items-center space-x-3">
                  <div className="p-2.5 bg-brand-blue/10 text-brand-blue rounded-none shrink-0">
                    <Layers className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-wider text-charcoal">Material Premium</h4>
                    <span className="text-[10px] text-muted-text">MDF RH e hidrófugos</span>
                  </div>
                </div>

                <div className="flex items-center space-x-3 col-span-2 md:col-span-1">
                  <div className="p-2.5 bg-brand-blue/10 text-brand-blue rounded-none shrink-0">
                    <Wrench className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-wider text-charcoal">Instaladores Expertos</h4>
                    <span className="text-[10px] text-muted-text">Gente capacitada propia</span>
                  </div>
                </div>

                <div className="flex items-center space-x-3 col-span-2 md:col-span-1 lg:col-span-1">
                  <div className="p-2.5 bg-brand-blue/10 text-brand-blue rounded-none shrink-0">
                    <HeartHandshake className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-wider text-charcoal">Trato Exclusivo</h4>
                    <span className="text-[10px] text-muted-text">Atención uno a uno</span>
                  </div>
                </div>

              </div>
            </div>
          </section>


          {/* 5. ANTES VS DESPUÉS SLIDER */}
          <section className="py-24 bg-soft-gray border-b border-gray-150">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <BeforeAfterSlider 
                beforeImage="/src/assets/images/kitchen_before_1782429977272.jpg" 
                afterImage="/src/assets/images/kitchen_hero_1782429963344.jpg" 
              />
            </div>
          </section>


          {/* 6. SERVICIOS SECTION */}
          <section id="servicios" className="py-24 bg-white border-b border-gray-150">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              
              {/* Services Header */}
              <div className="text-center mb-16 max-w-2xl mx-auto">
                <div className="inline-flex items-center space-x-2 bg-brand-blue/10 px-3 py-1 rounded-full mb-3 text-brand-blue">
                  <Layers className="w-3.5 h-3.5" />
                  <span className="text-[10px] tracking-widest uppercase font-mono font-semibold">Portafolio de Soluciones</span>
                </div>
                <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-charcoal mb-4">
                  Especialidades de Carpintería Arquitectónica
                </h2>
                <p className="text-sm text-muted-text">
                  Diseñamos y construimos mobiliario modular con estándares de precisión internacional. Personalización integral para cada habitación de su hogar.
                </p>
              </div>

              {/* Services Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                {SERVICES.map((srv, idx) => (
                  <motion.div
                    key={srv.id}
                    className="group bg-alabaster border border-gray-200/60 overflow-hidden flex flex-col rounded-none hover:shadow-md transition-shadow relative"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-100px' }}
                    transition={{ duration: 0.5, delay: idx * 0.05 }}
                  >
                    {/* Image frame */}
                    <div className="relative aspect-[4/3] overflow-hidden bg-gray-200 shrink-0">
                      <img 
                        src={srv.image} 
                        alt={srv.title} 
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 pointer-events-none"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute top-3 left-3 bg-white text-charcoal text-[9px] font-mono tracking-wider uppercase px-2 py-0.5 font-bold">
                        {String(idx + 1).padStart(2, '0')}
                      </div>
                    </div>

                    {/* Content body */}
                    <div className="p-6 flex-1 flex flex-col justify-between">
                      <div className="space-y-3">
                        <h3 className="text-base font-bold tracking-tight text-charcoal">
                          {srv.title}
                        </h3>
                        <p className="text-xs text-muted-text font-light font-sans leading-relaxed">
                          {srv.description}
                        </p>
                        
                        {/* Features bullets */}
                        <div className="space-y-1.5 pt-2">
                          {srv.features.map((feat, fIdx) => (
                            <div key={fIdx} className="flex items-start space-x-1.5 text-[10px] text-charcoal/80">
                              <span className="w-1 h-1 bg-brand-blue rounded-full mt-1.5 shrink-0" />
                              <span>{feat}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Quick quote triggers */}
                      <div className="pt-6 mt-6 border-t border-gray-200/50">
                        <button
                          onClick={() => {
                            setCalculatorMessage(`Hola Carpenter Company, me gustaría cotizar el servicio de "${srv.title}".`);
                            trackCTA('Cotizar Servicio', 'Servicios', { servicio: srv.title });
                          }}
                          className="text-[10px] font-bold tracking-widest uppercase text-brand-blue hover:text-brand-blue-dark flex items-center space-x-1.5 transition-colors cursor-pointer"
                        >
                          <span>Cotizar Ahora</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>

            </div>
          </section>


          {/* 7. DISEÑO 3D / RENDERING SHOWCASE SECTION */}
          <section className="py-24 bg-charcoal text-white overflow-hidden relative border-b border-charcoal">
            <div className="absolute right-0 top-0 w-1/2 h-full bg-brand-blue/5 blur-3xl pointer-events-none" />
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                
                <div className="lg:col-span-5 space-y-6">
                  <div className="inline-flex items-center space-x-2 bg-brand-blue/15 px-3 py-1 rounded-none border border-brand-blue/20 text-brand-blue-light">
                    <Smartphone className="w-4 h-4 text-brand-blue-light" />
                    <span className="text-[10px] tracking-widest uppercase font-mono font-bold">Inmersión Tecnológica</span>
                  </div>
                  <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight leading-tight">
                    Camine su Proyecto Antes de Fabricarlo
                  </h2>
                  <div className="h-[2px] w-12 bg-brand-blue" />
                  <p className="text-sm text-white/80 leading-relaxed font-light font-sans">
                    Entendemos que tomar una decisión de interiorismo puede ser retador. Por ello, nuestro proceso integra el desarrollo de un modelado fotorrealista en 3D (Renders de alta definición) completamente libre de costos.
                  </p>
                  
                  <ul className="space-y-3.5 text-xs font-sans text-white/70">
                    <li className="flex items-start space-x-2.5">
                      <div className="bg-brand-blue text-white rounded-full p-1 mt-0.5 shrink-0">
                        <Check className="w-3 h-3 stroke-[3]" />
                      </div>
                      <span>Visualice colores de pintura y texturas de madera de forma exacta.</span>
                    </li>
                    <li className="flex items-start space-x-2.5">
                      <div className="bg-brand-blue text-white rounded-full p-1 mt-0.5 shrink-0">
                        <Check className="w-3 h-3 stroke-[3]" />
                      </div>
                      <span>Pruebe distribuciones de luces y flujos de trabajo ergonómicos.</span>
                    </li>
                    <li className="flex items-start space-x-2.5">
                      <div className="bg-brand-blue text-white rounded-full p-1 mt-0.5 shrink-0">
                        <Check className="w-3 h-3 stroke-[3]" />
                      </div>
                      <span>Elimine por completo el riesgo de errores de encaje dimensional.</span>
                    </li>
                  </ul>

                  <div className="pt-4">
                    <button 
                      onClick={() => {
                        handleQuoteClick();
                        trackCTA('Solicitar Render Gratuito', 'Showcase 3D');
                      }}
                      className="bg-white hover:bg-white/95 text-[#0F172A] font-bold text-xs tracking-widest uppercase px-6 py-3.5 shadow-md transition-colors cursor-pointer rounded-none"
                    >
                      Solicitar Render Gratuito
                    </button>
                  </div>
                </div>

                <div className="lg:col-span-7 relative">
                  <div className="relative aspect-[16/10] overflow-hidden rounded-none border border-white/10 shadow-2xl">
                    <img 
                      src="/src/assets/images/walk_in_closet_1782429991402.jpg" 
                      alt="Renderizado 3D de Closet" 
                      className="w-full h-full object-cover pointer-events-none"
                      referrerPolicy="no-referrer"
                    />
                    
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />
                    
                    {/* Render indicator label */}
                    <div className="absolute left-4 bottom-4 bg-black/75 backdrop-blur-md px-3.5 py-1.5 text-[10px] font-mono tracking-widest uppercase text-brand-blue-light border border-white/10 flex items-center space-x-2">
                      <Eye className="w-3.5 h-3.5 text-brand-blue animate-pulse" />
                      <span>Simulación HD (Vista Showroom)</span>
                    </div>
                  </div>
                </div>

              </div>
            </div>
          </section>


          {/* 8. PROCESO TIMELINE */}
          <section id="proceso" className="py-24 bg-white border-b border-gray-150">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <Timeline />
            </div>
          </section>


          {/* 9. GALLERY SECTION (GRID MASONRY + FILTROS) */}
          <section id="proyectos" className="py-24 bg-soft-gray border-b border-gray-150">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <Gallery />
            </div>
          </section>


          {/* 10. MATERIALES SECCIÓN INTERACTIVA */}
          <MaterialComparer />

          {/* 10.5 MARCAS CON LAS QUE TRABAJAMOS */}
          <BrandVelocityCarousel />


          {/* 11. BENEFICIOS SECCIÓN (BENTO GRID STYLE) */}
          <section className="py-24 bg-soft-gray border-b border-gray-150">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              
              <div className="text-center mb-16 max-w-2xl mx-auto">
                <div className="inline-flex items-center space-x-2 bg-brand-blue/10 px-3 py-1 rounded-full mb-3 text-brand-blue">
                  <Award className="w-3.5 h-3.5" />
                  <span className="text-[10px] tracking-widest uppercase font-mono font-semibold">Garantía de Satisfacción</span>
                </div>
                <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-charcoal mb-4">
                  ¿Por Qué Elegir Carpenter Company?
                </h2>
                <p className="text-sm text-muted-text">
                  Ofrecemos una propuesta técnica y comercial integrada. Más de una década creando estructuras duraderas en los principales polos urbanos.
                </p>
              </div>

              {/* Grid bento layout */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {BENEFITS.map((ben, idx) => (
                  <motion.div
                    key={ben.id}
                    className="bg-white p-6 md:p-8 border border-gray-200 flex flex-col justify-between"
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-100px' }}
                    transition={{ duration: 0.5, delay: idx * 0.05 }}
                  >
                    <div className="space-y-4">
                      {/* Abstract icon and layout */}
                      <div className="w-10 h-10 bg-brand-blue/10 border border-brand-blue/20 flex items-center justify-center text-brand-blue rounded-none">
                        <Award className="w-5 h-5" />
                      </div>
                      <h3 className="text-base font-bold text-charcoal tracking-tight">{ben.title}</h3>
                      <p className="text-xs text-muted-text font-light font-sans leading-relaxed">
                        {ben.description}
                      </p>
                    </div>

                    <div className="pt-6 mt-4 border-t border-gray-100 flex justify-between items-center text-[9px] font-mono text-muted-text">
                      <span>Carpenter Co.</span>
                      <span>100% Certificado</span>
                    </div>
                  </motion.div>
                ))}
              </div>

            </div>
          </section>


          {/* 12. ESTADÍSTICAS SECCIÓN */}
          <section className="py-20 bg-charcoal text-white border-b border-charcoal relative">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12 divide-y divide-white/5 lg:divide-y-0 lg:divide-x lg:divide-white/10">
                {STATISTICS.map((st, idx) => (
                  <div key={idx} className="text-center pt-8 lg:pt-0 lg:px-6 flex flex-col justify-center items-center">
                    <span className="block text-4xl md:text-5xl lg:text-6xl font-mono font-bold tracking-tight text-brand-blue-light">
                      {st.value}
                    </span>
                    <span className="block text-xs uppercase font-bold tracking-widest text-white mt-3 mb-1 font-mono">
                      {st.label}
                    </span>
                    <p className="text-[10px] text-white/50 max-w-xs font-light">
                      {st.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>


          {/* 13. CALCULADORA DE PRECIOS */}
          <section id="calculadora" className="py-24 bg-white border-b border-gray-150">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <CalculatorComponent onQuoteRequested={handleCalculatorQuoteRequested} />
            </div>
          </section>


          {/* 13.5 NUESTRO EQUIPO SECCIÓN */}
          <Team />


          {/* 14. TESTIMONIOS */}
          <section className="py-24 bg-soft-gray border-b border-gray-150">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              
              <div className="text-center mb-16 max-w-2xl mx-auto">
                <div className="inline-flex items-center space-x-2 bg-brand-blue/10 px-3 py-1 rounded-full mb-3 text-brand-blue">
                  <Award className="w-3.5 h-3.5" />
                  <span className="text-[10px] tracking-widest uppercase font-mono font-semibold">Opiniones de Clientes</span>
                </div>
                <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-charcoal mb-4">
                  Voz Directa de Quienes Confían
                </h2>
                <p className="text-sm text-muted-text">
                  La satisfacción de nuestros clientes residenciales, arquitectos y constructores respalda la precisión de nuestros acabados modulares.
                </p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {TESTIMONIALS.map((t, idx) => (
                  <div 
                    key={t.id}
                    className="bg-white p-6 md:p-8 shadow-xs border border-gray-150 flex flex-col justify-between"
                  >
                    <div className="space-y-4">
                      {/* Rating stars */}
                      <div className="flex space-x-1">
                        {Array.from({ length: t.rating }).map((_, sIdx) => (
                          <span key={sIdx} className="text-amber-400 text-base">★</span>
                        ))}
                      </div>

                      <p className="text-xs md:text-sm text-muted-text italic leading-relaxed font-sans font-light">
                        "{t.comment}"
                      </p>
                    </div>

                    <div className="flex items-center space-x-4 pt-6 mt-6 border-t border-gray-100">
                      <img 
                        src={t.avatar} 
                        alt={t.name} 
                        className="w-10 h-10 rounded-full object-cover bg-gray-150 shrink-0 border border-gray-200"
                        referrerPolicy="no-referrer"
                      />
                      <div>
                        <h4 className="text-xs font-bold text-charcoal">{t.name}</h4>
                        <span className="block text-[10px] text-muted-text font-light">
                          {t.role} · <strong className="font-mono text-brand-blue-dark">{t.city}</strong>
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

            </div>
          </section>


          {/* 15. FAQ ACCORDION */}
          <section className="py-24 bg-white border-b border-gray-150">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <FAQ />
            </div>
          </section>


          {/* 16. CTA FINAL BANNER SECTION */}
          <section className="relative py-24 overflow-hidden bg-charcoal text-white text-center">
            {/* Background Image of high-end closet or kitchen */}
            <div className="absolute inset-0 z-0 opacity-20">
              <img 
                src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1920&q=80" 
                alt="Diseño Premium" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            
            <div className="absolute inset-0 bg-gradient-to-b from-charcoal/90 to-charcoal z-10" />

            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20 space-y-8">
              <div className="inline-flex items-center space-x-2 bg-brand-blue/20 px-3 py-1 rounded-none text-brand-blue-light font-mono text-[10px] uppercase font-bold tracking-widest">
                <span>¿Comenzamos Hoy Mismo?</span>
              </div>
              
              <h2 className="text-3xl md:text-5xl lg:text-6xl font-extrabold tracking-tight max-w-3xl mx-auto leading-tight">
                Haga Realidad el Espacio de sus Sueños Residenciales
              </h2>
              
              <p className="text-sm md:text-base text-white/70 max-w-lg mx-auto font-light leading-relaxed">
                Agende una cita técnica de medición láser sin costo. Reciba diseños conceptuales tridimensionales fotorrealistas y un desglose transparente de materiales europeos.
              </p>

              <div className="pt-4 flex flex-col sm:flex-row justify-center items-center gap-4">
                <button
                  onClick={() => {
                    handleQuoteClick();
                    trackCTA('Solicitar Cotización Completa', 'Sección Final');
                  }}
                  className="w-full sm:w-auto bg-white hover:bg-white/95 text-[#0F172A] font-bold text-xs tracking-widest uppercase px-8 py-4 shadow-lg transition-all rounded-none hover:translate-y-[-2px] cursor-pointer"
                >
                  Solicitar Cotización Completa
                </button>
                <a
                  href={WHATSAPP_LINK}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => trackCTA('Hablar Por WhatsApp', 'Sección Final')}
                  className="w-full sm:w-auto bg-white/10 hover:bg-white/15 border border-white/25 text-white font-bold text-xs tracking-widest uppercase px-8 py-4 transition-all rounded-none hover:translate-y-[-2px] text-center"
                >
                  Hablar Por WhatsApp
                </a>
              </div>
            </div>
          </section>


          {/* 17. CONTACT FORM SECTION */}
          <section id="contacto" className="py-24 bg-soft-gray border-b border-gray-150">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <ContactForm 
                prefilledMessage={calculatorMessage} 
                clearPrefilledMessage={clearCalculatorMessage}
              />
            </div>
          </section>


          {/* 17.5 COBERTURA DE INSTALACIÓN MAPA */}
          <CoverageMap />

        </main>

        {/* 18. FOOTER SECTION */}
        <Footer />

      </div>
    </>
  );
}
