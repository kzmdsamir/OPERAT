'use client';

import { useState, useEffect, useCallback } from 'react';
import { createClient } from '@/lib/supabase/client';
import { useRouter } from 'next/navigation';

import { PillarNav } from '@/components/dashboard/PillarNav';
import { AnalyticsHeatmap } from '@/components/dashboard/AnalyticsHeatmap';
import { ProgressTargets } from '@/components/dashboard/ProgressTargets';
import { ActivityLog } from '@/components/dashboard/ActivityLog';
import { CalendarCard } from '@/components/dashboard/CalendarCard';
import { TodayCommand } from '@/components/dashboard/TodayCommand';
import { AiInsights } from '@/components/dashboard/AiInsights';
import { YouTubeIngest } from '@/components/dashboard/YouTubeIngest';
import { FounderHealth } from '@/components/dashboard/FounderHealth';
import { MasterControlLayer } from '@/components/dashboard/MasterControlLayer';
import { ExecutionLayer } from '@/components/dashboard/ExecutionLayer';
import { BusinessLayer } from '@/components/dashboard/BusinessLayer';
import { GrowthLayer } from '@/components/dashboard/GrowthLayer';

import { 
  BarChart3, 
  Search, 
  Bell, 
  Star,
  Clock,
  PieChart,
  Activity as ActivityIcon,
  LayoutDashboard,
  BrainCircuit
} from 'lucide-react';
import { Activity, Category, CATEGORY_CONFIG, getTypeLabel } from '@/types';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  Tooltip, 
  ResponsiveContainer, 
  Cell,
  PieChart as RePieChart,
  Pie
} from 'recharts';

interface DashboardData {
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
    streak: number;
    totalActivities: number;
    weeklyTrends: {
      features: number;
      videos: number;
      posts: number;
      aiTopics: number;
    };
    executionScore?: number;
    growthScore?: number;
    masterScore?: number;
    weeklyVelocity?: number;
    skillGrowthIndex?: number;
    conversionRate?: number;

  };
  categoryBreakdown: { category: string; count: number; color: string }[];
  weeklyBarData: { day: string; dayName: string; count: number; date: string }[];
  heatmapData: { date: string; count: number }[][];
  totalActivities: number;
}

export default function DashboardPage() {
  const [data, setData] = useState<DashboardData | null>(null);
  const [activities, setActivities] = useState<Activity[]>([]);
  const [loading, setLoading] = useState(true);
  const [activePillar, setActivePillar] = useState<Category>('execution');
  
  const supabase = createClient();
  const router = useRouter();

  const fetchDashboard = useCallback(async () => {
    try {
      const res = await fetch('/api/analytics/dashboard');
      const json = await res.json();
      if (json.data) setData(json.data);
    } catch (err) {
      console.error('Failed to fetch dashboard:', err);
    }
  }, []);

  const fetchActivities = useCallback(async () => {
    try {
      const res = await fetch('/api/activities?limit=10&sort=created_at&order=desc');
      const json = await res.json();
      if (json.data) setActivities(json.data);
    } catch (err) {
      console.error('Failed to fetch activities:', err);
    }
  }, []);

  useEffect(() => {
    const init = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) {
        router.push('/login');
        return;
      }
      await Promise.all([fetchDashboard(), fetchActivities()]);
      setLoading(false);
    };
    init();
  }, [supabase, router, fetchDashboard, fetchActivities]);

  if (loading || !data) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#0B0F1A]">
        <div className="text-center animate-pulse">
          <div className="text-[14pt] font-black text-white mb-2">OPERAT</div>
          <div className="text-[8pt] text-[rgba(230,237,243,0.35)] uppercase tracking-widest">Initialising...</div>
        </div>
      </div>
    );
  }

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-[#0B0F1A] border border-[rgba(230,237,243,0.1)] p-3 rounded-xl shadow-2xl backdrop-blur-xl">
          <p className="text-[9pt] font-black text-white mb-1 uppercase tracking-widest">{label}</p>
          <p className="text-[11pt] font-bold text-cyan-400">{payload[0].value} <span className="text-[8pt] text-white/50 font-medium">Activities</span></p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="min-h-screen font-inter bg-[#0B0F1A] p-4 lg:p-8 flex justify-center w-full max-w-[100vw] overflow-hidden">
      <div className="w-full max-w-[1600px] flex flex-col lg:flex-row gap-8">
      {/* Main Content Area */}
      <div className="flex-1 min-w-0 w-full space-y-10">
        {/* Header Section */}
        <header className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <h1 className="text-[26pt] font-black text-white tracking-tight leading-none">
              Dashboard
            </h1>
            <p className="text-[10pt] text-white/30 font-medium mt-2 flex items-center gap-2">
              <Star className="w-3.5 h-3.5 text-yellow-500 fill-yellow-500" /> Executive Dashboard & Activity Command
            </p>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="relative group hidden sm:block">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/20" />
              <input 
                type="text" 
                placeholder="Search..." 
                className="bg-[rgba(17,24,39,0.5)] border border-white/5 rounded-xl py-2 px-10 text-[9pt] text-white outline-none focus:border-cyan-400/30 transition-all w-[200px]"
              />
            </div>
            <button className="w-10 h-10 rounded-xl bg-[rgba(17,24,39,0.5)] border border-white/5 flex items-center justify-center text-white/30 hover:text-white transition-all relative">
              <Bell className="w-5 h-5" />
              <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-rose-500 rounded-full border-2 border-[#0B0F1A]"></span>
            </button>
            <div className="w-10 h-10 rounded-xl overflow-hidden border border-cyan-400/20">
              <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Kazi" alt="Profile" className="w-full h-full object-cover" />
            </div>
          </div>
        </header>

        {/* Formula: Execution 25% | Growth 20% | Business 20% | Learning 15% | Consistency 20% */}
        {(() => {
          const exec = Math.round(data.metrics.executionScore || 0);
          const growth = Math.round(data.metrics.growthScore || 0);
          const business = Math.round(data.metrics.conversionRate || 12); // Mocked conversion for business score
          const learning = Math.round(data.metrics.skillGrowthIndex || 0);
          const consistency = (data.metrics.streak || 0) * 10; // Simple normalized mock (e.g. 10 day streak = 100%)
          
          const finalMasterScore = Math.round(
            (exec * 0.25) + 
            (growth * 0.20) + 
            (business * 0.20) + 
            (learning * 0.15) + 
            (Math.min(consistency, 100) * 0.20)
          );

          return (
            <div className="space-y-10">
              {/* Row 1: Master Control */}
              <MasterControlLayer 
                masterScore={finalMasterScore} 
                northStar={85} // Mocked revenue goal
                velocity={data.metrics.weeklyVelocity || 0} 
                streak={data.metrics.streak || 0} 
              />

              {/* Row 2: Execution Performance */}
              <ExecutionLayer 
                executionScore={exec} 
                deepWork={8} // Mocked
                efficiency={94} 
                planningAccuracy={85} 
              />

              {/* Row 3: Business */}
              <BusinessLayer 
                leads={data.metrics.leadsGenerated || 0} 
                revenue={data.metrics.revenue || 0} 
                pipeline={4500} 
                conversion={12} 
              />

              {/* Row 4: Growth & Skills */}
              <GrowthLayer 
                skillGrowth={learning} 
                learningDepth={78} 
                portfolioStrength={86} 
                featureVelocity={data.metrics.totalFeatures || 0} 
              />
            </div>
          );
        })()}

        {/* Active Workspace: Pillar Log & Focus */}
        <section className="space-y-6">
          <PillarNav activePillar={activePillar} onPillarChange={(id: string) => setActivePillar(id as Category)} />
          
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
            {/* Input Side */}
            <ActivityLog category={activePillar} onSuccess={() => { fetchDashboard(); fetchActivities(); }} />
            
            {/* Context Side: Pillar Stats */}
            <div className="bg-[rgba(17,24,39,0.7)] border border-white/5 rounded-3xl p-8 relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-20 transition-all duration-700">
                <BrainCircuit className="w-32 h-32 text-cyan-400" />
              </div>
              <h2 className="text-[12pt] font-black text-white mb-6">Current Focus Allocation</h2>
              <div className="space-y-6">
                {data.categoryBreakdown.map((item, i) => {
                  const percentage = Math.round((item.count / data.totalActivities) * 100) || 0;
                  const isCurrent = item.category === activePillar;
                  return (
                    <div key={i} className={`transition-all duration-500 ${isCurrent ? 'scale-[1.02]' : 'opacity-40 grayscale-[0.5]'}`}>
                      <div className="flex justify-between items-end mb-2">
                        <span className="text-[9pt] font-black text-white capitalize">{item.category}</span>
                        <span className="text-[9pt] font-black text-cyan-400">{percentage}%</span>
                      </div>
                      <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                        <div 
                           className="h-full transition-all duration-1000" 
                           style={{ width: `${percentage}%`, backgroundColor: item.color }} 
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* Strategic Insights: Charts */}
        <section className="space-y-6">
          <div className="flex items-center gap-3 px-1">
            <LayoutDashboard className="w-5 h-5 text-cyan-400" />
            <h2 className="text-[14pt] font-black text-white">Strategic Insights</h2>
          </div>

          <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
            {/* Output Chart */}
            <div className="xl:col-span-2 bg-[rgba(17,24,39,0.7)] border border-white/5 rounded-3xl p-6">
              <h3 className="text-[10pt] font-black text-white/50 uppercase tracking-widest mb-8">Weekly Output by Domain</h3>
              <div className="h-[240px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={data.categoryBreakdown}>
                    <XAxis 
                      dataKey="category" 
                      stroke="rgba(255,255,255,0.1)" 
                      fontSize={10} 
                      tickLine={false} 
                      axisLine={false}
                      tickFormatter={(v) => v.toUpperCase()}
                    />
                    <Tooltip content={<CustomTooltip />} />
                    <Bar dataKey="count" radius={[6, 6, 0, 0]}>
                      {data.categoryBreakdown.map((e, i) => <Cell key={i} fill={e.color} />)}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Distribution Chart */}
            <div className="bg-[rgba(17,24,39,0.7)] border border-white/5 rounded-3xl p-6">
              <h3 className="text-[10pt] font-black text-white/50 uppercase tracking-widest mb-8">Focus Distribution</h3>
              <div className="h-[200px] w-full relative">
                <ResponsiveContainer width="100%" height="100%">
                  <RePieChart>
                    <Pie data={data.categoryBreakdown} cx="50%" cy="50%" innerRadius={65} outerRadius={85} paddingAngle={5} dataKey="count">
                      {data.categoryBreakdown.map((e, i) => <Cell key={i} fill={e.color} />)}
                    </Pie>
                    <Tooltip />
                  </RePieChart>
                </ResponsiveContainer>
                <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                  <span className="text-[18pt] font-black text-white">{data.totalActivities}</span>
                  <span className="text-[6pt] text-white/20 font-bold uppercase tracking-widest">Total Ops</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Global Progress & Trends */}
        <section className="grid grid-cols-1 xl:grid-cols-2 gap-8">
          {/* Deep Work Trend */}
          <div className="bg-[rgba(17,24,39,0.7)] border border-white/5 rounded-3xl p-6">
            <h3 className="text-[10pt] font-black text-white/50 uppercase tracking-widest mb-8 flex items-center gap-2">
              <Clock className="w-4 h-4 text-blue-400" /> Deep Work Trend
            </h3>
            <div className="h-[200px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={data.weeklyBarData}>
                  <XAxis dataKey="day" stroke="rgba(255,255,255,0.1)" fontSize={10} tickLine={false} axisLine={false} />
                  <Tooltip content={<CustomTooltip />} />
                  <Bar dataKey="count" fill="rgba(96, 165, 250, 0.4)" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* 7-Day KPI Trend */}
          <div className="bg-[rgba(17,24,39,0.7)] border border-white/5 rounded-3xl p-6">
            <h3 className="text-[10pt] font-black text-white/50 uppercase tracking-widest mb-8 flex items-center gap-2">
              <ActivityIcon className="w-4 h-4 text-purple-400" /> KPI Trend (7 Days)
            </h3>
            <div className="h-[200px] w-full mt-2">
               {/* Simplified SVG sparkline trend as a stylized visual placeholder until real backend array data is mapped */}
               <svg width="100%" height="100%" viewBox="0 0 100 30" preserveAspectRatio="none">
                  <path d="M0,25 L15,10 L30,20 L45,5 L60,15 L75,0 L100,5" fill="none" stroke="rgba(168, 85, 247, 0.8)" strokeWidth="3" vectorEffect="non-scaling-stroke"/>
                  <path d="M0,25 L15,10 L30,20 L45,5 L60,15 L75,0 L100,5 L100,30 L0,30 Z" fill="rgba(168, 85, 247, 0.1)" stroke="none" />
               </svg>
            </div>
          </div>
        </section>

        {/* Global Progress: Heatmap & Targets */}
        <section className="grid grid-cols-1 xl:grid-cols-2 gap-8">
           <AnalyticsHeatmap data={data.heatmapData} />
           <ProgressTargets metrics={data.metrics} />
        </section>

        {/* Operational Flow: Daily & Recent */}
        <section className="grid grid-cols-1 xl:grid-cols-3 gap-8">
          <div className="xl:col-span-2 bg-[rgba(17,24,39,0.7)] border border-white/5 rounded-3xl p-6">
            <h3 className="text-[10pt] font-black text-white/50 uppercase tracking-widest mb-8">Output Velocity (Mon - Sun)</h3>
            <div className="h-[200px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={data.weeklyBarData}>
                  <XAxis dataKey="day" stroke="rgba(255,255,255,0.1)" fontSize={10} tickLine={false} axisLine={false} />
                  <Tooltip content={<CustomTooltip />} />
                  <Bar dataKey="count" fill="rgba(6, 182, 212, 0.4)" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="bg-[rgba(17,24,39,0.7)] border border-white/5 rounded-3xl p-6">
            <h3 className="text-[10pt] font-black text-[#E6EDF3] mb-6 flex items-center gap-3">
              <ActivityIcon className="w-4 h-4 text-rose-400" /> Recent Operations
            </h3>
            <div className="space-y-4 max-h-[300px] overflow-y-auto no-scrollbar pr-2">
              {activities.map((a, i) => (
                <div key={i} className="flex gap-4 group">
                  <div className="flex flex-col items-center">
                    <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center text-[12pt] border border-white/5 transition-all">
                      {CATEGORY_CONFIG[a.category]?.icon || '📝'}
                    </div>
                    {i < activities.length - 1 && <div className="w-0.5 flex-1 bg-white/5 my-1" />}
                  </div>
                  <div>
                    <div className="text-[9pt] font-bold text-white leading-none mb-1">{getTypeLabel(a.category, a.type)}: {a.value}</div>
                    <div className="text-[7.5pt] text-white/20 font-medium">{new Date(a.date).toLocaleDateString()}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Founder Health System */}
        <section className="pb-8">
          <FounderHealth sleepHours={6.5} energyLevel={78} burnoutRisk="LOW" />
        </section>
      </div>

      {/* Control Sidebar */}
      <aside className="w-full lg:w-[360px] space-y-8 shrink-0">
        <div className="sticky top-8 space-y-8">
          <TodayCommand />
          <AiInsights />
          <YouTubeIngest />
          
          <div className="bg-gradient-to-br from-[#10B981] to-[#0ea5e9] rounded-3xl p-6 shadow-2xl relative overflow-hidden group">
            <div className="absolute -right-4 -bottom-4 w-32 h-32 bg-white/10 rounded-full blur-3xl group-hover:scale-150 transition-all duration-1000" />
            <h3 className="text-[13pt] font-black text-white mb-2 relative z-10">Strategic Routine</h3>
            <p className="text-[8.5pt] text-white/70 mb-5 relative z-10">Your daily blueprint is synchronized with your execution metrics.</p>
            <button 
              onClick={() => router.push('/blueprint')}
              className="w-full py-3 bg-white text-[#0B0F1A] font-black text-[10pt] rounded-2xl relative z-10 hover:shadow-xl active:scale-95 transition-all"
            >
              Adjust Blueprint
            </button>
          </div>
        </div>
      </aside>
      </div>
    </div>
  );
}

