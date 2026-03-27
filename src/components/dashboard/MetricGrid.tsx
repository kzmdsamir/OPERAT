'use client';

import { LucideIcon, Zap, Target, TrendingUp, Users, Bug, MousePointer2, Beaker, DollarSign, GitCommit, GraduationCap, Clock } from 'lucide-react';

interface Metric {
  label: string;
  value: string | number;
  target?: string;
  trend?: string;
  icon: LucideIcon;
  color: string;
}

interface MetricGridProps {
  metrics: {
    totalFeatures: number;
    totalVideos: number;
    totalPosts: number;
    totalAiTopics: number;
    deepWorkHours: number;
    bugsFixed: number;
    leadsGenerated: number;
    aiExperiments: number;
    revenue: number;
    betaUsers: number;
    commits: number;
    learningMins: number;
    weeklyTrends: {
      features: number;
      videos: number;
      posts: number;
      aiTopics: number;
    };
  };
}

export function MetricGrid({ metrics: m }: MetricGridProps) {
  const items: Metric[] = [
    { label: 'Features Shipped', value: m.totalFeatures, target: '30', trend: `↑${m.weeklyTrends.features}`, icon: Zap, color: '#00E5FF' },
    { label: 'Portfolio Videos', value: m.totalVideos, target: '10', trend: `↑${m.weeklyTrends.videos}`, icon: Target, color: '#7C3AED' },
    { label: 'Posts Published', value: m.totalPosts, target: '210', trend: `↑${m.weeklyTrends.posts}`, icon: TrendingUp, color: '#10B981' },
    { label: 'AI Topics Learned', value: m.totalAiTopics, target: '36', trend: `↑${m.weeklyTrends.aiTopics}`, icon: GraduationCap, color: '#F59E0B' },
    { label: 'Deep Work Hours', value: `${m.deepWorkHours}h`, icon: Clock, color: '#6366F1' },
    { label: 'Bugs Fixed', value: m.bugsFixed, icon: Bug, color: '#EF4444' },
    { label: 'Leads Generated', value: m.leadsGenerated, icon: MousePointer2, color: '#EC4899' },
    { label: 'AI Experiments', value: m.aiExperiments, icon: Beaker, color: '#8B5CF6' },
    { label: 'Revenue', value: `$${m.revenue}`, icon: DollarSign, color: '#10B981' },
    { label: 'Beta Users', value: m.betaUsers, icon: Users, color: '#06B6D4' },
    { label: 'Commits', value: m.commits, icon: GitCommit, color: '#F97316' },
    { label: 'Learning Time', value: `${m.learningMins}m`, icon: GraduationCap, color: '#0ea5e9' },
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4">
      {items.map((item, i) => (
        <div 
          key={i} 
          className="bg-[rgba(17,24,39,0.7)] border border-[rgba(230,237,243,0.06)] rounded-2xl p-4 flex flex-col justify-between hover:border-[rgba(230,237,243,0.15)] transition-all group"
        >
          <div className="flex justify-between items-start mb-2">
            <div className="p-2 rounded-lg bg-white/5 text-[rgba(230,237,243,0.4)] group-hover:bg-white/10 group-hover:text-white transition-all">
              <item.icon className="w-4 h-4" style={{ color: item.color }} />
            </div>
            {item.trend && (
              <span className="text-[7pt] font-black text-[#10B981] bg-[#10B981]/10 px-1.5 py-0.5 rounded-md">
                {item.trend}
              </span>
            )}
          </div>
          <div>
            <div className="text-[14pt] font-black text-white leading-tight">
              {item.value}
              {item.target && <span className="text-[9pt] text-white/30 font-bold ml-1">/ {item.target}</span>}
            </div>
            <div className="text-[7.5pt] font-bold text-[rgba(230,237,243,0.3)] uppercase tracking-wider mt-0.5 truncate">
              {item.label}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
