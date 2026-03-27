'use client';

import { DollarSign, BarChart2, Users, ArrowUpRight } from 'lucide-react';

interface BusinessLayerProps {
  leads: number;
  revenue: number;
  pipeline: number;
  conversion: number;
}

export function BusinessLayer({ leads, revenue, pipeline, conversion }: BusinessLayerProps) {
  
  const getColor = (val: number, isRev = false) => {
    if (isRev) return val > 1000 ? 'text-emerald-400 bg-emerald-400/10 border-emerald-400/20' : 'text-amber-400 bg-amber-400/10 border-amber-400/20';
    if (val >= 20) return 'text-emerald-400 bg-emerald-400/10 border-emerald-400/20';
    if (val >= 10) return 'text-amber-400 bg-amber-400/10 border-amber-400/20';
    return 'text-rose-400 bg-rose-400/10 border-rose-400/20';
  };

  return (
    <div className="space-y-6 mt-8">
      <div className="flex items-center gap-3 px-1">
        <DollarSign className="w-5 h-5 text-emerald-400" />
        <h2 className="text-[14pt] font-black text-white">Business</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Leads */}
        <div className={`bg-[rgba(17,24,39,0.7)] border rounded-2xl p-4 flex flex-col justify-between group relative overflow-hidden ${getColor(leads)}`}>
          <div className="flex justify-between items-start mb-3">
            <div className="p-2 rounded-lg bg-current/10 text-current">
              <Users className="w-4 h-4" />
            </div>
            <span className="text-[8pt] font-bold opacity-60 flex items-center gap-1">↑ +2</span>
          </div>
          <div className="relative z-10">
            <div className="text-[20pt] font-black text-white leading-tight mb-1">{leads}</div>
            <div className="text-[8pt] font-bold text-white/40 uppercase tracking-widest">Leads</div>
          </div>
        </div>

        {/* Revenue */}
        <div className={`bg-[rgba(17,24,39,0.7)] border rounded-2xl p-4 flex flex-col justify-between group relative overflow-hidden ${getColor(revenue, true)}`}>
          <div className="flex justify-between items-start mb-3">
            <div className="p-2 rounded-lg bg-current/10 text-current">
              <DollarSign className="w-4 h-4" />
            </div>
            <span className="text-[8pt] font-bold opacity-60 flex items-center gap-1">↑ 12%</span>
          </div>
          <div className="relative z-10">
            <div className="text-[20pt] font-black text-white leading-tight mb-1">${revenue}</div>
            <div className="text-[8pt] font-bold text-white/40 uppercase tracking-widest">Revenue</div>
          </div>
        </div>

        {/* Pipeline */}
        <div className={`bg-[rgba(17,24,39,0.7)] border rounded-2xl p-4 flex flex-col justify-between group relative overflow-hidden ${getColor(pipeline / 100, true)}`}>
          <div className="flex justify-between items-start mb-3">
            <div className="p-2 rounded-lg bg-current/10 text-current">
              <BarChart2 className="w-4 h-4" />
            </div>
            <span className="text-[8pt] font-bold opacity-60 flex items-center gap-1">↑ 5%</span>
          </div>
          <div className="relative z-10">
            <div className="text-[20pt] font-black text-white leading-tight mb-1">{pipeline} ৳</div>
            <div className="text-[8pt] font-bold text-white/40 uppercase tracking-widest">Pipeline</div>
          </div>
        </div>

        {/* Conversion */}
        <div className={`bg-[rgba(17,24,39,0.7)] border rounded-2xl p-4 flex flex-col justify-between group relative overflow-hidden ${getColor(conversion)}`}>
          <div className="flex justify-between items-start mb-3">
            <div className="p-2 rounded-lg bg-current/10 text-current">
              <ArrowUpRight className="w-4 h-4" />
            </div>
            <span className="text-[8pt] font-bold opacity-60 flex items-center gap-1">↓ -1%</span>
          </div>
          <div className="relative z-10">
            <div className="text-[20pt] font-black text-white leading-tight mb-1">{conversion}%</div>
            <div className="text-[8pt] font-bold text-white/40 uppercase tracking-widest">Conversion</div>
          </div>
        </div>
      </div>
    </div>
  );
}
