'use client';

const TARGETS = [
  { label: 'Product Development', domain: 'Product', current: 0, target: 30, color: '#00E5FF' },
  { label: 'Portfolio Growth', domain: 'Portfolio', current: 0, target: 10, color: '#7C3AED' },
  { label: 'Marketing Reach', domain: 'Marketing', current: 0, target: 210, color: '#10B981' },
  { label: 'AI Topics Research', domain: 'AI Learning', current: 0, target: 36, color: '#F59E0B' },
  { label: 'Revenue Milestone', domain: 'Revenue', current: 0, target: 5000, color: '#EF4444' },
];

interface ProgressTargetsProps {
  metrics: {
    totalFeatures: number;
    totalVideos: number;
    totalPosts: number;
    totalAiTopics: number;
    revenue: number;
  };
}

export function ProgressTargets({ metrics }: ProgressTargetsProps) {
  const data = TARGETS.map(t => {
    let current = 0;
    if (t.domain === 'Product') current = metrics.totalFeatures;
    if (t.domain === 'Portfolio') current = metrics.totalVideos;
    if (t.domain === 'Marketing') current = metrics.totalPosts;
    if (t.domain === 'AI Learning') current = metrics.totalAiTopics;
    if (t.domain === 'Revenue') current = metrics.revenue;
    
    return { ...t, current };
  });

  return (
    <div className="bg-[rgba(17,24,39,0.7)] border border-[rgba(230,237,243,0.06)] rounded-3xl p-6 h-full">
      <h2 className="text-[12pt] font-black text-white mb-6">90-Day Progress Targets</h2>
      <div className="space-y-6">
        {data.map((target, i) => {
          const progress = Math.min(100, (target.current / target.target) * 100);
          return (
            <div key={i}>
              <div className="flex justify-between items-end mb-2">
                <div>
                  <div className="text-[9pt] font-black text-white">{target.label}</div>
                  <div className="text-[7.5pt] font-bold text-white/30 uppercase tracking-widest">{target.domain}</div>
                </div>
                <div className="text-[10pt] font-black text-white">
                  {target.current} <span className="text-[8pt] text-white/30">/ {target.target}</span>
                </div>
              </div>
              <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
                <div 
                  className="h-full transition-all duration-1000" 
                  style={{ width: `${progress}%`, backgroundColor: target.color }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
