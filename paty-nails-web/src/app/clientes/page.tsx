import React from 'react';
import Navbar from "@/components/Navbar";
import Sidebar from "@/components/Sidebar";
import Button from "@/components/Button";
import Input from "@/components/Input";

export default function ClientesPage() {
  const clients = [
    { id: 1, name: 'Ana García', phone: '+34 600 000 000', lastVisit: 'Hace 2 días', status: 'Activo', statusColor: 'text-secondary bg-secondary-container/20' },
    { id: 2, name: 'María López', phone: '+34 611 111 111', lastVisit: 'Hace 1 semana', status: 'Activo', statusColor: 'text-secondary bg-secondary-container/20' },
    { id: 3, name: 'Lucía Sanz', phone: '+34 622 222 222', lastVisit: 'Ayer', status: 'En Servicio', statusColor: 'text-primary bg-primary-container/20' },
    { id: 4, name: 'Elena Ruiz', phone: '+34 633 333 333', lastVisit: 'Hace 1 mes', status: 'Inactivo', statusColor: 'text-outline bg-surface-container-highest' },
  ];

  return (
    <div className="flex min-h-screen bg-background text-on-background">
      <Sidebar currentPath="/clientes" />
      
      <div className="flex-grow flex flex-col min-w-0">
        <Navbar />
        
        <main className="flex-grow p-6 lg:p-10">
          <header className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <p className="text-secondary font-bold tracking-widest uppercase text-xs mb-2 opacity-60">Base de Datos</p>
              <h2 className="text-3xl font-extrabold text-primary font-headline tracking-tight">Gestión de Clientes</h2>
            </div>
            
            <Button variant="luxury" icon="add" href="/registro">Nuevo Cliente</Button>
          </header>

          <div className="bg-surface rounded-3xl border border-surface-container-highest overflow-hidden shadow-editorial transition-all">
            <div className="p-8 border-b border-surface-container-highest">
              <div className="flex flex-col lg:row items-start lg:items-center justify-between gap-6 md:flex-row">
                <div className="w-full lg:w-96">
                  <Input 
                    icon="search" 
                    placeholder="Buscar por nombre, teléfono..." 
                    className="!bg-surface-container-low/10"
                  />
                </div>
                
                <div className="flex items-center gap-4 w-full lg:w-auto">
                  <Button variant="outline" icon="tune" className="flex-1 lg:flex-none">Filtros</Button>
                </div>
              </div>
            </div>
            
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="text-xs font-bold text-outline uppercase tracking-widest border-b border-surface-container bg-surface-container-low/30">
                    <th className="px-8 py-5">Cliente</th>
                    <th className="px-8 py-5">Última Visita</th>
                    <th className="px-8 py-5">Estado</th>
                    <th className="px-8 py-5">Acciones</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-surface-container">
                  {clients.map((client) => (
                    <tr key={client.id} className="hover:bg-surface-container/20 transition-all group">
                      <td className="px-8 py-6">
                        <div className="flex items-center gap-4">
                          <div className="w-10 h-10 rounded-xl bg-primary-container flex items-center justify-center">
                            <span className="material-symbols-outlined text-on-primary-container">person</span>
                          </div>
                          <div>
                            <p className="text-sm font-bold text-on-surface">{client.name}</p>
                            <p className="text-xs text-outline font-medium mt-0.5">{client.phone}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-8 py-6 text-sm text-on-surface-variant font-medium">{client.lastVisit}</td>
                      <td className="px-8 py-6">
                         <span className={`text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest ${client.statusColor}`}>
                           {client.status}
                         </span>
                      </td>
                      <td className="px-8 py-6 text-outline">
                         <button className="p-2 hover:bg-surface-container-high rounded-lg transition-all">
                           <span className="material-symbols-outlined">more_vert</span>
                         </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="p-6 border-t border-surface-container-highest flex justify-between items-center text-xs text-outline font-bold uppercase tracking-widest">
               <span>Mostrando {clients.length} de {clients.length} clientes</span>
               <div className="flex gap-2">
                  <button className="p-2 border border-outline-variant rounded-lg hover:bg-surface-container disabled:opacity-30" disabled>anterior</button>
                  <button className="p-2 border border-outline-variant rounded-lg hover:bg-surface-container disabled:opacity-30" disabled>siguiente</button>
               </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
