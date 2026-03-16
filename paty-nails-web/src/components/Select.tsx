import React from 'react';

interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  icon?: string;
  placeholder?: string;
  options: string[];
}

const Select: React.FC<SelectProps> = ({ 
  label, 
  icon, 
  options, 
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
        <select 
          className={`w-full ${icon ? 'pl-8' : 'px-2'} py-3 input-underline text-on-surface bg-transparent appearance-none font-medium text-sm transition-all focus:outline-none focus:border-b-secondary ${className}`}
          {...props} 
        >
          {props.placeholder && <option value="" disabled selected>{props.placeholder}</option>}
          {options.map((option) => (
            <option key={option} value={option}>{option}</option>
          ))}
        </select>
        <span className="absolute right-0 top-1/2 -translate-y-1/2 material-symbols-outlined text-outline pointer-events-none">
          expand_more
        </span>
      </div>
    </div>
  );
};

export default Select;
