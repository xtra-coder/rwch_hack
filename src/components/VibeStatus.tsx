import React from 'react';
import { Activity, Zap, Shield, Target } from 'lucide-react';

export const VibeStatus = () => {
  const stats = [
    { label: 'Flow State', value: '84%', icon: Activity, color: 'text-accent' },
    { label: 'Latency', value: '12ms', icon: Zap, color: 'text-yellow-500' },
    { label: 'Security', value: 'Nominal', icon: Shield, color: 'text-blue-500' },
    { label: 'Focus', value: 'High', icon: Target, color: 'text-purple-500' },
  ];

  return (
    <div className="grid grid-cols-2 gap-4">
      {stats.map((stat, i) => (
        <div key={i} className="glass-panel p-4 rounded-lg flex flex-col gap-2">
          <div className="flex items-center justify-between">
            <stat.icon size={16} className={stat.color} />
            <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-tighter">{stat.label}</span>
          </div>
          <div className="text-xl font-mono font-bold">{stat.value}</div>
          <div className="w-full h-1 bg-zinc-900 rounded-full overflow-hidden">
            <div 
              className={`h-full bg-current ${stat.color}`} 
              style={{ width: stat.value.includes('%') ? stat.value : '100%' }} 
            />
          </div>
        </div>
      ))}
    </div>
  );
};
