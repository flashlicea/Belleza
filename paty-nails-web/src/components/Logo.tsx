import React from 'react';

const Logo: React.FC<{ className?: string }> = ({ className = "" }) => {
  return (
    <div className={`flex flex-col items-center justify-center ${className}`}>
      {/* 
        Typographic Logo following the provided design:
        "Paty" in elegant script
        "NAILS" in clean gold serif
      */}
      <div className="relative flex flex-col items-center">
        {/* Stylized Pink Brush Stroke Effect (SVG) */}
        <svg width="180" height="auto" viewBox="0 0 200 80" fill="none" xmlns="http://www.w3.org/2000/svg" className="absolute -z-10 opacity-30">
          <path d="M10 50C30 40 170 30 190 60" stroke="#d4a4a4" strokeWidth="15" strokeLinecap="round" />
        </svg>
        
        <span className="text-4xl font-serif text-primary italic tracking-tight" style={{ fontFamily: 'var(--font-manrope)', fontWeight: 300 }}>
          Paty
        </span>
        <span className="text-xs font-bold text-secondary uppercase tracking-[0.3em] -mt-1">
          Nails
        </span>
      </div>
    </div>
  );
};

export default Logo;
