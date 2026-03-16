import React from 'react';

interface StatsCardProps {
  label: string;
  value: string;
  delta: string;
  icon: string;
  color: string;
}

const StatsCard: React.FC<StatsCardProps> = ({ label, value, delta, icon, color }) => {
  return (
    <div className="bg-surface rounded-3xl p-6 border border-surface-container-highest shadow-editorial transition-all hover:border-primary/20 group">
      <div className="flex justify-between items-start mb-4">
        <div className={`w-12 h-12 rounded-2xl ${color} flex items-center justify-center`}>
          <span className="material-symbols-outlined">{icon}</span>
        </div>
        <span className="text-xs font-bold text-secondary bg-secondary-container/10 px-2 py-1 rounded-lg">
          {delta}
        </span>
      </div>
      <p className="text-outline text-sm font-medium mb-1">{label}</p>
      <p className="text-2xl font-bold text-on-surface">{value}</p>
    </div>
  );
};

export default StatsCard;
