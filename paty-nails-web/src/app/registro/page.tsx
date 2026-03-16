import React from 'react';
import Navbar from "@/components/Navbar";
import Sidebar from "@/components/Sidebar";
import Input from "@/components/Input";
import Button from "@/components/Button";
import Select from "@/components/Select";

export default function RegistroPage() {
  return (
    <div className="flex min-h-screen bg-background text-on-background">
      <Sidebar currentPath="/clientes" />
      
      <div className="flex-grow flex flex-col min-w-0">
        <Navbar />
        
        <main className="flex-grow flex items-center justify-center p-6 lg:p-10">
          <div className="w-full max-w-xl bg-surface rounded-[2.5rem] border border-surface-container-highest p-8 md:p-12 shadow-editorial">
            <header className="mb-10 text-center">
              <h2 className="text-3xl font-extrabold text-primary font-headline tracking-tight mb-2 text-primary">Registro de Cliente</h2>
              <p className="text-on-surface-variant font-medium text-sm">Completa los datos para dar de alta al cliente en el sistema</p>
            </header>

            <form className="space-y-10">
              <div className="space-y-6">
                <Input label="Información Básica" icon="person" placeholder="Nombre completo" required />
                <Input icon="phone" type="tel" placeholder="Número de teléfono" required />
                <Input icon="mail" type="email" placeholder="Correo electrónico (opcional)" />
              </div>
              
              <div className="space-y-6">
                <Select 
                  label="Preferencias y Servicios" 
                  icon="favorite" 
                  placeholder="Servicio preferido" 
                  options={['Manicura Rusa', 'Uñas Acrílicas', 'Pedicura Spa', 'Esmaltado Semipermanente']} 
                />
                <Input icon="description" placeholder="Notas o alergias importantes" />
              </div>

              <div className="pt-4 flex flex-col gap-4">
                <Button type="submit" variant="luxury" size="lg" className="w-full">
                  Completar Registro
                </Button>
                <Button type="button" variant="outline" size="md" className="w-full">
                  Cancelar
                </Button>
              </div>
            </form>
          </div>
        </main>
      </div>
    </div>
  );
}
