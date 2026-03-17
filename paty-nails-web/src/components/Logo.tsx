import React from 'react';

const Logo: React.FC<{ className?: string; size?: 'sm' | 'md' | 'lg' | 'xl' }> = ({ 
  className = "", 
  size = 'md' 
}) => {
  const sizeMap = {
    sm: 'h-8',
    md: 'h-12',
    lg: 'h-24',
    xl: 'h-48'
  };

  return (
    <div className={`flex items-center justify-center ${className}`}>
      <img 
        src="/logo.png" 
        alt="Paty Nails Logo" 
        className={`${sizeMap[size]} w-auto object-contain transition-all duration-300`}
      />
    </div>
  );
};

export default Logo;
