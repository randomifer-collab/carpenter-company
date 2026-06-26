import React from 'react';

interface LogoProps {
  className?: string;
  showPhone?: boolean;
  light?: boolean;
}

export default function Logo({ className = '', showPhone = true, light = false }: LogoProps) {
  const blueColor = light ? '#FFFFFF' : '#000000';
  const textColor = light ? '#CACADE' : '#34344F';
  const phoneColor = light ? '#6F9EB8' : '#34344F';

  return (
    <div className={`flex flex-col items-center select-none ${className}`}>
      {/* Container holding the rectangular border and CARPENTER */}
      <div 
        className="border-[2.5px] px-6 py-2.5 flex items-center justify-center relative tracking-[0.18em]"
        style={{ borderColor: blueColor }}
      >
        <span 
          className="text-2xl md:text-3xl font-extrabold tracking-[0.2em] font-sans mr-[-0.2em]"
          style={{ color: blueColor }}
        >
          CARPENTER
        </span>
      </div>
      
      {/* COMPANY subtitle with extreme tracking */}
      <div className="w-full flex justify-between items-center mt-1.5 px-0.5">
        <span className="text-[10px] md:text-xs font-medium tracking-[1.05em] mr-[-1.05em] uppercase" style={{ color: textColor }}>
          COMPANY
        </span>
      </div>

      {/* Phone Number */}
      {showPhone && (
        <div className="mt-1 flex items-center justify-center">
          <span className="text-[9px] md:text-[11px] font-mono tracking-[0.25em] mr-[-0.25em]" style={{ color: phoneColor }}>
            829.342.9551
          </span>
        </div>
      )}
    </div>
  );
}
