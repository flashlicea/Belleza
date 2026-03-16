import React from 'react';
import Link from 'next/link';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'luxury';
  size?: 'sm' | 'md' | 'lg';
  icon?: string;
  href?: string;
}

const Button: React.FC<ButtonProps> = ({ 
  children, 
  variant = 'primary', 
  size = 'md', 
  icon, 
  href,
  className = '', 
  ...props 
}) => {
  const baseStyles = 'inline-flex items-center justify-center gap-2 rounded-xl transition-all duration-200 font-bold active:scale-[0.98] disabled:opacity-50 disabled:pointer-events-none cursor-pointer';
  
  const variants = {
    primary: 'bg-primary text-white hover:opacity-90 shadow-md',
    secondary: 'bg-secondary text-white hover:opacity-90 shadow-md',
    outline: 'border border-outline-variant hover:bg-surface-container text-on-surface font-semibold',
    ghost: 'hover:bg-surface-container text-outline hover:text-on-surface font-semibold',
    luxury: 'main-cta-gradient text-white shadow-lg shadow-primary/20 hover:scale-[1.02]',
  };

  const sizes = {
    sm: 'px-4 py-1.5 text-xs',
    md: 'px-5 py-2.5 text-sm',
    lg: 'px-8 py-4 text-base',
  };

  const content = (
    <>
      {icon && <span className="material-symbols-outlined text-[1.25em]">{icon}</span>}
      {children}
    </>
  );

  const combinedClasses = `${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`;

  if (href) {
    return (
      <Link href={href} className={combinedClasses}>
        {content}
      </Link>
    );
  }

  return (
    <button className={combinedClasses} {...props}>
      {content}
    </button>
  );
};

export default Button;
