import Navbar from "@/components/Navbar";
import Sidebar from "@/components/Sidebar";
import StatsCard from "@/components/StatsCard";
import AppointmentTable from "@/components/AppointmentTable";
import Button from "@/components/Button";
import Logo from "@/components/Logo";

export default function Home() {
  const stats = [
    { label: 'Citas Hoy', value: '12', delta: '+2', icon: 'calendar_today', color: 'bg-primary-container text-on-primary-container' },
    { label: 'Clientes Nuevos', value: '45', delta: '+12%', icon: 'person_add', color: 'bg-secondary-container text-on-secondary-container' },
    { label: 'Ingresos Mes', value: '$2,450', delta: '+8.5%', icon: 'payments', color: 'bg-surface-container-highest text-on-surface' },
    { label: 'Valoración', value: '4.9', delta: '5.0', icon: 'star', color: 'bg-surface-container-high text-secondary' },
  ];

  const recentAppointments = [
    { name: 'Ana Garcia', service: 'Manicura Rusa', time: '14:30', status: 'Confirmada', statusColor: 'text-secondary bg-secondary-container/20' },
    { name: 'Maria Lopez', service: 'Pedicura Spa', time: '15:45', status: 'Pendiente', statusColor: 'text-outline bg-surface-container-highest' },
    { name: 'Lucia Sanz', service: 'Uñas Acrílicas', time: '17:00', status: 'En camino', statusColor: 'text-primary bg-primary-container/20' },
  ];

  const quickActions = [
    { label: 'Registrar Cliente', icon: 'person_add', color: 'text-primary bg-primary-container/20' },
    { label: 'Calendario de Citas', icon: 'calendar_month', color: 'text-secondary bg-secondary-container/20' },
    { label: 'Gestionar Servicios', icon: 'brush', color: 'text-outline bg-surface-container-highest' },
    { label: 'Configuración', icon: 'settings', color: 'text-outline bg-surface-container-highest' },
  ];

  return (
    <div className="flex min-h-screen bg-background text-on-background">
      <Sidebar currentPath="/dashboard" />
      
      <div className="flex-grow flex flex-col min-w-0">
        <Navbar />
        
        <main className="flex-grow p-6 lg:p-10">
          <header className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="flex flex-col gap-4">
              <Logo size="xl" className="!justify-start" />
              <div>
                <p className="text-secondary font-bold tracking-widest uppercase text-xs mb-2 opacity-60">Resumen General</p>
                <h2 className="text-3xl font-extrabold text-primary font-headline tracking-tight">Panel de Control</h2>
              </div>
            </div>
            
            <div className="flex gap-3">
              <Button variant="outline" icon="download">Exportar Reporte</Button>
              <Button variant="luxury" icon="add">Nueva Cita</Button>
            </div>
          </header>

          <section className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 mb-10">
            {stats.map((stat, i) => (
              <StatsCard key={i} {...stat} />
            ))}
          </section>
          
          <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
             <div className="xl:col-span-2 bg-surface rounded-3xl border border-surface-container-highest p-8 shadow-editorial">
                <div className="flex justify-between items-center mb-8">
                  <h3 className="font-bold text-xl text-primary font-headline">Citas Recientes</h3>
                  <button className="text-sm font-bold text-secondary hover:underline transition-all">Ver todas</button>
                </div>
                <AppointmentTable appointments={recentAppointments} />
             </div>
             
             <div className="bg-surface rounded-3xl border border-surface-container-highest p-8 shadow-editorial">
                <h3 className="font-bold text-xl text-primary font-headline mb-8">Acciones Rápidas</h3>
                <div className="space-y-4">
                  {quickActions.map((action, i) => (
                    <button key={i} className="w-full flex items-center gap-4 p-4 rounded-2xl border border-surface-container hover:border-primary/20 hover:bg-surface-container/20 transition-all group text-left">
                      <div className={`w-12 h-12 rounded-xl ${action.color} flex items-center justify-center`}>
                        <span className="material-symbols-outlined group-hover:scale-110 transition-transform">{action.icon}</span>
                      </div>
                      <span className="font-bold text-on-surface text-sm">{action.label}</span>
                    </button>
                  ))}
                </div>
             </div>
          </div>
        </main>
      </div>
    </div>
  );
}
