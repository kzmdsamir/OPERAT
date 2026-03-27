'use client';

import { useState, useEffect, useCallback } from 'react';
import { createClient } from '@/lib/supabase/client';
import { useRouter } from 'next/navigation';
import { Pencil, Check, X, Plus, Trash2 } from 'lucide-react';
import { toast } from 'sonner';
import { Header } from '@/components/Header';


interface ScheduleDay {
  id: string;
  day_of_week: number;
  day_name: string;
  focus_domain: string;
  intensity: number;
  intensity_label: string;
  deep_work_blocks: string;
  deliverable: string;
  output_metric: string;
  tools: string;
  tags: string[];
  objective: string;
  color: string;
}

interface DailyBlock {
  id: string;
  start_time: string;
  activity: string;
  intensity: string;
  width_pct: number;
  gradient: string;
  sort_order: number;
}

interface KpiTarget {
  id: string;
  domain: string;
  metric_name: string;
  weekly_target: string;
  ninety_day_goal: string;
  current_value: number;
  target_value: number;
  unit: string;
}

interface RoadmapPhase {
  id: string;
  phase_number: number;
  title: string;
  day_range: string;
  domain: string;
  milestones: string[];
  color: string;
}

interface ProductRule {
  id: string;
  rule_code: string;
  title: string;
  description: string;
  sort_order: number;
}

const INTENSITY_COLORS: Record<string, { bg: string; text: string; border: string }> = {
  'PEAK COGNITIVE': { bg: 'rgba(79,143,255,0.15)', text: '#4f8fff', border: 'rgba(79,143,255,0.4)' },
  'HIGH INTENSITY': { bg: 'rgba(79,143,255,0.1)', text: '#4f8fff', border: 'rgba(79,143,255,0.3)' },
  'HIGH':           { bg: 'rgba(34,211,160,0.1)', text: '#22d3a0', border: 'rgba(34,211,160,0.3)' },
  'FOCUS':          { bg: 'rgba(167,139,250,0.1)', text: '#a78bfa', border: 'rgba(167,139,250,0.3)' },
  'MEDIUM INTENSITY':{ bg: 'rgba(167,139,250,0.1)', text: '#a78bfa', border: 'rgba(167,139,250,0.3)' },
  'MEDIUM':         { bg: 'rgba(167,139,250,0.1)', text: '#a78bfa', border: 'rgba(167,139,250,0.3)' },
  'DEEP LEARNING':  { bg: 'rgba(34,211,160,0.1)', text: '#22d3a0', border: 'rgba(34,211,160,0.3)' },
  'STRATEGIC':      { bg: 'rgba(34,211,160,0.1)', text: '#22d3a0', border: 'rgba(34,211,160,0.3)' },
  'CREATIVE':       { bg: 'rgba(244,114,182,0.1)', text: '#f472b6', border: 'rgba(244,114,182,0.3)' },
  'LIGHT-MEDIUM':   { bg: 'rgba(251,191,36,0.1)', text: '#fbbf24', border: 'rgba(251,191,36,0.3)' },
  'LIGHT':          { bg: 'rgba(251,191,36,0.08)', text: '#fbbf24', border: 'rgba(251,191,36,0.2)' },
  'LOW INTENSITY':  { bg: 'rgba(139,163,200,0.1)', text: '#8fa3c8', border: 'rgba(139,163,200,0.3)' },
  'LOW':            { bg: 'rgba(139,163,200,0.1)', text: '#8fa3c8', border: 'rgba(139,163,200,0.3)' },
  'RECOVERY':       { bg: 'rgba(239,68,68,0.08)', text: '#f87171', border: 'rgba(239,68,68,0.2)' },
  'RESET':          { bg: 'rgba(107,114,128,0.1)', text: '#9ca3af', border: 'rgba(107,114,128,0.3)' },
  'RAMP UP':        { bg: 'rgba(6,182,212,0.1)', text: '#22d3ee', border: 'rgba(6,182,212,0.3)' },
  'REST':           { bg: 'rgba(75,85,99,0.1)', text: '#6b7280', border: 'rgba(75,85,99,0.3)' },
};

const DOMAIN_COLORS: Record<string, string> = {
  execution:    '#4f8fff',
  development:  '#00E5FF',
  ai_learning:  '#F59E0B',
  portfolio:    '#7C3AED',
  marketing:    '#10B981',
  outreach:     '#EC4899',
  productivity: '#6366F1',
  content:      '#F472B6',
  weekly:       '#2dd4bf',
  master:       '#fbbf24',
};

const DOMAIN_EMOJIS: Record<string, string> = {
  execution: '⚡',
  development: '💻',
  ai_learning: '🤖',
  portfolio: '🎬',
  marketing: '📣',
  outreach: '🚀',
  productivity: '🧩',
  content: '🎥',
  weekly: '📈',
  master: '🏆',
};

const DAY_COLORS: Record<number, { bg: string; border: string; text: string }> = {
  0: { bg: 'rgba(79,143,255,0.06)',   border: 'rgba(79,143,255,0.3)',   text: '#4f8fff' },
  1: { bg: 'rgba(167,139,250,0.06)',  border: 'rgba(167,139,250,0.3)',  text: '#a78bfa' },
  2: { bg: 'rgba(255,123,53,0.06)',   border: 'rgba(255,123,53,0.3)',   text: '#ff7b35' },
  3: { bg: 'rgba(34,211,160,0.06)',   border: 'rgba(34,211,160,0.3)',   text: '#22d3a0' },
  4: { bg: 'rgba(244,114,182,0.06)',  border: 'rgba(244,114,182,0.3)',  text: '#f472b6' },
  5: { bg: 'rgba(251,191,36,0.06)',   border: 'rgba(251,191,36,0.3)',   text: '#fbbf24' },
  6: { bg: 'rgba(79,143,255,0.04)',   border: 'rgba(230,237,243,0.1)',  text: '#8fa3c8' },
};

function SectionHeader({ num, title, sub }: { num: string; title: string; sub: string }) {
  return (
    <div className="mb-6">
      <div className="text-[10px] font-mono text-[#4f8fff] uppercase tracking-widest mb-1">{num}</div>
      <h2 className="text-[28px] font-black tracking-tight">{title}</h2>
      <p className="text-[13px] text-[rgba(230,237,243,0.5)]">{sub}</p>
    </div>
  );
}

function EmptyState({ msg }: { msg: string }) {
  return (
    <div className="text-center py-12 text-[rgba(230,237,243,0.3)] text-[13px] border border-dashed border-[rgba(230,237,243,0.1)] rounded-xl">
      {msg}
    </div>
  );
}

export default function PlannerPage() {
  const [schedule, setSchedule] = useState<ScheduleDay[]>([]);
  const [dailyBlocks, setDailyBlocks] = useState<DailyBlock[]>([]);
  const [kpiTargets, setKpiTargets] = useState<KpiTarget[]>([]);
  const [roadmapPhases, setRoadmapPhases] = useState<RoadmapPhase[]>([]);
  const [productRules, setProductRules] = useState<ProductRule[]>([]);
  const [loading, setLoading] = useState(true);
  
  // Editing individual items
  const [editingSchedId, setEditingSchedId] = useState<string | null>(null);
  const [editingBlockId, setEditingBlockId] = useState<string | null>(null);
  const [editingKpiId, setEditingKpiId] = useState<string | null>(null);
  const [editingRoadmapId, setEditingRoadmapId] = useState<string | null>(null);
  const [editingRuleId, setEditingRuleId] = useState<string | null>(null);

  // Form states for items being edited
  const [editData, setEditData] = useState<any>(null);

  const supabase = createClient();
  const router = useRouter();

  const fetchAll = useCallback(async () => {
    try {
      const [schedRes, blocksRes, kpiRes, roadmapRes, rulesRes] = await Promise.allSettled([
        fetch('/api/weekly-schedule').then(r => r.json()),
        fetch('/api/daily-blocks').then(r => r.json()),
        fetch('/api/kpi-targets').then(r => r.json()),
        fetch('/api/roadmap-phases').then(r => r.json()),
        fetch('/api/product-rules').then(r => r.json()),
      ]);

      if (schedRes.status === 'fulfilled' && schedRes.value.data)   setSchedule(schedRes.value.data);
      if (blocksRes.status === 'fulfilled' && blocksRes.value.data)  setDailyBlocks(blocksRes.value.data);
      if (kpiRes.status === 'fulfilled' && kpiRes.value.data)        setKpiTargets(kpiRes.value.data);
      if (roadmapRes.status === 'fulfilled' && roadmapRes.value.data) setRoadmapPhases(roadmapRes.value.data);
      if (rulesRes.status === 'fulfilled' && rulesRes.value.data)    setProductRules(rulesRes.value.data);
    } catch (err) {
      console.error('Error fetching data:', err);
    }
  }, []);

  const handleSave = async (api: string, data: any, refreshFunc: () => void, setEditId: (id: string | null) => void) => {
    try {
      const res = await fetch(api, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.error || 'Failed to save');
      }

      toast.success('Saved successfully');
      setEditId(null);
      await fetchAll();
    } catch (err: any) {
      toast.error(err.message);
    }
  };

  useEffect(() => {
    const init = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) {
        router.push('/login');
        return;
      }
      await fetchAll();
      setLoading(false);
    };
    init();
  }, [supabase, router, fetchAll]);

  const handleDelete = async (url: string, id: string, refreshAction: () => void) => {
    if (!confirm('Remove this target?')) return;
    try {
      const res = await fetch(`${url}?id=${id}`, { method: 'DELETE' });
      if (res.ok) refreshAction();
    } catch (err) {
      console.error(err);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center relative z-10">
        <div className="text-center">
          <div className="text-[14pt] font-black bg-gradient-to-r from-white to-cyan-400 bg-clip-text text-transparent mb-2">
            OPERAT
          </div>
          <div className="text-[8pt] text-[rgba(230,237,243,0.35)] tracking-widest uppercase">
            Loading planner...
          </div>
        </div>
      </div>
    );
  }

  // Group KPI targets by domain
  const kpiByDomain: Record<string, KpiTarget[]> = {};
  for (const kpi of kpiTargets) {
    if (!kpiByDomain[kpi.domain]) kpiByDomain[kpi.domain] = [];
    kpiByDomain[kpi.domain].push(kpi);
  }

  return (

    <div className="relative z-10 w-full pb-16">
      <Header 
        title="OPERAT" 
        subtitle="Founder Operating System — Blueprint" 
        showBack 
      />

      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">


      {/* Cover Section */}
      <div className="relative bg-[rgba(17,24,39,0.7)] border border-[rgba(230,237,243,0.07)] rounded-2xl p-12 mb-10 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[rgba(79,143,255,0.05)] to-transparent" />
        <div className="absolute top-0 right-0 w-[300px] h-[300px] bg-[rgba(79,143,255,0.08)] rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2" />
        <div className="relative">
          <div className="inline-flex items-center gap-2 bg-[rgba(79,143,255,0.1)] border border-[rgba(79,143,255,0.25)] rounded-full px-4 py-1.5 text-[11px] text-[#4f8fff] font-mono tracking-wider mb-6">
            <span className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse" />
            OPERAT v1.0 · Q2 2025
          </div>
          <h1 className="text-[32px] sm:text-[48px] font-black tracking-tighter leading-tight sm:leading-none mb-4">
            <span className="text-[#E6EDF3]">STRATEGIC</span>
            <br />
            <span className="bg-gradient-to-r from-[#4f8fff] to-[#7eb8ff] bg-clip-text text-transparent">EXECUTION</span>
            <br />
            <span className="text-transparent bg-clip-text" style={{ WebkitTextStroke: '1px rgba(79,143,255,0.3)' }}>
              REPORT
            </span>
          </h1>

          <p className="text-[15px] text-[rgba(230,237,243,0.6)] max-w-[500px] mb-8 leading-relaxed">
            An investor-grade, founder-level execution system for building OPERAT SaaS, growing Creator AI Lab, and shipping at full velocity — alone.
          </p>
          <div className="flex gap-3 flex-wrap">
            <span className="px-3 py-1 text-[10px] font-mono rounded-full bg-[rgba(79,143,255,0.1)] border border-[rgba(79,143,255,0.25)] text-[#4f8fff]">🔨 Build</span>
            <span className="px-3 py-1 text-[10px] font-mono rounded-full bg-[rgba(255,123,53,0.1)] border border-[rgba(255,123,53,0.25)] text-[#ff7b35]">📣 Market</span>
            <span className="px-3 py-1 text-[10px] font-mono rounded-full bg-[rgba(34,211,160,0.1)] border border-[rgba(34,211,160,0.25)] text-[#22d3a0]">🤖 AI/RAG</span>
            <span className="px-3 py-1 text-[10px] font-mono rounded-full bg-[rgba(167,139,250,0.1)] border border-[rgba(167,139,250,0.25)] text-[#a78bfa]">🎬 Portfolio</span>
            <span className="px-3 py-1 text-[10px] font-mono rounded-full bg-[rgba(251,191,36,0.1)] border border-[rgba(251,191,36,0.25)] text-[#fbbf24]">📈 Grow</span>
          </div>
        </div>
      </div>

      {/* ── SECTION 1: Weekly Rotation ── */}
      <section className="mb-12">
        <SectionHeader num="Section 03" title="Weekly Rotation System" sub="7 days, 7 distinct domains. Structured variety prevents burnout and ensures compound progress." />

        {schedule.length === 0 ? (
          <EmptyState msg="No weekly schedule loaded. Please sign in to seed your data." />
        ) : (
          <div className="space-y-4">
            {schedule.map((day) => {
              const isEditing = editingSchedId === day.id;
              const colors = DAY_COLORS[day.day_of_week] || DAY_COLORS[0];
              const intensityC = INTENSITY_COLORS[day.intensity_label] || INTENSITY_COLORS['LOW INTENSITY'];
              
              return (
                <div key={day.id} className="bg-[rgba(17,24,39,0.7)] border border-[rgba(230,237,243,0.07)] rounded-xl overflow-hidden" style={{ borderTop: `2px solid ${colors.text}` }}>
                  <div className="px-6 py-4 flex justify-between items-center" style={{ background: colors.bg, borderBottom: `1px solid ${colors.border}` }}>
                    <div>
                      <div className="text-[16px] font-black tracking-tight" style={{ color: colors.text }}>{day.day_name}</div>
                      <div className="text-[10px] font-mono text-[rgba(230,237,243,0.4)] uppercase tracking-widest">{day.focus_domain}</div>
                    </div>
                    <div className="flex gap-4 items-center">
                      <div className="flex flex-col items-end gap-2">
                        <div className="flex gap-1">
                          {[1, 2, 3, 4, 5].map((i) => (
                            <div key={i} className="w-1.5 h-1.5 rounded-full" style={{ background: i <= day.intensity ? colors.text : 'rgba(230,237,243,0.15)' }} />
                          ))}
                        </div>
                        <span className="text-[9px] font-semibold px-2 py-0.5 rounded-full" style={{ background: intensityC.bg, color: intensityC.text, border: `1px solid ${intensityC.border}` }}>
                          {day.intensity_label}
                        </span>
                      </div>
                      <button 
                        onClick={() => {
                          if (isEditing) {
                            handleSave('/api/weekly-schedule', editData, fetchAll, setEditingSchedId);
                          } else {
                            setEditingSchedId(day.id);
                            setEditData({ ...day });
                          }
                        }}
                        className="p-2 rounded-lg bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.1)] hover:bg-[rgba(255,255,255,0.1)] transition-colors"
                      >
                        {isEditing ? <Check className="w-4 h-4 text-emerald-400" /> : <Pencil className="w-4 h-4 text-[rgba(230,237,243,0.4)]" />}
                      </button>
                    </div>
                  </div>
                  <div className="p-6">
                    <div className="mb-4">
                      <label className="text-[10px] font-mono text-[rgba(230,237,243,0.3)] uppercase tracking-widest mb-1 block">Objective</label>
                      {isEditing ? (
                        <textarea 
                          className="w-full bg-[rgba(11,15,26,0.6)] border border-[rgba(230,237,243,0.2)] rounded-lg p-3 text-[13px] text-[#E6EDF3] focus:border-[#4f8fff] outline-none"
                          value={editData.objective}
                          onChange={(e) => setEditData({ ...editData, objective: e.target.value })}
                        />
                      ) : (
                        <p className="text-[13px] text-[rgba(230,237,243,0.6)] leading-relaxed">{day.objective}</p>
                      )}
                    </div>
                    <div className="grid grid-cols-1 xs:grid-cols-2 md:grid-cols-4 gap-3 mb-4">

                      {[
                        { label: 'Deep Work', key: 'deep_work_blocks' },
                        { label: 'Deliverable', key: 'deliverable' },
                        { label: 'Output Metric', key: 'output_metric' },
                        { label: 'Tools', key: 'tools' },
                      ].map(({ label, key }) => (
                        <div key={label} className="bg-[rgba(11,15,26,0.6)] border border-[rgba(230,237,243,0.08)] rounded-lg p-3">
                          <div className="text-[9px] font-mono text-[rgba(230,237,243,0.35)] uppercase tracking-widest mb-1">{label}</div>
                          {isEditing ? (
                            <input 
                              className="w-full bg-transparent border-b border-[rgba(230,237,243,0.1)] text-[11px] text-[#E6EDF3] focus:border-[#4f8fff] outline-none py-1"
                              value={editData[key]}
                              onChange={(e) => setEditData({ ...editData, [key]: e.target.value })}
                            />
                          ) : (
                            <div className="text-[11px] text-[#E6EDF3] font-medium">{(day as any)[key]}</div>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* ── SECTION 2: Daily Time Blocks ── */}
      <section className="mb-12">
        <SectionHeader num="Section 04" title="Daily Time Block Schedule" sub="A structured day architecture. Same every day, different domain. Consistency compounds." />

        {dailyBlocks.length === 0 ? (
          <EmptyState msg="No daily blocks found." />
        ) : (
          <div className="bg-[rgba(17,24,39,0.7)] border border-[rgba(230,237,243,0.07)] rounded-xl overflow-hidden">
            {dailyBlocks.map((block, idx) => {
              const isEditing = editingBlockId === block.id;
              const iC = INTENSITY_COLORS[block.intensity] || INTENSITY_COLORS['MEDIUM'];
              return (
                <div key={block.id} className={`flex items-center gap-4 px-5 py-3.5 ${idx < dailyBlocks.length - 1 ? 'border-b border-[rgba(230,237,243,0.05)]' : ''} hover:bg-[rgba(255,255,255,0.02)] transition-colors`}>
                  {/* Time */}
                  <div className="w-14 shrink-0 text-[11px] font-mono text-[rgba(230,237,243,0.45)] text-right">{block.start_time}</div>
                  
                  {isEditing ? (
                    <div className="flex-1 flex gap-4 items-center">
                      <input 
                        className="flex-1 bg-[rgba(11,15,26,0.6)] border border-[rgba(230,237,243,0.2)] rounded px-3 py-1 text-[12px] text-[#E6EDF3] focus:border-[#4f8fff] outline-none"
                        value={editData.activity}
                        onChange={(e) => setEditData({ ...editData, activity: e.target.value })}
                      />
                      <select 
                        className="bg-[rgba(11,15,26,0.6)] border border-[rgba(230,237,243,0.2)] rounded px-2 py-1 text-[10px] text-[#E6EDF3] focus:border-[#4f8fff] outline-none"
                        value={editData.intensity}
                        onChange={(e) => setEditData({ ...editData, intensity: e.target.value })}
                      >
                        {Object.keys(INTENSITY_COLORS).map(k => <option key={k} value={k}>{k}</option>)}
                      </select>
                      <button onClick={() => handleSave('/api/daily-blocks', editData, fetchAll, setEditingBlockId)}><Check className="w-4 h-4 text-emerald-400" /></button>
                      <button onClick={() => setEditingBlockId(null)}><X className="w-4 h-4 text-rose-400" /></button>
                    </div>
                  ) : (
                    <>
                      <div className="w-40 shrink-0 h-1.5 bg-[rgba(230,237,243,0.06)] rounded-full overflow-hidden">
                        <div
                          className="h-full rounded-full"
                          style={{
                            width: `${block.width_pct}%`,
                            background: block.gradient || iC.bg,
                          }}
                        />
                      </div>
                    <div className="flex-1 text-[12px] text-[rgba(230,237,243,0.75)] line-clamp-1">{block.activity}</div>

                      <span className="text-[9px] font-semibold px-2 py-0.5 rounded-full shrink-0" style={{ background: iC.bg, color: iC.text, border: `1px solid ${iC.border}` }}>
                        {block.intensity}
                      </span>
                      <button 
                        onClick={() => {
                          setEditingBlockId(block.id);
                          setEditData({ ...block });
                        }}
                        className="p-1 hover:bg-[rgba(255,255,255,0.05)] rounded"
                      >
                        <Pencil className="w-3 h-3 text-[rgba(230,237,243,0.2)]" />
                      </button>
                    </>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* ── SECTION 3: KPI Target Matrix ── */}
      <section className="mb-12">
        <SectionHeader num="Section 06" title="KPI Target Matrix" sub="Every domain has measurable weekly output targets and 90-day goals. This is your operational baseline." />

        <div className="flex justify-end mb-4">
           <button 
             onClick={async () => {
               try {
                 const res = await fetch('/api/seed-kpis', { method: 'POST' });
                 if (res.ok) fetchAll();
               } catch (e) {
                 console.error(e);
               }
             }}
             className="px-4 py-2 flex items-center gap-2 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-[10px] font-black uppercase tracking-widest rounded-lg hover:bg-emerald-500/20 active:scale-95 transition-all"
           >
             ⚡ Generate Default Planner KPIs
           </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {Object.keys(DOMAIN_COLORS).map((domain) => {
            const metrics = kpiByDomain[domain] || [];
            const domainColor = DOMAIN_COLORS[domain];
            const emoji = DOMAIN_EMOJIS[domain];
            
            return (
              <div key={domain} className="bg-[rgba(17,24,39,0.7)] border border-[rgba(230,237,243,0.07)] rounded-xl overflow-hidden shadow-2xl">
                <div className="px-5 py-3.5 border-b border-[rgba(230,237,243,0.07)] flex justify-between items-center" style={{ borderTop: `2px solid ${domainColor}` }}>
                  <div className="text-[13px] font-black uppercase tracking-wider" style={{ color: domainColor }}>
                    {emoji} {domain.replace('_', ' ')}
                  </div>
                  <button 
                    onClick={() => {
                      const newKpi = {
                        domain,
                        metric_name: 'New Metric',
                        weekly_target: '0',
                        ninety_day_goal: '0',
                        current_value: 0,
                        target_value: 0,
                        unit: ''
                      };
                      handleSave('/api/kpi-targets', newKpi, fetchAll, setEditingKpiId);
                    }}
                    className="p-1 hover:bg-[rgba(255,255,255,0.05)] rounded group"
                  >
                    <Plus className="w-3.5 h-3.5 text-[rgba(230,237,243,0.2)] group-hover:text-white" />
                  </button>
                </div>
                {metrics.length === 0 ? (
                  <div className="p-8 text-center text-[10px] text-[rgba(230,237,243,0.2)] font-mono uppercase tracking-[0.2em]">
                    No targets defined
                  </div>
                ) : (
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-[rgba(230,237,243,0.05)] bg-white/5">
                        <th className="text-left px-5 py-2 text-[9px] font-mono text-[rgba(230,237,243,0.3)] uppercase tracking-widest">Metric</th>
                        <th className="text-center px-3 py-2 text-[9px] font-mono text-[rgba(230,237,243,0.3)] uppercase tracking-widest">Target</th>
                        <th className="text-center px-3 py-2 text-[9px] font-mono text-[rgba(230,237,243,0.3)] uppercase tracking-widest">Numerical</th>
                        <th className="w-10"></th>
                      </tr>
                    </thead>
                    <tbody>
                      {metrics.map((kpi) => {
                        const isEditing = editingKpiId === kpi.id;
                        return (
                          <tr key={kpi.id} className="border-b border-[rgba(230,237,243,0.04)] hover:bg-[rgba(255,255,255,0.02)] transition-colors">
                            <td className="px-5 py-2.5">
                              {isEditing ? (
                                <input 
                                  className="w-full bg-transparent border-b border-[rgba(230,237,243,0.2)] text-[12px] text-white focus:outline-none"
                                  value={editData.metric_name}
                                  onChange={(e) => setEditData({ ...editData, metric_name: e.target.value })}
                                />
                              ) : (
                                <div className="text-[12px] text-[rgba(230,237,243,0.7)]">{kpi.metric_name}</div>
                              )}
                            </td>
                            <td className="px-3 py-2.5 text-center">
                              {isEditing ? (
                                <input 
                                  className="w-full bg-transparent border-b border-[rgba(230,237,243,0.2)] text-center text-[12px] font-mono text-white focus:outline-none"
                                  value={editData.weekly_target}
                                  onChange={(e) => setEditData({ ...editData, weekly_target: e.target.value })}
                                />
                              ) : (
                                <div className="text-[12px] font-mono font-bold" style={{ color: domainColor }}>
                                  {kpi.weekly_target || '—'}
                                </div>
                              )}
                            </td>
                            <td className="px-3 py-2.5 text-center">
                              {isEditing ? (
                                <input 
                                  type="number"
                                  className="w-full bg-transparent border-b border-[rgba(230,237,243,0.2)] text-center text-[12px] font-mono text-white focus:outline-none"
                                  value={editData.target_value}
                                  onChange={(e) => setEditData({ ...editData, target_value: parseFloat(e.target.value) })}
                                />
                              ) : (
                                <div className="text-[12px] text-[rgba(230,237,243,0.5)] font-mono">
                                  {kpi.target_value}
                                </div>
                              )}
                            </td>
                            <td className="px-2">
                              <div className="flex gap-2">
                                {isEditing ? (
                                  <button onClick={() => handleSave('/api/kpi-targets', editData, fetchAll, setEditingKpiId)}><Check className="w-3.5 h-3.5 text-emerald-400" /></button>
                                ) : (
                                  <>
                                    <button onClick={() => { setEditingKpiId(kpi.id); setEditData({ ...kpi }); }}><Pencil className="w-3 h-3 text-[rgba(230,237,243,0.2)] hover:text-white" /></button>
                                    <button onClick={() => handleDelete('/api/kpi-targets', kpi.id, fetchAll)}><Trash2 className="w-3 h-3 text-[rgba(230,237,243,0.15)] hover:text-rose-400" /></button>
                                  </>
                                )}
                              </div>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* ── SECTION 4: 90-Day Roadmap ── */}
      <section className="mb-12">
        <SectionHeader num="Section 08" title="90-Day Roadmap" sub="The product is built in 5 phases. Each phase is 18 days of focused, compounding output." />

        {roadmapPhases.length === 0 ? (
          <EmptyState msg="No roadmap phases found." />
        ) : (
          <div className="space-y-4">
            {roadmapPhases.map((phase) => {
              const isEditing = editingRoadmapId === phase.id;
              return (
                <div key={phase.id} className="bg-[rgba(17,24,39,0.7)] border border-[rgba(230,237,243,0.07)] rounded-xl p-5 flex gap-5 relative group" style={{ borderLeft: `3px solid ${phase.color}` }}>
                  <div className="shrink-0">
                    <div
                      className="w-10 h-10 rounded-lg flex items-center justify-center text-[12px] font-black"
                      style={{ background: `${phase.color}18`, color: phase.color, border: `1px solid ${phase.color}40` }}
                    >
                      P{phase.phase_number}
                    </div>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-3 mb-1 flex-wrap">
                      {isEditing ? (
                        <input 
                          className="bg-[rgba(11,15,26,0.6)] border border-[rgba(230,237,243,0.2)] rounded px-2 py-1 text-[15px] font-black text-[#E6EDF3] outline-none"
                          value={editData.title}
                          onChange={(e) => setEditData({ ...editData, title: e.target.value })}
                        />
                      ) : (
                        <div className="text-[15px] font-black text-[#E6EDF3]">{phase.title}</div>
                      )}
                      
                      {isEditing ? (
                        <input 
                          className="bg-[rgba(11,15,26,0.6)] border border-[rgba(230,237,243,0.2)] rounded px-2 py-0.5 text-[9px] text-[#E6EDF3] outline-none"
                          value={editData.day_range}
                          onChange={(e) => setEditData({ ...editData, day_range: e.target.value })}
                        />
                      ) : (
                        <span className="text-[9px] font-mono px-2 py-0.5 rounded-full" style={{ color: phase.color, background: `${phase.color}18`, border: `1px solid ${phase.color}40` }}>
                          {phase.day_range}
                        </span>
                      )}
                    </div>
                    <div className="text-[10px] font-mono text-[rgba(230,237,243,0.35)] uppercase tracking-widest mb-3">{phase.domain}</div>
                    
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                      {isEditing ? (
                        <textarea 
                          className="col-span-2 bg-[rgba(11,15,26,0.6)] border border-[rgba(230,237,243,0.2)] rounded p-2 text-[12px] text-[#E6EDF3] h-20 outline-none"
                          value={editData.milestones.join('\n')}
                          onChange={(e) => setEditData({ ...editData, milestones: e.target.value.split('\n') })}
                          placeholder="One milestone per line"
                        />
                      ) : (
                        phase.milestones.map((m, i) => (
                          <div key={i} className="flex items-center gap-2 text-[12px] text-[rgba(230,237,243,0.6)]">
                            <div className="w-1 h-1 rounded-full shrink-0" style={{ background: phase.color }} />
                            {m}
                          </div>
                        ))
                      )}
                    </div>
                  </div>
                  
                  <div className="absolute top-4 right-4">
                    {isEditing ? (
                      <button onClick={() => handleSave('/api/roadmap-phases', editData, fetchAll, setEditingRoadmapId)} className="p-2 hover:bg-[rgba(255,255,255,0.05)] rounded"><Check className="w-4 h-4 text-emerald-400" /></button>
                    ) : (
                      <button onClick={() => { setEditingRoadmapId(phase.id); setEditData({ ...phase }); }} className="p-2 opacity-0 group-hover:opacity-100 transition-opacity hover:bg-[rgba(255,255,255,0.05)] rounded"><Pencil className="w-4 h-4 text-[rgba(230,237,243,0.3)]" /></button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* ── SECTION 5: Daily Execution Blueprint ── */}
      <section className="mb-12">
        <SectionHeader num="Section 09" title="Daily Execution Blueprint" sub="My non-negotiable daily structure for peak cognitive output and rapid shipping." />
        
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
          {[
            { time: '05:00 - 08:00', label: 'PRE-GAME', activity: 'Morning Ritual + Deep Learning', color: '#fbbf24', icon: '☀️' },
            { time: '08:00 - 12:00', label: 'DEEP WORK', activity: 'Core Product Engineering', color: '#00E5FF', icon: '🧠' },
            { time: '13:00 - 16:00', label: 'SHALLOW WORK', activity: 'Marketing + Content + Comms', color: '#10B981', icon: '📱' },
            { time: '17:00 - 21:00', label: 'EVENING OPS', activity: 'AI Experiments + Reflection', color: '#7C3AED', icon: '🌙' },
          ].map((block, i) => (
            <div key={i} className="bg-[rgba(17,24,39,0.7)] border border-[rgba(230,237,243,0.07)] rounded-2xl p-6 hover:border-[rgba(230,237,243,0.15)] transition-all group">
              <div className="flex items-center justify-between mb-4">
                <span className="text-[20pt]">{block.icon}</span>
                <span className="text-[8pt] font-mono font-bold text-[rgba(230,237,243,0.3)] group-hover:text-white transition-colors uppercase tracking-widest">{block.time}</span>
              </div>
              <h3 className="text-[11pt] font-black mb-1" style={{ color: block.color }}>{block.label}</h3>
              <p className="text-[12px] text-[rgba(230,237,243,0.5)] font-medium leading-relaxed">{block.activity}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── SECTION 6: Product & AI Learning Roadmap ── */}
      <section className="mb-12">
        <SectionHeader num="Section 10" title="Product & AI Learning Roadmap" sub="Merging technical engineering with advanced AI research. The curriculum for the next 90 days." />
        
        <div className="space-y-6">
          {[
            { phase: 'Month 1', title: 'RAG Architecture & Core Engine', items: ['LlamaIndex Integration', 'Vector Database Optimization', 'Multi-tenant Data Privacy'], color: '#00E5FF' },
            { phase: 'Month 2', title: 'Agentic Workflows & Persistence', items: ['Autonomous Rewrite Agents', 'Long-term Memory Systems', 'Tool-use Fine-tuning'], color: '#7C3AED' },
            { phase: 'Month 3', title: 'Multimodal & Production Scaling', items: ['Vision-to-Script Pipelines', 'Latency Optimization (vLLM)', 'Distributed Agent Mesh'], color: '#10B981' },
          ].map((roadmap, i) => (
            <div key={i} className="flex gap-6 relative">
              {/* Connector line */}
              {i < 2 && <div className="absolute left-[20px] top-10 bottom-0 w-0.5 bg-gradient-to-b from-cyan-400/20 to-transparent" />}
              
              <div className="w-10 h-10 rounded-full bg-[rgba(17,24,39,0.8)] border-2 border-[rgba(230,237,243,0.1)] flex items-center justify-center text-[9pt] font-black z-10 shrink-0" style={{ borderColor: roadmap.color }}>
                {i + 1}
              </div>
              
              <div className="flex-1 bg-[rgba(17,24,39,0.6)] border border-[rgba(230,237,243,0.05)] rounded-2xl p-6 hover:bg-[rgba(17,24,39,0.8)] transition-all">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-[14pt] font-black text-white">{roadmap.title}</h3>
                  <span className="text-[9pt] font-mono font-bold uppercase tracking-widest" style={{ color: roadmap.color }}>{roadmap.phase}</span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {roadmap.items.map((item, idx) => (
                    <div key={idx} className="flex items-center gap-3 bg-[rgba(11,15,26,0.4)] px-4 py-3 rounded-xl border border-[rgba(230,237,243,0.05)]">
                      <div className="w-1.5 h-1.5 rounded-full shrink-0" style={{ background: roadmap.color }} />
                      <span className="text-[11px] font-bold text-[rgba(230,237,243,0.7)]">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── SECTION 7: Productivity Rules ── */}
      <section className="mb-12">
        <SectionHeader num="Section 11" title="Productivity System" sub="The 8 execution rules that separate shipping founders from planning founders." />

        {productRules.length === 0 ? (
          <EmptyState msg="No productivity rules found." />
        ) : (
          <div className="space-y-3">
            {productRules.map((rule) => {
              const isEditing = editingRuleId === rule.id;
              return (
                <div key={rule.id} className="bg-[rgba(17,24,39,0.7)] border border-[rgba(230,237,243,0.07)] rounded-lg p-4 flex gap-4 hover:border-[rgba(79,143,255,0.2)] transition-colors relative group">
                  <div className="text-[11px] font-mono text-[rgba(230,237,243,0.3)] bg-[rgba(11,15,26,0.8)] border border-[rgba(230,237,243,0.1)] rounded px-2 py-1 shrink-0 h-fit">
                    {rule.rule_code}
                  </div>
                  <div className="flex-1">
                    {isEditing ? (
                      <div className="space-y-2">
                        <input 
                          className="w-full bg-[rgba(11,15,26,0.6)] border border-[rgba(230,237,243,0.2)] rounded px-3 py-1 text-[13px] font-bold text-[#E6EDF3] outline-none"
                          value={editData.title}
                          onChange={(e) => setEditData({ ...editData, title: e.target.value })}
                        />
                        <textarea 
                          className="w-full bg-[rgba(11,15,26,0.6)] border border-[rgba(230,237,243,0.2)] rounded px-3 py-1 text-[12px] text-[rgba(230,237,243,0.5)] h-16 outline-none"
                          value={editData.description}
                          onChange={(e) => setEditData({ ...editData, description: e.target.value })}
                        />
                      </div>
                    ) : (
                      <>
                        <div className="text-[13px] font-bold text-[#E6EDF3] mb-1">{rule.title}</div>
                        <div className="text-[12px] text-[rgba(230,237,243,0.5)]">{rule.description}</div>
                      </>
                    )}
                  </div>
                  <div className="shrink-0 flex items-start">
                    {isEditing ? (
                      <div className="flex flex-col gap-2">
                        <button onClick={() => handleSave('/api/product-rules', editData, fetchAll, setEditingRuleId)} className="p-1 hover:bg-[rgba(255,255,255,0.05)] rounded"><Check className="w-4 h-4 text-emerald-400" /></button>
                        <button onClick={() => setEditingRuleId(null)} className="p-1 hover:bg-[rgba(255,255,255,0.05)] rounded"><X className="w-4 h-4 text-rose-400" /></button>
                      </div>
                    ) : (
                      <button onClick={() => { setEditingRuleId(rule.id); setEditData({ ...rule }); }} className="p-1 opacity-0 group-hover:opacity-100 transition-opacity hover:bg-[rgba(255,255,255,0.05)] rounded"><Pencil className="w-4 h-4 text-[rgba(230,237,243,0.2)]" /></button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* Footer */}
      <footer className="text-center py-8 border-t border-[rgba(230,237,243,0.07)]">
        <p className="text-[10px] font-mono text-[rgba(230,237,243,0.25)]">
          OPERAT · Strategic Execution System · Kazi Samir
        </p>
      </footer>
      </div>
    </div>
  );
}

