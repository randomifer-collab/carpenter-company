import React from 'react';
import ScrollVelocity from './ScrollVelocity';
import { HelpCircle, ArrowRight } from 'lucide-react';
import { trackCTA } from '../lib/analytics';

interface Brand {
  name: string;
  logo: string;
}

const BRANDS: Brand[] = [
  { name: "Blum", logo: "/logos/blum.svg" },
  { name: "FGV Feel", logo: "/logos/fgv-feel.svg" },
  { name: "Egger", logo: "/logos/egger.svg" },
  { name: "Formica", logo: "/logos/formica.svg" },
  { name: "Bonuit", logo: "/logos/bonuit.svg" },
  { name: "Strafes", logo: "/logos/strafes.svg" }
];

export default function BrandVelocityCarousel() {
  const handleMaterialsScroll = (e: React.MouseEvent<HTMLButtonElement | HTMLAnchorElement>) => {
    e.preventDefault();
    const el = document.getElementById('materiales');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
      trackCTA('Conoce nuestros materiales', 'Brand Carousel');
    }
  };

  // Build the brand row as a React Node to satisfy "logos as React nodes, not strings" parameter
  const brandRowNode = (
    <div className="brand-row">
      {BRANDS.map((brand) => (
        <div 
          className="brand-card" 
          key={brand.name}
          title={`Proveedor de confianza: ${brand.name}`}
        >
          {/* Fallback support and clean SVG rendering */}
          <img 
            src={brand.logo} 
            alt={brand.name} 
            referrerPolicy="no-referrer"
            onError={(e) => {
              // If the SVG fails to load from /logos/, render a clean text fallback
              const target = e.target as HTMLImageElement;
              target.style.display = 'none';
              const parent = target.parentElement;
              if (parent) {
                const textFallback = document.createElement('div');
                textFallback.className = 'text-sm font-bold tracking-widest text-[#213B54] uppercase';
                textFallback.innerText = brand.name;
                parent.appendChild(textFallback);
              }
            }}
          />
        </div>
      ))}
    </div>
  );

  return (
    <section id="marcas" className="py-24 bg-white border-b border-[#CACACB]/20 relative overflow-hidden brand-section">
      {/* Soft atmospheric gradient behind */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#6F9EB8]/5 rounded-full blur-[120px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 text-center">
        {/* Title & Header Section */}
        <div className="space-y-4 mb-14 max-w-3xl mx-auto">
          <div className="brand-eyebrow">
            <HelpCircle className="w-4 h-4 text-[#6F9EB8]" />
            <span className="font-semibold font-sans">Aliados de Ingeniería</span>
          </div>

          <h2 className="brand-title font-sans">
            Trabajamos con marcas que elevan cada detalle
          </h2>

          <p className="brand-subtitle font-sans">
            Seleccionamos materiales, herrajes y acabados de alto rendimiento para cocinas y armarios modulares duraderos, funcionales y modernos.
          </p>
        </div>

        {/* Endless Marquee Carousel with ScrollVelocity */}
        <div className="brand-carousel-wrapper">
          <ScrollVelocity
            texts={[brandRowNode]}
            velocity={0.8} // Decreased from 1.8 to 0.8 for a highly-legible, slower premium luxury speed
            damping={50}
            stiffness={400}
            numCopies={10} // Abundant copies to ensure the marquee is seamless and never empty
            velocityMapping={{ input: [0, 1000], output: [0, 5] }}
            className="brand-velocity-copy"
            parallaxClassName="brand-parallax"
            scrollerClassName="brand-scroller"
          />
        </div>

        {/* Bottom microcopy and discreet CTA */}
        <div className="mt-12 space-y-4">
          <p className="text-xs text-[#34344F]/70 tracking-wide font-light max-w-md mx-auto leading-relaxed font-sans">
            Herrajes, superficies y acabados seleccionados para proyectos de alto nivel.
          </p>

          <div className="flex justify-center pt-2">
            <button
              onClick={handleMaterialsScroll}
              className="inline-flex items-center gap-2 px-6 py-3 border border-[#6F9EB8]/30 hover:border-[#6F9EB8] text-[#213B54] hover:text-[#538AEE] font-bold text-xs tracking-widest uppercase transition-all duration-300 rounded-[14px] hover:-translate-y-0.5 shadow-sm bg-white hover:shadow-md cursor-pointer font-sans"
            >
              Conoce nuestros materiales
              <ArrowRight className="w-3.5 h-3.5 text-[#6F9EB8]" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
