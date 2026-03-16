import React from 'react';

interface Appointment {
  name: string;
  service: string;
  time: string;
  status: string;
  statusColor: string;
}

interface AppointmentTableProps {
  appointments: Appointment[];
}

const AppointmentTable: React.FC<AppointmentTableProps> = ({ appointments }) => {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left">
        <thead>
          <tr className="text-outline text-xs uppercase tracking-wider border-b border-surface-container">
            <th className="pb-4 font-bold">Cliente</th>
            <th className="pb-4 font-bold">Servicio</th>
            <th className="pb-4 font-bold">Hora</th>
            <th className="pb-4 font-bold">Estado</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-surface-container">
          {appointments.map((appt, i) => (
            <tr key={i} className="group hover:bg-surface-container/30 transition-colors">
              <td className="py-4 font-semibold text-on-surface text-sm">{appt.name}</td>
              <td className="py-4 text-sm text-on-surface-variant font-medium">{appt.service}</td>
              <td className="py-4 text-sm text-outline font-medium">{appt.time}</td>
              <td className="py-4">
                <span className={`text-[10px] uppercase tracking-widest font-bold px-3 py-1 rounded-full ${appt.statusColor}`}>
                  {appt.status}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default AppointmentTable;
