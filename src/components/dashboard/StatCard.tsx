'use client';

import { LucideIcon, TrendingUp, TrendingDown } from 'lucide-react';

interface StatCardProps {
  label: string;
  value: string | number;
  trend: number;
  icon: LucideIcon;
  color: string;
}

export function StatCard({ label, value, trend, icon: Icon, color }: StatCardProps) {
  const isPositive = trend >= 0;

  return (
    <div className="bg-[rgba(17,24,39,0.7)] border border-[rgba(230,237,243,0.06)] rounded-2xl p-5 hover:border-[rgba(230,237,243,0.12)] transition-all group">
      <div className="flex items-center gap-4 mb-4">
        <div 
          className="w-12 h-12 rounded-xl flex items-center justify-center transition-transform group-hover:scale-110" 
          style={{ backgroundColor: `${color}15`, color: color }}
        >
          <Icon className="w-6 h-6" strokeWidth={2.5} />
        </div>
        <div className="flex-1">
          <div className="text-[9pt] font-semibold text-[rgba(230,237,243,0.4)] mb-0.5">{label}</div>
          <div className="text-[20pt] font-black text-[#E6EDF3] leading-none tracking-tight">
            {value}
          </div>
        </div>
      </div>
      
      <div className="flex items-center gap-1.5">
        <div className={`flex items-center text-[8pt] font-bold ${isPositive ? 'text-[#10B981]' : 'text-[#EF4444]'}`}>
          {isPositive ? <TrendingUp className="w-3.5 h-3.5 mr-0.5" /> : <TrendingDown className="w-3.5 h-3.5 mr-0.5" />}
          {isPositive ? '+' : ''}{trend}%
        </div>
        <div className="text-[7.5pt] text-[rgba(230,237,243,0.25)] font-medium">This Week</div>
      </div>
    </div>
  );
}
