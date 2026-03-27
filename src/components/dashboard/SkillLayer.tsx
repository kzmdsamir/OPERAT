'use client';

import { Brain, GraduationCap, Zap, CheckCircle, Code } from 'lucide-react';

interface SkillLayerProps {
  skillGrowth: number;
  aiDepth: number;
  featureVelocity: number;
  knowledgeApplied: boolean;
}

export function SkillLayer({ skillGrowth, aiDepth, featureVelocity, knowledgeApplied }: SkillLayerProps) {
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3 px-1">
        <Brain className="w-5 h-5 text-amber-400" />
        <h2 className="text-[14pt] font-black text-white">Skill & Intelligence</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Skill Growth Index */}
        <div className="bg-[rgba(17,24,39,0.7)] border border-white/5 rounded-2xl p-4 flex flex-col justify-between group">
          <div className="flex justify-between items-start mb-2">
            <div className="p-2 rounded-lg bg-amber-400/10 text-amber-400">
              <GraduationCap className="w-4 h-4" />
            </div>
            <span className="text-[7pt] font-black text-amber-400 bg-amber-400/10 px-1.5 py-0.5 rounded-md">SKILL INDEX</span>
          </div>
          <div>
            <div className="text-[18pt] font-black text-white leading-tight">{skillGrowth}%</div>
            <div className="text-[7.5pt] font-bold text-white/30 uppercase tracking-wider">Weekly Learning Index</div>
          </div>
        </div>

        {/* AI Learning Depth */}
        <div className="bg-[rgba(17,24,39,0.7)] border border-white/5 rounded-2xl p-4 flex flex-col justify-between group">
          <div className="flex justify-between items-start mb-2">
            <div className="p-2 rounded-lg bg-cyan-400/10 text-cyan-400">
              <Brain className="w-4 h-4" />
            </div>
            <span className="text-[7pt] font-black text-cyan-400 bg-cyan-400/10 px-1.5 py-0.5 rounded-md">AI DEPTH</span>
          </div>
          <div>
            <div className="text-[18pt] font-black text-white leading-tight">{aiDepth}%</div>
            <div className="text-[7.5pt] font-bold text-white/30 uppercase tracking-wider">Technical Mastery</div>
          </div>
        </div>

        {/* Feature Velocity */}
        <div className="bg-[rgba(17,24,39,0.7)] border border-white/5 rounded-2xl p-4 flex flex-col justify-between group">
          <div className="flex justify-between items-start mb-2">
            <div className="p-2 rounded-lg bg-purple-400/10 text-purple-400">
              <Code className="w-4 h-4" />
            </div>
            <span className="text-[7pt] font-black text-purple-400 bg-purple-400/10 px-1.5 py-0.5 rounded-md">VELOCITY</span>
          </div>
          <div>
            <div className="text-[18pt] font-black text-white leading-tight">{featureVelocity} / wk</div>
            <div className="text-[7.5pt] font-bold text-white/30 uppercase tracking-wider">Ship Frequency</div>
          </div>
        </div>

        {/* Knowledge Applied Today */}
        <div className="bg-[rgba(17,24,39,0.7)] border border-white/5 rounded-2xl p-4 flex flex-col justify-between group">
          <div className="flex justify-between items-start mb-2">
            <div className="p-2 rounded-lg bg-emerald-400/10 text-emerald-400">
              <CheckCircle className="w-4 h-4" />
            </div>
            <span className="text-[7pt] font-black text-emerald-400 bg-emerald-400/10 px-1.5 py-0.5 rounded-md">APPLICATION</span>
          </div>
          <div>
            <div className="text-[18pt] font-black text-white leading-tight">{knowledgeApplied ? 'YES' : 'NO'}</div>
            <div className="text-[7.5pt] font-bold text-white/30 uppercase tracking-wider">Knowledge Applied Today</div>
          </div>
        </div>
      </div>
    </div>
  );
}
