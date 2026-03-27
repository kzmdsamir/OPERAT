'use client';

import { Brain, GraduationCap, Code, Star } from 'lucide-react';

interface GrowthLayerProps {
  skillGrowth: number;
  learningDepth: number;
  portfolioStrength: number;
  featureVelocity: number;
}

export function GrowthLayer({ skillGrowth, learningDepth, portfolioStrength, featureVelocity }: GrowthLayerProps) {
  
  const getColor = (val: number) => {
    if (val >= 80) return 'text-cyan-400 bg-cyan-400/10 border-cyan-400/20';
    if (val >= 60) return 'text-blue-400 bg-blue-400/10 border-blue-400/20';
    return 'text-indigo-400 bg-indigo-400/10 border-indigo-400/20';
  };

  return (
    <div className="space-y-6 mt-8">
      <div className="flex items-center gap-3 px-1">
        <GraduationCap className="w-5 h-5 text-cyan-400" />
        <h2 className="text-[14pt] font-black text-white">Growth & Skills</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Skill Growth */}
        <div className={`bg-[rgba(17,24,39,0.7)] border rounded-2xl p-4 flex flex-col justify-between group relative overflow-hidden ${getColor(skillGrowth)}`}>
          <div className="flex justify-between items-start mb-3">
            <div className="p-2 rounded-lg bg-current/10 text-current">
              <Brain className="w-4 h-4" />
            </div>
            <span className="text-[8pt] font-bold opacity-60 flex items-center gap-1">↑ +8%</span>
          </div>
          <div className="relative z-10">
            <div className="text-[20pt] font-black text-white leading-tight mb-1">{skillGrowth}%</div>
            <div className="text-[8pt] font-bold text-white/40 uppercase tracking-widest">Skill Index</div>
          </div>
        </div>

        {/* Learning Depth */}
        <div className={`bg-[rgba(17,24,39,0.7)] border rounded-2xl p-4 flex flex-col justify-between group relative overflow-hidden ${getColor(learningDepth)}`}>
          <div className="flex justify-between items-start mb-3">
            <div className="p-2 rounded-lg bg-current/10 text-current">
              <GraduationCap className="w-4 h-4" />
            </div>
            <span className="text-[8pt] font-bold opacity-60 flex items-center gap-1">↑ +2%</span>
          </div>
          <div className="relative z-10">
            <div className="text-[20pt] font-black text-white leading-tight mb-1">{learningDepth}%</div>
            <div className="text-[8pt] font-bold text-white/40 uppercase tracking-widest">AI Depth</div>
          </div>
        </div>

        {/* Portfolio Strength */}
        <div className={`bg-[rgba(17,24,39,0.7)] border rounded-2xl p-4 flex flex-col justify-between group relative overflow-hidden ${getColor(portfolioStrength)}`}>
          <div className="flex justify-between items-start mb-3">
            <div className="p-2 rounded-lg bg-current/10 text-current">
              <Star className="w-4 h-4" />
            </div>
            <span className="text-[8pt] font-bold opacity-60 flex items-center gap-1">→ 0%</span>
          </div>
          <div className="relative z-10">
            <div className="text-[20pt] font-black text-white leading-tight mb-1">{portfolioStrength}/100</div>
            <div className="text-[8pt] font-bold text-white/40 uppercase tracking-widest">Portfolio</div>
          </div>
        </div>

        {/* Feature Velocity */}
        <div className={`bg-[rgba(17,24,39,0.7)] border rounded-2xl p-4 flex flex-col justify-between group relative overflow-hidden ${ getColor(featureVelocity * 10) }`}>
          <div className="flex justify-between items-start mb-3">
            <div className="p-2 rounded-lg bg-current/10 text-current">
              <Code className="w-4 h-4" />
            </div>
            <span className="text-[8pt] font-bold opacity-60 flex items-center gap-1">↑ +4</span>
          </div>
          <div className="relative z-10">
            <div className="text-[20pt] font-black text-white leading-tight mb-1">{featureVelocity}</div>
            <div className="text-[8pt] font-bold text-white/40 uppercase tracking-widest">Shipped / Wk</div>
          </div>
        </div>
      </div>
    </div>
  );
}
