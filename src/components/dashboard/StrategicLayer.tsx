'use client';

import { Target, Flag, Zap, PieChart, ShieldCheck } from 'lucide-react';

interface StrategicLayerProps {
  northStar: number;
  missionProgress: number;
  velocity: number;
  alignment: number;
  focusAllocation: { label: string; value: number; color: string }[];
}

export function StrategicLayer({ northStar, missionProgress, velocity, alignment, focusAllocation }: StrategicLayerProps) {
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3 px-1">
        <Target className="w-5 h-5 text-cyan-400" />
        <h2 className="text-[14pt] font-black text-white">Dashboard</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
        {/* North Star */}
        <div className="bg-[rgba(17,24,39,0.7)] border border-white/5 rounded-2xl p-4 flex flex-col justify-between group">
          <div className="flex justify-between items-start mb-2">
            <div className="p-2 rounded-lg bg-cyan-400/10 text-cyan-400">
              <StarIcon className="w-4 h-4" />
            </div>
            <span className="text-[7pt] font-black text-cyan-400 bg-cyan-400/10 px-1.5 py-0.5 rounded-md">NORTH STAR</span>
          </div>
          <div>
            <div className="text-[18pt] font-black text-white leading-tight">{northStar}%</div>
            <div className="text-[7.5pt] font-bold text-white/30 uppercase tracking-wider">Goal Progress</div>
          </div>
          <div className="mt-3 h-1 w-full bg-white/5 rounded-full overflow-hidden">
            <div className="h-full bg-cyan-400 transition-all duration-1000" style={{ width: `${northStar}%` }} />
          </div>
        </div>

        {/* 90-Day Mission */}
        <div className="bg-[rgba(17,24,39,0.7)] border border-white/5 rounded-2xl p-4 flex flex-col justify-between group">
          <div className="flex justify-between items-start mb-2">
            <div className="p-2 rounded-lg bg-emerald-400/10 text-emerald-400">
              <Flag className="w-4 h-4" />
            </div>
            <span className="text-[7pt] font-black text-emerald-400 bg-emerald-400/10 px-1.5 py-0.5 rounded-md">MISSION</span>
          </div>
          <div>
            <div className="text-[18pt] font-black text-white leading-tight">{missionProgress}%</div>
            <div className="text-[7.5pt] font-bold text-white/30 uppercase tracking-wider">90-Day Completion</div>
          </div>
          <div className="mt-3 h-1 w-full bg-white/5 rounded-full overflow-hidden">
            <div className="h-full bg-emerald-400 transition-all duration-1000" style={{ width: `${missionProgress}%` }} />
          </div>
        </div>

        {/* Weekly Velocity */}
        <div className="bg-[rgba(17,24,39,0.7)] border border-white/5 rounded-2xl p-4 flex flex-col justify-between group">
          <div className="flex justify-between items-start mb-2">
            <div className="p-2 rounded-lg bg-amber-400/10 text-amber-400">
              <Zap className="w-4 h-4" />
            </div>
            <span className="text-[7pt] font-black text-amber-400 bg-amber-400/10 px-1.5 py-0.5 rounded-md">MOMENTUM</span>
          </div>
          <div>
            <div className="text-[18pt] font-black text-white leading-tight">{velocity}</div>
            <div className="text-[7.5pt] font-bold text-white/30 uppercase tracking-wider">Weekly Velocity</div>
          </div>
        </div>

        {/* Alignment Score */}
        <div className="bg-[rgba(17,24,39,0.7)] border border-white/5 rounded-2xl p-4 flex flex-col justify-between group">
          <div className="flex justify-between items-start mb-2">
            <div className="p-2 rounded-lg bg-indigo-400/10 text-indigo-400">
              <ShieldCheck className="w-4 h-4" />
            </div>
            <span className="text-[7pt] font-black text-indigo-400 bg-indigo-400/10 px-1.5 py-0.5 rounded-md">STRATEGY</span>
          </div>
          <div>
            <div className="text-[18pt] font-black text-white leading-tight">{alignment}%</div>
            <div className="text-[7.5pt] font-bold text-white/30 uppercase tracking-wider">Alignment Score</div>
          </div>
        </div>

        {/* Priority Filter / Quick Info */}
        <div className="bg-gradient-to-br from-cyan-400/10 to-transparent border border-cyan-400/20 rounded-2xl p-4 flex flex-col justify-center">
          <div className="text-[7pt] font-black text-cyan-400 uppercase tracking-widest mb-1">Top Priorities</div>
          <div className="space-y-1">
            <div className="text-[9pt] font-bold text-white/80 flex items-center gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-cyan-400" /> OPERAT MVP
            </div>
            <div className="text-[9pt] font-bold text-white/80 flex items-center gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-purple-400" /> AI Masterclass
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function StarIcon({ className }: { className?: string }) {
  return (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
    </svg>
  );
}
