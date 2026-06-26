import React from 'react';
import { motion } from 'motion/react';
import { Instagram, Facebook, Phone, Clock, Mail, MapPin, ArrowUp, Send } from 'lucide-react';
import Logo from './Logo';
import { PHONE_NUMBER, WHATSAPP_LINK } from '../data';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  const handleLinkClick = (id: string) => {
    const el = document.getElementById(id);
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

  return (
    <footer className="bg-[#213B54] text-white pt-20 pb-8 border-t border-white/5 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top footer row: brand details, services links, info */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-16 border-b border-white/5">
          
          {/* Brand info */}
          <div className="lg:col-span-5 space-y-6">
            <div className="flex justify-start">
              <Logo light showPhone={false} className="scale-75 origin-left" />
            </div>
            <p className="text-xs text-[#CACADE] leading-relaxed font-light font-sans max-w-sm">
              Diseño, fabricación y ensamble de carpintería modular europea de alta gama. Convertimos sus estancias cotidianas en monumentos residenciales de orden, luz y sofisticación.
            </p>
            <div className="flex items-center space-x-3.5 pt-2">
              <a 
                href="https://instagram.com" 
                target="_blank" 
                rel="noreferrer" 
                className="p-3 bg-white/5 hover:bg-[#538AEE] border border-white/10 hover:border-[#538AEE] rounded-[14px] text-white/80 hover:text-white transition-all cursor-pointer"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a 
                href="https://facebook.com" 
                target="_blank" 
                rel="noreferrer" 
                className="p-3 bg-white/5 hover:bg-[#538AEE] border border-white/10 hover:border-[#538AEE] rounded-[14px] text-white/80 hover:text-white transition-all cursor-pointer"
                aria-label="Facebook"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a 
                href={WHATSAPP_LINK} 
                target="_blank" 
                rel="noreferrer" 
                className="p-3 bg-white/5 hover:bg-[#538AEE] border border-white/10 hover:border-[#538AEE] rounded-[14px] text-white/80 hover:text-white transition-all cursor-pointer flex items-center justify-center"
                aria-label="WhatsApp"
              >
                <span className="text-[10px] font-mono font-bold">WA</span>
              </a>
            </div>
          </div>

          {/* Quick links for services */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-xs uppercase font-semibold tracking-[0.25em] text-[#6F9EB8] font-sans">
              Servicios Clave
            </h4>
            <ul className="space-y-2.5 text-xs text-[#CACADE]/80 font-sans font-light">
              {[
                { name: 'Cocinas Modulares', target: 'servicios' },
                { name: 'Walk-In Closets', target: 'servicios' },
                { name: 'Remodelaciones', target: 'servicios' },
                { name: 'Muebles de TV', target: 'servicios' },
                { name: 'Escritorios Home Office', target: 'servicios' },
              ].map((link, idx) => (
                <li key={idx}>
                  <button 
                    onClick={() => handleLinkClick(link.target)}
                    className="hover:text-[#538AEE] transition-colors cursor-pointer text-left"
                  >
                    {link.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Business schedules */}
          <div className="lg:col-span-4 space-y-5">
            <h4 className="text-xs uppercase font-semibold tracking-[0.25em] text-[#6F9EB8] font-sans">
              Horario de Operaciones
            </h4>
            
            <div className="space-y-3.5 text-xs text-[#CACADE]/80 font-sans font-light">
              <div className="flex items-center space-x-2.5">
                <Clock className="w-4 h-4 text-[#6F9EB8] shrink-0" />
                <div>
                  <p className="font-semibold text-white">Lunes a Viernes</p>
                  <p className="font-light">8:00 AM - 6:00 PM (Showroom)</p>
                </div>
              </div>

              <div className="flex items-center space-x-2.5">
                <Clock className="w-4 h-4 text-[#6F9EB8] shrink-0" />
                <div>
                  <p className="font-semibold text-white">Sábados</p>
                  <p className="font-light">9:00 AM - 2:00 PM (Showroom)</p>
                </div>
              </div>

              <div className="flex items-center space-x-2.5">
                <Clock className="w-4 h-4 text-rose-400 shrink-0" />
                <div>
                  <p className="font-semibold text-white/80">Domingos y Feriados</p>
                  <p className="font-light text-[#CACADE]/50">Cerrado (Atención WhatsApp Activa)</p>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom copyright row */}
        <div className="flex flex-col md:flex-row items-center justify-between pt-8 text-[11px] font-mono text-white/40 space-y-4 md:space-y-0">
          <div>
            <span>© {new Date().getFullYear()} Carpenter Company. Todos los derechos reservados.</span>
          </div>
          
          <div className="flex items-center space-x-6">
            <span className="font-sans font-light text-[#CACADE]/45">Diseño & UX Premium: Studio Interno</span>
            
            {/* Scroll to Top button */}
            <button
              onClick={scrollToTop}
              className="p-3 bg-white/5 hover:bg-[#538AEE] text-white/60 hover:text-white border border-white/10 hover:border-[#538AEE] transition-all cursor-pointer flex items-center justify-center rounded-[14px]"
              aria-label="Subir"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
}
