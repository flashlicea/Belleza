'use client';

import React, { useState } from 'react';
import Navbar from "@/components/Navbar";
import Sidebar from "@/components/Sidebar";
import Button from "@/components/Button";
import Input from "@/components/Input";
import Select from "@/components/Select";

export default function ReservasPage() {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setSuccess(false);

    const formData = new FormData(e.currentTarget);
    const data = {
      fecha: formData.get('Fecha'),
      hora: formData.get('Hora'),
      servicio: formData.get('Servicio'),
      tecnico: formData.get('Técnico'),
      observaciones: formData.get('Observaciones'),
      status: 'Confirmada'
    };

    try {
      const response = await fetch('/api/reservas', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });

      if (!response.ok) throw new Error('Error al crear la reserva');
      
      setSuccess(true);
      (e.target as HTMLFormElement).reset();
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen bg-background text-on-background">
      <Sidebar currentPath="/reservas" />
      
      <div className="flex-grow flex flex-col min-w-0">
        <Navbar />
        
        <main className="flex-grow p-6 lg:p-10">
          <header className="mb-10">
            <p className="text-secondary font-bold tracking-widest uppercase text-xs mb-2 opacity-60">Agenda y Citas</p>
            <h2 className="text-3xl font-extrabold text-primary font-headline tracking-tight">Reservas y Contacto</h2>
          </header>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-8">
              <div className="bg-surface rounded-3xl border border-surface-container-highest p-8 shadow-editorial">
                <header className="flex justify-between items-center mb-8">
                  <h3 className="font-headline font-bold text-xl text-primary">Información de Reserva</h3>
                  {success && <p className="text-green-600 font-bold text-sm">¡Reserva confirmada con éxito!</p>}
                  {error && <p className="text-error font-bold text-sm">{error}</p>}
                </header>
                
                <form className="space-y-8" onSubmit={handleSubmit}>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <Input label="Fecha" name="Fecha" type="date" icon="calendar_today" required />
                    <Select 
                      label="Hora" 
                      name="Hora"
                      icon="schedule" 
                      placeholder="Seleccionar horario"
                      options={['09:00 AM', '10:00 AM', '11:00 AM', '12:00 PM', '04:00 PM', '05:00 PM']} 
                      required
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <Select 
                      label="Servicio" 
                      name="Servicio"
                      icon="brush" 
                      placeholder="Tipo de servicio"
                      options={['Manicura Rusa', 'Uñas Acrílicas', 'Pedicura Spa', 'Esmaltado Semipermanente']} 
                      required
                    />
                    <Select 
                      label="Técnico" 
                      name="Técnico"
                      icon="person" 
                      placeholder="Cualquier disponible"
                      options={['Patricia (Propia)', 'Marta', 'Elena']} 
                    />
                  </div>

                  <Input label="Observaciones" name="Observaciones" icon="notes" placeholder="¿Alguna petición especial?" />

                  <div className="pt-4 border-t border-surface-container flex justify-end gap-3">
                    <Button variant="outline" type="reset" disabled={loading}>Limpiar</Button>
                    <Button variant="luxury" icon={loading ? "sync" : "check_circle"} type="submit" disabled={loading}>
                      {loading ? 'Confirmando...' : 'Confirmar Reserva'}
                    </Button>
                  </div>
                </form>
              </div>

              <div className="bg-surface rounded-3xl border border-surface-container-highest p-8 shadow-editorial">
                <h3 className="font-headline font-bold text-xl text-primary mb-6">Próximas Citas</h3>
                <div className="space-y-4">
                   {[
                     { client: 'Ana García', date: 'Mañana', time: '10:30 AM', service: 'Manicura Rusa' },
                     { client: 'Sofía Martí', date: '18 Marzo', time: '04:00 PM', service: 'Pedicura Spa' }
                   ].map((appt, i) => (
                     <div key={i} className="flex items-center justify-between p-4 rounded-2xl border border-surface-container hover:bg-surface-container/10 transition-all">
                        <div className="flex items-center gap-4">
                           <div className="w-10 h-10 rounded-xl bg-secondary-container/20 flex items-center justify-center text-secondary">
                              <span className="material-symbols-outlined">event</span>
                           </div>
                           <div>
                              <p className="text-sm font-bold text-on-surface">{appt.client}</p>
                              <p className="text-xs text-outline font-medium">{appt.service} • {appt.time}</p>
                           </div>
                        </div>
                        <div className="text-right">
                           <p className="text-xs font-bold text-secondary uppercase tracking-widest">{appt.date}</p>
                           <button className="text-[10px] font-bold text-outline hover:text-error transition-colors uppercase mt-1">Cancelar</button>
                        </div>
                     </div>
                   ))}
                </div>
              </div>
            </div>

            <div className="space-y-8">
              <div className="bg-primary text-white rounded-[2.5rem] p-8 shadow-lg shadow-primary/20">
                <h3 className="font-headline font-bold text-xl mb-6">Soporte y Contacto</h3>
                <div className="space-y-6">
                  <div className="flex gap-4">
                    <span className="material-symbols-outlined text-primary-container">support_agent</span>
                    <div>
                      <p className="font-bold text-sm">Ayuda Técnica</p>
                      <p className="text-primary-container text-xs">soporte@patynails.com</p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <span className="material-symbols-outlined text-primary-container">whatsapp</span>
                    <div>
                      <p className="font-bold text-sm">WhatsApp Business</p>
                      <p className="text-primary-container text-xs">+34 900 123 456</p>
                    </div>
                  </div>
                  <Button variant="outline" className="w-full !border-primary-container !text-white hover:!bg-white/10 mt-4 font-bold">
                    Contactar Administrador
                  </Button>
                </div>
              </div>

              <div className="bg-surface rounded-3xl border border-surface-container-highest p-8 shadow-editorial">
                <h3 className="font-headline font-bold text-lg text-primary mb-4">Ubicación del Salón</h3>
                <div className="aspect-video rounded-2xl bg-surface-container-low border border-surface-container overflow-hidden flex items-center justify-center text-outline">
                   <div className="text-center">
                      <span className="material-symbols-outlined text-4xl mb-2">map</span>
                      <p className="text-xs font-medium">Mapa no cargado</p>
                   </div>
                </div>
                <p className="mt-4 text-xs text-on-surface-variant font-medium leading-relaxed">
                  Calle de la Belleza, 12, 28001 Madrid.<br/>
                  Planta baja, Local 4.
                </p>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
