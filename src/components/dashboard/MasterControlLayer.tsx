'use client';

import { Target, Zap, Flame, Crown } from 'lucide-react';

interface MasterControlProps {
  masterScore: number;
  northStar: number;
  velocity: number;
  streak: number;
}

export function MasterControlLayer({ masterScore, northStar, velocity, streak }: MasterControlProps) {
  
  // Semantic color helper
  const getColor = (val: number, isStreak = false) => {
    if (isStreak) return val > 3 ? 'text-emerald-400 bg-emerald-400/10' : val > 0 ? 'text-amber-400 bg-amber-400/10' : 'text-rose-400 bg-rose-400/10';
    if (val >= 80) return 'text-emerald-400 bg-emerald-400/10 border-emerald-400/20';
    if (val >= 60) return 'text-amber-400 bg-amber-400/10 border-amber-400/20';
    return 'text-rose-400 bg-rose-400/10 border-rose-400/20';
  };

  const getArrow = (val: number) => val >= 80 ? '↑ +5%' : val >= 60 ? '↑ +1%' : '↓ -3%';

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3 px-1">
        <Crown className="w-6 h-6 text-yellow-500" />
        <h2 className="text-[16pt] font-black text-white tracking-tight">Master Control</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        
        {/* BIG: Master Score */}
        <div className={`bg-[rgba(17,24,39,0.8)] border-2 rounded-3xl p-6 flex flex-col justify-between group relative overflow-hidden ${getColor(masterScore)}`}>
          <div className="absolute -right-10 -top-10 w-40 h-40 bg-current opacity-10 rounded-full blur-3xl group-hover:scale-150 transition-all duration-700" />
          <div className="flex justify-between items-start mb-4 relative z-10">
            <div className="p-3 rounded-2xl bg-current/10">
              <Crown className="w-6 h-6 text-current" />
            </div>
            <div className="text-right">
              <span className="text-[9pt] font-black uppercase tracking-widest block mb-1 opacity-80">Master Score</span>
              <span className="text-[10pt] font-bold opacity-60 flex items-center gap-1 justify-end">
                {getArrow(masterScore)}
              </span>
            </div>
          </div>
          <div className="relative z-10 font-black text-white flex items-baseline gap-2">
            <span className="text-[42pt] leading-none tracking-tighter">{masterScore}</span>
            <span className="text-[18pt] text-white/40">%</span>
          </div>
          
          {/* Mini Sparkline Mock */}
          <div className="mt-6 h-8 w-full flex items-end gap-1 opacity-50">
            {[40, 55, 60, 75, 70, 85, masterScore].map((h, i) => (
              <div key={i} className="flex-1 bg-current rounded-t-sm" style={{ height: `${h}%` }} />
            ))}
          </div>
        </div>

        {/* North Star Progress */}
        <div className="bg-[rgba(17,24,39,0.7)] border border-white/5 rounded-3xl p-6 flex flex-col justify-between group relative">
          <div className="flex justify-between items-start mb-4">
            <div className="p-3 rounded-2xl bg-cyan-400/10 text-cyan-400">
              <Target className="w-5 h-5" />
            </div>
            <span className="text-[9pt] font-black text-cyan-400 bg-cyan-400/10 px-2.5 py-1 rounded-lg">NORTH STAR</span>
          </div>
          <div className="mb-4">
            <div className="text-[28pt] font-black text-white leading-none tracking-tight mb-2">{northStar}%</div>
            <div className="text-[8.5pt] font-bold text-white/40 uppercase tracking-widest">Monthly Income Goal</div>
          </div>
          <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
            <div className="h-full bg-cyan-400 transition-all duration-1000" style={{ width: `${northStar}%` }} />
          </div>
        </div>

        {/* Weekly Velocity */}
        <div className={`bg-[rgba(17,24,39,0.7)] border border-white/5 rounded-3xl p-6 flex flex-col justify-between group relative ${velocity > 10 ? 'border-amber-400/20' : ''}`}>
          <div className="flex justify-between items-start mb-4">
            <div className={`p-3 rounded-2xl ${velocity > 10 ? 'bg-amber-400/10 text-amber-400' : 'bg-white/5 text-white/40'}`}>
              <Zap className="w-5 h-5" />
            </div>
            <span className="text-[10pt] font-bold text-white/40 flex items-center gap-1">
              {velocity > 10 ? '↑ Peak' : '→ Stable'}
            </span>
          </div>
          <div>
            <div className="text-[28pt] font-black text-white leading-none tracking-tight mb-2">{velocity}</div>
            <div className="text-[8.5pt] font-bold text-white/40 uppercase tracking-widest">Ops Velocity / Wk</div>
          </div>
          {/* Mini Sparkline Mock */}
          <div className="mt-4 h-8 w-full flex items-end justify-between px-1 opacity-20 group-hover:opacity-60 transition-opacity">
             <svg width="100%" height="100%" viewBox="0 0 100 30" preserveAspectRatio="none">
                <path d="M0,30 L20,15 L40,25 L60,10 L80,20 L100,0" fill="none" stroke="currentColor" strokeWidth="3" vectorEffect="non-scaling-stroke" className={velocity > 10 ? 'text-amber-400' : 'text-white'} />
             </svg>
          </div>
        </div>

        {/* Consistency Streak */}
        <div className={`bg-[rgba(17,24,39,0.7)] border border-white/5 rounded-3xl p-6 flex flex-col justify-between group relative ${streak > 0 ? 'border-orange-500/20' : ''}`}>
          <div className="absolute right-0 top-1/2 -translate-y-1/2 text-[100pt] opacity-5 pointer-events-none transform translate-x-1/4">🔥</div>
          <div className="flex justify-between items-start mb-4 relative z-10">
            <div className={`p-3 rounded-2xl ${streak > 0 ? 'bg-orange-500/10 text-orange-500' : 'bg-white/5 text-white/40'}`}>
              <Flame className="w-5 h-5" />
            </div>
            <span className={`text-[8pt] font-black uppercase tracking-widest px-2 py-1 rounded-md ${getColor(streak, true)}`}>
               {streak > 3 ? 'UNSTOPPABLE' : streak > 0 ? 'BUILDING' : 'BROKEN'}
            </span>
          </div>
          <div className="relative z-10">
            <div className="text-[28pt] font-black text-white leading-none tracking-tight mb-2">{streak} <span className="text-[14pt] text-white/30 tracking-normal">Days</span></div>
            <div className="text-[8.5pt] font-bold text-white/40 uppercase tracking-widest">Consistency Streak</div>
          </div>
        </div>

      </div>
    </div>
  );
}
