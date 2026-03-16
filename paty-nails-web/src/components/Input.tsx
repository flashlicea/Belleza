import React from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  icon?: string;
  error?: string;
}

const Input: React.FC<InputProps> = ({ 
  label, 
  icon, 
  error, 
  className = '', 
  ...props 
}) => {
  return (
    <div className="flex flex-col gap-2 w-full">
      {label && <label className="text-[10px] font-bold text-outline uppercase tracking-widest pl-1">{label}</label>}
      <div className="relative group">
        {icon && (
          <span className="absolute left-0 top-1/2 -translate-y-1/2 material-symbols-outlined text-outline group-focus-within:text-secondary transition-colors">
            {icon}
          </span>
        )}
        <input 
          className={`w-full ${icon ? 'pl-8' : 'px-2'} py-3 input-underline text-on-surface placeholder:text-outline/40 transition-all font-medium text-sm ${className} ${error ? 'border-b-error' : ''}`}
          {...props} 
        />
      </div>
      {error && <p className="text-[10px] text-error font-bold pl-1 uppercase tracking-tighter">{error}</p>}
    </div>
  );
};

export default Input;
