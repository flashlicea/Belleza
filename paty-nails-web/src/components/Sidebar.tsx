import React from 'react';
import Logo from './Logo';

interface SidebarProps {
  currentPath?: string;
}

const Sidebar: React.FC<SidebarProps> = ({ currentPath = '/dashboard' }) => {
  const menuItems = [
    { name: 'Panel de Control', icon: 'dashboard', path: '/dashboard' },
    { name: 'Gestión de Clientes', icon: 'group', path: '/clientes' },
    { name: 'Agenda de Citas', icon: 'calendar_month', path: '/reservas' },
    { name: 'Servicios', icon: 'brush', path: '/servicios' },
    { name: 'Estadísticas', icon: 'analytics', path: '/estadisticas' },
  ];

  const bottomItems = [
    { name: 'Configuración', icon: 'settings', path: '/configuracion' },
    { name: 'Cerrar Sesión', icon: 'logout', path: '/logout', extraClass: 'text-error hover:bg-error-container' },
  ];

  return (
    <aside className="hidden lg:flex flex-col w-72 h-screen sticky top-0 bg-surface border-r border-surface-container-highest p-6 transition-all duration-300">
      <div className="mb-10 px-4">
        <Logo className="!items-start" size="md" />
      </div>

      <div className="flex-grow space-y-2">
        {menuItems.map((item) => (
          <a
            key={item.path}
            href={item.path}
            className={`flex items-center gap-4 px-4 py-3 rounded-xl transition-all duration-200 group ${
              currentPath === item.path
                ? 'bg-primary text-white shadow-lg' 
                : 'text-outline hover:bg-surface-container hover:text-on-surface'
            }`}
          >
            <span className={`material-symbols-outlined ${currentPath === item.path ? '' : 'group-hover:text-primary'}`}>
              {item.icon}
            </span>
            <span className="font-medium">{item.name}</span>
          </a>
        ))}
      </div>

      <div className="pt-6 border-t border-surface-container-highest space-y-2">
        {bottomItems.map((item) => (
          <a
            key={item.path}
            href={item.path}
            className={`flex items-center gap-4 px-4 py-3 rounded-xl transition-all duration-200 group ${
              item.extraClass || 'text-outline hover:bg-surface-container hover:text-on-surface'
            }`}
          >
            <span className={`material-symbols-outlined ${item.extraClass ? '' : 'group-hover:text-primary'}`}>
              {item.icon}
            </span>
            <span className="font-medium">{item.name}</span>
          </a>
        ))}
      </div>
    </aside>
  );
};

export default Sidebar;
