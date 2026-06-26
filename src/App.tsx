/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, useScroll, useSpring } from 'motion/react';
import { Layers, Sparkles, Award } from 'lucide-react';

// Reusable Layout Components
import Header from './components/Header';
import Preloader from './components/Preloader';
import FloatingWhatsAppButton from './components/FloatingWhatsAppButton';
import Footer from './components/Footer';

// Reusable Sections Components
import HeroSection from './components/HeroSection';
import TrustBar from './components/TrustBar';
import Showcase3DSection from './components/Showcase3DSection';
import BenefitsSection from './components/BenefitsSection';
import StatisticsSection from './components/StatisticsSection';
import FooterCTASection from './components/FooterCTASection';

// Interactive UI Tools
import BeforeAfterSlider from './components/BeforeAfterSlider';
import CalculatorComponent from './components/Calculator';
import Gallery from './components/Gallery';
import Timeline from './components/Timeline';
import FAQ from './components/FAQ';
import ContactForm from './components/ContactForm';
import Team from './components/Team';
import CoverageMap from './components/CoverageMap';
import MaterialComparer from './components/MaterialComparer';
import BrandVelocityCarousel from './components/BrandVelocityCarousel';

// Data imports
import { SERVICES, TESTIMONIALS, WHATSAPP_LINK } from './data';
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
  };

  const clearCalculatorMessage = () => {
    setCalculatorMessage('');
  };

  return (
    <>
      {/* 1. Preloader Screen */}
      <Preloader loading={loading} />

      {/* Main Container */}
      <div className="min-h-screen bg-alabaster flex flex-col selection:bg-brand-blue-light selection:text-charcoal antialiased">
        
        {/* Scroll Progress Bar */}
        <motion.div 
          className="fixed top-0 left-0 right-0 h-[3px] bg-brand-blue z-50 scroll-progress"
          style={{ scaleX }}
        />

        {/* Floating WhatsApp Action Button */}
        <FloatingWhatsAppButton />

        {/* 2. Fixed/Sticky Navigation Header */}
        <Header onQuoteClick={() => {
          handleQuoteClick();
          trackCTA('Solicitar Cotización', 'Header Navigation');
        }} />

        {/* Page Content sections */}
        <main className="flex-1">

          {/* 3. HERO SECTION */}
          <HeroSection onQuoteClick={handleQuoteClick} />

          {/* 4. BARRA DE CONFIANZA */}
          <TrustBar />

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
                  Diseñamos y construimos mobiliario modular con estándares de precisión internacional. Tres pilares fundamentales respaldados por maestría técnica.
                </p>
              </div>

              {/* Services Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                {SERVICES.map((srv, idx) => {
                  const isCustom = srv.id === 'proyectos-personalizados';
                  
                  return (
                    <motion.div
                      key={srv.id}
                      className={`group bg-alabaster border border-gray-200/60 overflow-hidden flex flex-col rounded-none hover:shadow-md transition-shadow relative ${isCustom ? 'ring-1 ring-brand-blue/20' : ''}`}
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
                          {isCustom ? '∞' : String(idx + 1).padStart(2, '0')}
                        </div>
                      </div>

                      {/* Content body */}
                      <div className="p-6 flex-1 flex flex-col justify-between">
                        <div className="space-y-3">
                          <h3 className={`text-base font-bold tracking-tight ${isCustom ? 'text-brand-blue' : 'text-charcoal'}`}>
                            {srv.title}
                          </h3>
                          <p className="text-xs text-muted-text font-light font-sans leading-relaxed">
                            {srv.description}
                          </p>
                          
                          {/* Features bullets */}
                          <div className="space-y-1.5 pt-2">
                            {srv.features.map((feat, fIdx) => (
                              <div key={fIdx} className="flex items-start space-x-1.5 text-[10px] text-charcoal/80">
                                <span className={`w-1 h-1 rounded-full mt-1.5 shrink-0 ${isCustom ? 'bg-brand-blue' : 'bg-brand-blue-dark'}`} />
                                <span>{feat}</span>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Quick quote triggers */}
                        <div className="pt-6 mt-6 border-t border-gray-200/50">
                          {isCustom ? (
                            <button
                              onClick={() => {
                                setCalculatorMessage("Hola Carpenter Company, tengo una idea para un proyecto personalizado y me gustaría hablar con un proyectista.");
                                handleQuoteClick();
                                trackCTA('Solicitar Diseño Personalizado', 'Servicios');
                              }}
                              className="text-[10px] font-bold tracking-widest uppercase text-brand-blue hover:text-brand-blue-dark flex items-center space-x-1.5 transition-colors cursor-pointer"
                            >
                              <span>Hablemos de su Idea</span>
                              <svg className="w-3.5 h-3.5 fill-none stroke-current" viewBox="0 0 24 24" strokeWidth="2.5">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                              </svg>
                            </button>
                          ) : (
                            <button
                              onClick={() => {
                                setCalculatorMessage(`Hola Carpenter Company, me gustaría cotizar el servicio de "${srv.title}".`);
                                trackCTA('Cotizar Servicio', 'Servicios', { servicio: srv.title });
                              }}
                              className="text-[10px] font-bold tracking-widest uppercase text-brand-blue hover:text-brand-blue-dark flex items-center space-x-1.5 transition-colors cursor-pointer"
                            >
                              <span>Cotizar Ahora</span>
                              <svg className="w-3.5 h-3.5 fill-none stroke-current" viewBox="0 0 24 24" strokeWidth="2.5">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                              </svg>
                            </button>
                          )}
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>

              {/* Trust Message below Services */}
              <div className="mt-16 flex flex-col md:flex-row items-center justify-center text-center md:text-left gap-4 md:gap-8 p-8 border border-gray-150 bg-alabaster rounded-none">
                <div className="p-3 bg-brand-blue/10 text-brand-blue rounded-full">
                  <Sparkles className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-charcoal tracking-wide font-sans">Capacidad Creativa Sin Límites</h4>
                  <p className="text-xs text-muted-text font-light font-sans max-w-2xl mt-1">
                    No fabricamos únicamente cocinas, armarios y puertas. Si puede imaginarlo, nuestro equipo de proyectistas e ingenieros puede diseñarlo y construirlo para usted con estándares de lujo internacional.
                  </p>
                </div>
                <div className="shrink-0 pt-4 md:pt-0">
                  <a 
                    href={WHATSAPP_LINK}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center space-x-2 text-[10px] font-bold tracking-[0.2em] uppercase text-brand-blue-dark hover:text-brand-blue transition-colors"
                  >
                    <span>Consultar Proyecto</span>
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </a>
                </div>
              </div>

            </div>
          </section>

          {/* 7. DISEÑO 3D / RENDERING SHOWCASE SECTION */}
          <Showcase3DSection onQuoteClick={handleQuoteClick} />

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
          <BenefitsSection />

          {/* 12. ESTADÍSTICAS SECCIÓN */}
          <StatisticsSection />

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
          <FooterCTASection onQuoteClick={handleQuoteClick} />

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