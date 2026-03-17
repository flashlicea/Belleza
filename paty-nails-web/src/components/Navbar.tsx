import React from 'react';
import Logo from './Logo';

const Navbar: React.FC = () => {
  return (
    <nav className="sticky top-0 z-50 glass-nav h-16 flex items-center px-6 justify-between border-b border-surface-container-highest">
      <div className="flex items-center gap-4">
        <button className="material-symbols-outlined p-2 hover:bg-surface-container rounded-full lg:hidden">
          menu
        </button>
        <div className="lg:hidden">
          <Logo className="scale-75 origin-left" size="sm" />
        </div>
        <h1 className="font-headline font-bold text-xl text-primary tracking-tight hidden lg:block">
          Paty Nails
        </h1>
      </div>

      <div className="flex items-center gap-6">
        <div className="hidden md:flex items-center gap-1 border-r border-surface-container-highest pr-6 mr-2">
          <span className="material-symbols-outlined text-secondary">verified</span>
          <span className="text-sm font-medium text-on-surface-variant">Sistema Activo</span>
        </div>

        <div className="flex items-center gap-4">
          <button className="relative p-2 hover:bg-surface-container rounded-full">
            <span className="material-symbols-outlined text-outline">notifications</span>
            <span className="absolute top-2 right-2 w-2 h-2 bg-secondary rounded-full border-2 border-surface"></span>
          </button>
          <div className="flex items-center gap-3 pl-2 border-l border-surface-container-highest">
            <div className="text-right hidden sm:block">
              <p className="text-sm font-semibold text-on-surface leading-none">Administrador</p>
              <p className="text-xs text-outline leading-none mt-1">Control Total</p>
            </div>
            <div className="w-10 h-10 rounded-xl bg-primary-container flex items-center justify-center overflow-hidden">
              <span className="material-symbols-outlined text-on-primary-container">person</span>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
