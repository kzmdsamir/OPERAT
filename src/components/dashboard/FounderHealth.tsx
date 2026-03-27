'use client';

import { Activity, HeartPulse, Moon, BatteryCharging } from 'lucide-react';

interface FounderHealthProps {
  sleepHours: number;
  energyLevel: number; // 0-100
  burnoutRisk: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
}

export function FounderHealth({ sleepHours, energyLevel, burnoutRisk }: FounderHealthProps) {
  
  const getBurnoutColor = (risk: string) => {
    switch (risk) {
      case 'LOW': return 'text-emerald-400 bg-emerald-400/10 border-emerald-400/20';
      case 'MEDIUM': return 'text-orange-400 bg-orange-400/10 border-orange-400/20';
      case 'HIGH': return 'text-rose-400 bg-rose-400/10 border-rose-400/20';
      case 'CRITICAL': return 'text-red-500 bg-red-500/10 border-red-500/50 animate-pulse';
      default: return 'text-white/50 bg-white/5 border-white/10';
    }
  };

  return (
    <div className="bg-[rgba(17,24,39,0.7)] border border-white/5 rounded-3xl p-6">
      <div className="flex items-center gap-3 px-1 mb-6">
        <HeartPulse className="w-5 h-5 text-rose-400" />
        <h2 className="text-[14pt] font-black text-white">Founder Health Monitor</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Recovery / Sleep */}
        <div className="flex items-center gap-4 bg-white/5 border border-white/5 rounded-2xl p-4">
          <div className="w-12 h-12 rounded-xl bg-indigo-500/10 flex items-center justify-center shrink-0">
            <Moon className="w-6 h-6 text-indigo-400" />
          </div>
          <div>
            <div className="text-[16pt] font-black text-white leading-tight">{sleepHours}h</div>
            <div className="text-[8pt] font-bold text-white/40 uppercase tracking-widest">Avg Sleep (7d)</div>
          </div>
        </div>

        {/* Cognitive Energy */}
        <div className="flex items-center gap-4 bg-white/5 border border-white/5 rounded-2xl p-4">
          <div className="w-12 h-12 rounded-xl bg-amber-500/10 flex items-center justify-center shrink-0">
            <BatteryCharging className="w-6 h-6 text-amber-400" />
          </div>
          <div className="w-full">
            <div className="flex justify-between items-baseline mb-1">
              <span className="text-[16pt] font-black text-white leading-tight">{energyLevel}%</span>
              <span className="text-[8pt] font-bold text-white/40 uppercase tracking-widest">Energy</span>
            </div>
            <div className="h-1.5 w-full bg-white/10 rounded-full overflow-hidden">
               <div className="h-full bg-amber-400" style={{ width: `${energyLevel}%` }} />
            </div>
          </div>
        </div>

        {/* Burnout Indicator */}
        <div className={`flex items-center gap-4 border rounded-2xl p-4 ${getBurnoutColor(burnoutRisk)}`}>
          <div className="w-12 h-12 rounded-xl bg-black/20 flex items-center justify-center shrink-0">
            <Activity className="w-6 h-6" />
          </div>
          <div>
            <div className="text-[14pt] font-black leading-tight uppercase tracking-tight">{burnoutRisk}</div>
            <div className="text-[8pt] font-bold opacity-60 uppercase tracking-widest">System Load Risk</div>
          </div>
        </div>

      </div>
    </div>
  );
}
