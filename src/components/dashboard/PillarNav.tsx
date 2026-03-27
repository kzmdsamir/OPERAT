'use client';

import { BarChart3, Box, Share2, Film, Brain, DollarSign, Calendar, Settings, TrendingUp } from 'lucide-react';

const PILLARS = [
  { id: 'general', label: 'Strategic', icon: BarChart3, color: '#06B6D4' },
  { id: 'execution', label: 'Execution', icon: Calendar, color: '#4F8FFF' },
  { id: 'development', label: 'Development', icon: Box, color: '#00E5FF' },
  { id: 'ai_learning', label: 'AI Learning', icon: Brain, color: '#F59E0B' },
  { id: 'portfolio', label: 'Portfolio', icon: Film, color: '#7C3AED' },
  { id: 'marketing', label: 'Marketing', icon: Share2, color: '#10B981' },
  { id: 'outreach', label: 'Outreach', icon: DollarSign, color: '#EC4899' },
  { id: 'productivity', label: 'Productivity', icon: Settings, color: '#6366F1' },
  { id: 'content', label: 'Content', icon: Film, color: '#F472B6' },
  { id: 'weekly', label: 'Weekly', icon: TrendingUp, color: '#2dd4bf' },
];

interface PillarNavProps {
  activePillar: string;
  onPillarChange: (id: string) => void;
}

export function PillarNav({ activePillar, onPillarChange }: PillarNavProps) {
  return (
    <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-2 sm:pb-0">
      {PILLARS.map((p) => {
        const isActive = activePillar === p.id;
        return (
          <button
            key={p.id}
            onClick={() => onPillarChange(p.id)}
            className={`flex items-center gap-2.5 px-4 py-2.5 rounded-xl border transition-all whitespace-nowrap ${
              isActive 
                ? 'bg-[rgba(79,143,255,0.12)] border-[rgba(79,143,255,0.3)] text-[#4f8fff] shadow-[0_0_15px_rgba(79,143,255,0.1)]' 
                : 'bg-[rgba(17,24,39,0.5)] border-[rgba(230,237,243,0.06)] text-[rgba(230,237,243,0.4)] hover:text-white hover:bg-[rgba(255,255,255,0.04)]'
            }`}
          >
            <p.icon className={`w-4 h-4 ${isActive ? 'text-[#4f8fff]' : ''}`} />
            <span className="text-[9pt] font-black uppercase tracking-widest">{p.label}</span>
          </button>
        );
      })}
    </div>
  );
}
