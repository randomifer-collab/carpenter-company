"use client";

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Phone } from 'lucide-react';
import Logo from './Logo';
import { PHONE_NUMBER } from '../data';

interface HeaderProps {
  onQuoteClick: () => void;
}

export default function Header({ onQuoteClick }: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('inicio');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);

      // Track active section for indicator highlighting
      const sections = ['inicio', 'servicios', 'proyectos', 'proceso', 'calculadora', 'equipo', 'contacto', 'cobertura'];
      const scrollPosition = window.scrollY + 120;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const menuItems = [
    { id: 'inicio', label: 'Inicio' },
    { id: 'servicios', label: 'Servicios' },
    { id: 'proyectos', label: 'Proyectos' },
    { id: 'proceso', label: 'Proceso' },
    { id: 'calculadora', label: 'Calculadora' },
    { id: 'equipo', label: 'Equipo' },
    { id: 'contacto', label: 'Contacto' },
    { id: 'cobertura', label: 'Cobertura' },
  ];

  const handleNavClick = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      // Offset matches the navbar height (90px)
      const offset = 90;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <>
      <motion.header
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 h-[90px] flex items-center ${
          isScrolled 
            ? 'bg-white/95 backdrop-blur-md shadow-sm border-b border-[#CACACB]/50' 
            : 'bg-white/80 md:bg-transparent'
        }`}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="flex items-center justify-between">
            {/* Logo Left */}
            <motion.div 
              className="cursor-pointer py-1"
              onClick={() => handleNavClick('inicio')}
              whileHover={{ scale: 1.01 }}
            >
              <Logo showPhone={false} className="scale-75 origin-left" />
            </motion.div>
 
            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center space-x-8">
              {menuItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`relative text-[12px] tracking-[0.18em] font-sans font-semibold uppercase transition-colors py-2 cursor-pointer ${
                    activeSection === item.id ? 'text-[#538AEE]' : 'text-[#34344F] hover:text-[#538AEE]'
                  }`}
                >
                  {item.label}
                  {activeSection === item.id && (
                    <motion.span
                      layoutId="activeNavIndicator"
                      className="absolute bottom-0 left-0 w-full h-[2px] bg-[#538AEE]"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                </button>
              ))}
            </nav>
 
            {/* Action Button Right */}
            <div className="hidden lg:flex items-center space-x-6">
              <a 
                href={`tel:${PHONE_NUMBER.replace(/\./g, '')}`} 
                className="flex items-center space-x-1.5 text-xs font-mono font-medium tracking-wider text-[#34344F] hover:text-[#538AEE]"
              >
                <Phone className="w-3.5 h-3.5 stroke-[2]" />
                <span>{PHONE_NUMBER}</span>
              </a>
              <motion.button
                id="header-quote-btn"
                onClick={onQuoteClick}
                className="bg-[#538AEE] hover:bg-[#538AEE]/90 text-white h-[56px] px-8 text-xs tracking-widest uppercase font-semibold rounded-[14px] cursor-pointer transition-all shadow-sm flex items-center justify-center"
                whileHover={{ scale: 1.02, y: -1 }}
                whileTap={{ scale: 0.98 }}
              >
                Solicitar Cotización
              </motion.button>
            </div>
 
            {/* Mobile Menu Button */}
            <div className="flex lg:hidden items-center space-x-3">
              <a 
                href={`tel:${PHONE_NUMBER.replace(/\./g, '')}`} 
                className="p-2 text-[#34344F] hover:text-[#538AEE]"
              >
                <Phone className="w-5 h-5" />
              </a>
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 text-[#34344F] hover:text-[#538AEE] focus:outline-none cursor-pointer"
                aria-label="Toggle menu"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>
      </motion.header>
 
      {/* Mobile Drawer Navigation */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            className="fixed inset-0 z-50 lg:hidden flex flex-col bg-white pt-24 pb-8 px-6"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            <div className="flex-1 flex flex-col justify-center space-y-6">
              {menuItems.map((item, index) => (
                <motion.button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`text-lg tracking-widest font-semibold uppercase text-left py-2 cursor-pointer ${
                    activeSection === item.id ? 'text-[#538AEE]' : 'text-[#34344F]'
                  }`}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                >
                  <span className="font-mono text-xs text-[#538AEE] mr-3">0{index + 1}</span>
                  {item.label}
                </motion.button>
              ))}
            </div>
 
            <motion.div 
              className="mt-auto space-y-4 pt-6 border-t border-[#CACACB]"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
            >
              <div className="flex flex-col space-y-1">
                <span className="text-[10px] tracking-widest uppercase text-[#34344F]/60 font-mono">Llámenos Directo</span>
                <a href={`tel:${PHONE_NUMBER.replace(/\./g, '')}`} className="text-lg font-mono font-bold text-[#000000]">
                  {PHONE_NUMBER}
                </a>
              </div>
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onQuoteClick();
                }}
                className="w-full bg-[#538AEE] hover:bg-[#538AEE]/90 text-white h-[56px] rounded-[14px] text-xs tracking-widest uppercase font-bold text-center cursor-pointer shadow-md flex items-center justify-center"
              >
                Solicitar Cotización
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}