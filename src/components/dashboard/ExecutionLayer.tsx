'use client';

import { Activity, Clock, Target, Zap } from 'lucide-react';

interface ExecutionLayerProps {
  executionScore: number;
  deepWork: number;
  efficiency: number;
  planningAccuracy: number;
}

export function ExecutionLayer({ executionScore, deepWork, efficiency, planningAccuracy }: ExecutionLayerProps) {
  
  const getColor = (val: number) => {
    if (val >= 80) return 'text-emerald-400 bg-emerald-400/10 border-emerald-400/20';
    if (val >= 60) return 'text-amber-400 bg-amber-400/10 border-amber-400/20';
    return 'text-rose-400 bg-rose-400/10 border-rose-400/20';
  };

  const getArrow = (val: number) => val >= 80 ? '↑ +5%' : val >= 60 ? '↑ +1%' : '↓ -3%';

  return (
    <div className="space-y-6 mt-8">
      <div className="flex items-center gap-3 px-1">
        <Activity className="w-5 h-5 text-purple-400" />
        <h2 className="text-[14pt] font-black text-white">Execution</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Execution Score */}
        <div className={`bg-[rgba(17,24,39,0.7)] border rounded-2xl p-4 flex flex-col justify-between group relative overflow-hidden ${getColor(executionScore)}`}>
          <div className="flex justify-between items-start mb-3">
            <div className="p-2 rounded-lg bg-current/10 text-current">
              <Target className="w-4 h-4" />
            </div>
            <span className="text-[8pt] font-bold opacity-60 flex items-center gap-1">{getArrow(executionScore)}</span>
          </div>
          <div className="relative z-10">
            <div className="text-[20pt] font-black text-white leading-tight mb-1">{executionScore}%</div>
            <div className="text-[8pt] font-bold text-white/40 uppercase tracking-widest">Execution Score</div>
          </div>
          {/* Sparkline */}
          <div className="absolute bottom-0 left-0 w-full h-10 opacity-20 pointer-events-none">
             <svg width="100%" height="100%" viewBox="0 0 100 30" preserveAspectRatio="none">
                <path d="M0,25 L20,20 L40,15 L60,25 L80,10 L100,5" fill="none" stroke="currentColor" strokeWidth="2" vectorEffect="non-scaling-stroke"/>
             </svg>
          </div>
        </div>

        {/* Deep Work */}
        <div className={`bg-[rgba(17,24,39,0.7)] border rounded-2xl p-4 flex flex-col justify-between group relative overflow-hidden ${deepWork > 3 ? getColor(90) : getColor(50)}`}>
          <div className="flex justify-between items-start mb-3">
            <div className="p-2 rounded-lg bg-current/10 text-current">
              <Clock className="w-4 h-4" />
            </div>
            <span className="text-[8pt] font-bold opacity-60 flex items-center gap-1">{deepWork > 5 ? '↑ +1hr' : '–'}</span>
          </div>
          <div className="relative z-10">
            <div className="text-[20pt] font-black text-white leading-tight mb-1">{deepWork} <span className="text-[12pt] text-white/30">hrs</span></div>
            <div className="text-[8pt] font-bold text-white/40 uppercase tracking-widest">Deep Work</div>
          </div>
           {/* Sparkline */}
          <div className="absolute bottom-0 left-0 w-full h-10 opacity-20 pointer-events-none">
             <svg width="100%" height="100%" viewBox="0 0 100 30" preserveAspectRatio="none">
                <path d="M0,30 L20,10 L40,25 L60,5 L80,15 L100,0" fill="none" stroke="currentColor" strokeWidth="2" vectorEffect="non-scaling-stroke"/>
             </svg>
          </div>
        </div>

        {/* Efficiency */}
        <div className={`bg-[rgba(17,24,39,0.7)] border rounded-2xl p-4 flex flex-col justify-between group relative overflow-hidden ${getColor(efficiency)}`}>
          <div className="flex justify-between items-start mb-3">
            <div className="p-2 rounded-lg bg-current/10 text-current">
              <Zap className="w-4 h-4" />
            </div>
            <span className="text-[8pt] font-bold opacity-60 flex items-center gap-1">{getArrow(efficiency)}</span>
          </div>
          <div className="relative z-10">
            <div className="text-[20pt] font-black text-white leading-tight mb-1">{efficiency}%</div>
            <div className="text-[8pt] font-bold text-white/40 uppercase tracking-widest">Efficiency</div>
          </div>
           {/* Sparkline */}
          <div className="absolute bottom-0 left-0 w-full h-10 opacity-20 pointer-events-none">
             <svg width="100%" height="100%" viewBox="0 0 100 30" preserveAspectRatio="none">
                <path d="M0,15 L20,10 L40,15 L60,5 L80,5 L100,0" fill="none" stroke="currentColor" strokeWidth="2" vectorEffect="non-scaling-stroke"/>
             </svg>
          </div>
        </div>

        {/* Planning Accuracy */}
        <div className={`bg-[rgba(17,24,39,0.7)] border rounded-2xl p-4 flex flex-col justify-between group relative overflow-hidden ${getColor(planningAccuracy)}`}>
          <div className="flex justify-between items-start mb-3">
            <div className="p-2 rounded-lg bg-current/10 text-current">
              <Target className="w-4 h-4" />
            </div>
            <span className="text-[8pt] font-bold opacity-60 flex items-center gap-1">{getArrow(planningAccuracy)}</span>
          </div>
          <div className="relative z-10">
            <div className="text-[20pt] font-black text-white leading-tight mb-1">{planningAccuracy}%</div>
            <div className="text-[8pt] font-bold text-white/40 uppercase tracking-widest">Plan Accuracy</div>
          </div>
           {/* Sparkline */}
          <div className="absolute bottom-0 left-0 w-full h-10 opacity-20 pointer-events-none">
             <svg width="100%" height="100%" viewBox="0 0 100 30" preserveAspectRatio="none">
                <path d="M0,25 L20,15 L40,10 L60,20 L80,5 L100,10" fill="none" stroke="currentColor" strokeWidth="2" vectorEffect="non-scaling-stroke"/>
             </svg>
          </div>
        </div>
      </div>
    </div>
  );
}
