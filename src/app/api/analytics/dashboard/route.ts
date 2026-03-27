import { NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';

export async function GET(_request: Request) {
  try {
    const supabase = await createClient();
    const { data: { user }, error: authError } = await supabase.auth.getUser();

    if (authError || !user) {
      return NextResponse.json({ data: null, error: 'Unauthorized' }, { status: 401 });
    }

    const today = new Date().toISOString().split('T')[0];
    const weekStart = getWeekStart();
    const lastWeekStart = getLastWeekStart(weekStart);

    // Get all activities and targets
    const [{ data: allActivities }, { data: allTargets }] = await Promise.all([
      supabase.from('activities').select('*').eq('user_id', user.id),
      supabase.from('kpi_targets').select('*').eq('user_id', user.id)
    ]);

    // DB Constraint Bypass Read Hydration
    const { TYPE_LABELS } = await import('@/types');
    const activities = (allActivities || []).map((a: any) => {
       let hydratedCategory = a.category;
       for (const [domain, typesObj] of Object.entries(TYPE_LABELS)) {
         if (Object.values(typesObj).includes(a.type)) hydratedCategory = domain;
       }
       return { ...a, category: hydratedCategory };
    });
    const targets = allTargets || [];

    // Helper to get target value for a metric
    const getTarget = (domain: string, metric: string, fallback: number = 1): number => {
      const t = targets.find(t => t.domain === domain && t.metric_name.toLowerCase().includes(metric.toLowerCase()));
      return t ? (parseFloat(String(t.target_value)) || fallback) : fallback;
    };

    // ─── DYNAMIC MATHEMATICAL ENGINE ───
    const calculateDynamicScore = (domain: string) => {
       const domainTargets = targets.filter(t => t.domain === domain);
       if (domainTargets.length === 0) return 0;
       
       let totalProgress = 0;
       for (const t of domainTargets) {
          const targetStr = String(t.weekly_target || '').toLowerCase();
          const isDaily = targetStr.includes('day') || targetStr.includes('daily');
          const timeframeActivities = isDaily ? todayActivities : thisWeekActivities;
          
          const done = timeframeActivities
             .filter(a => a.category === domain && a.type === t.metric_name)
             .reduce((sum, a) => sum + (parseFloat(a.value) || 1), 0);
             
          const targetVal = parseFloat(String(t.target_value)) || 1;
          const progressPct = Math.min(100, (done / targetVal) * 100);
          totalProgress += progressPct;
       }
       return totalProgress / domainTargets.length;
    };

    const todayActivities = activities.filter(a => a.date === today);
    const thisWeekActivities = activities.filter(a => a.date >= weekStart);

    const executionScore = calculateDynamicScore('execution');
    const developmentScore = calculateDynamicScore('development');
    const marketingScore = calculateDynamicScore('marketing');
    const learningScore = calculateDynamicScore('ai_learning');
    
    const growthScore = (developmentScore * 0.4) + (marketingScore * 0.2) + (learningScore * 0.4);
    const skillGrowthIndex = learningScore;
    const masterScore = (executionScore * 0.25) + (growthScore * 0.35) + (learningScore * 0.40);

    // Weekly Velocity (Total quantifiable output items)
    const weeklyVelocity = thisWeekActivities.reduce((sum, a) => sum + (parseFloat(a.value) || 1), 0);

    // ─── 6. STREAK ───
    const uniqueDates = Array.from(new Set(activities.map(a => a.date))).sort();
    let streak = 0;
    const todayDate = new Date();
    for (let i = 0; i < 365; i++) {
      const check = new Date(todayDate);
      check.setDate(todayDate.getDate() - i);
      const checkStr = check.toISOString().split('T')[0];
      if (uniqueDates.includes(checkStr)) streak++;
      else if (i > 0) break;
    }

    // Category breakdown
    const categoryBreakdown = [
      { category: 'execution', count: thisWeekActivities.filter(a => a.category === 'execution').length, color: '#4F8FFF' },
      { category: 'development', count: thisWeekActivities.filter(a => a.category === 'development').length, color: '#00E5FF' },
      { category: 'ai_learning', count: thisWeekActivities.filter(a => a.category === 'ai_learning').length, color: '#F59E0B' },
      { category: 'marketing', count: thisWeekActivities.filter(a => a.category === 'marketing').length, color: '#10B981' },
      { category: 'portfolio', count: thisWeekActivities.filter(a => a.category === 'portfolio').length, color: '#7C3AED' },
    ];

    const metrics = {
      totalFeatures: activities.filter(a => String(a.type).toLowerCase().includes('feature')).length,
      totalVideos: activities.filter(a => String(a.type).toLowerCase().includes('video')).length,
      totalPosts: activities.filter(a => String(a.type).toLowerCase().includes('post')).length,
      totalAiTopics: activities.filter(a => String(a.type).toLowerCase().includes('topic')).length,
      deepWorkHours: activities.filter(a => String(a.type).toLowerCase().includes('deep work')).reduce((s, a) => s + (parseFloat(a.value) || 0), 0),
      bugsFixed: activities.filter(a => String(a.type).toLowerCase().includes('bug')).length,
      leadsGenerated: activities.filter(a => String(a.type).toLowerCase().includes('lead')).length,
      aiExperiments: activities.filter(a => String(a.type).toLowerCase().includes('experiment')).length,
      revenue: activities.filter(a => String(a.type).toLowerCase().includes('mrr') || String(a.type).toLowerCase().includes('revenue')).reduce((s, a) => s + (parseFloat(a.value) || 0), 0),
      betaUsers: activities.filter(a => String(a.type).toLowerCase().includes('beta') || String(a.type).toLowerCase().includes('user')).length,
      commits: activities.filter(a => String(a.type).toLowerCase().includes('commit')).length,
      learningMins: activities.filter(a => String(a.type).toLowerCase().includes('learning hrs')).reduce((s, a) => s + ((parseFloat(a.value) || 0) * 60), 0),
      streak,
      // Founder OS Scores
      executionScore,
      growthScore,
      masterScore,
      weeklyVelocity,
      skillGrowthIndex,
      // Trends (simplified)
      weeklyTrends: {
        features: 0,
        videos: 0,
        posts: 0,
        aiTopics: 0,
      },
    };

    return NextResponse.json({
      data: {
        metrics,
        categoryBreakdown,
        weeklyBarData: getWeeklyBarData(activities, weekStart),
        heatmapData: getHeatmapData(activities, today),
        totalActivities: activities.length,
      },
      error: null,
    });
  } catch (_e) {
    return NextResponse.json({ data: null, error: 'Internal server error' }, { status: 500 });
  }
}

function getWeeklyBarData(activities: any[], weekStart: string) {
  const data = [];
  const dayNames = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  for (let i = 0; i < 7; i++) {
    const d = new Date(weekStart + 'T00:00:00');
    d.setDate(d.getDate() + i);
    const dateStr = d.toISOString().split('T')[0];
    data.push({
      day: dayNames[i],
      dayName: dayNames[i],
      count: activities.filter(a => a.date === dateStr).length,
      date: dateStr,
    });
  }
  return data;
}

function getHeatmapData(activities: any[], today: string) {
  const data = [];
  const currentMonday = new Date(today + 'T00:00:00');
  currentMonday.setDate(currentMonday.getDate() - ((currentMonday.getDay() + 6) % 7));
  for (let w = 3; w >= 0; w--) {
    const ws = new Date(currentMonday);
    ws.setDate(currentMonday.getDate() - w * 7);
    const week = [];
    for (let d = 0; d < 7; d++) {
      const day = new Date(ws);
      day.setDate(ws.getDate() + d);
      const ds = day.toISOString().split('T')[0];
      week.push({ date: ds, count: activities.filter(a => a.date === ds).length });
    }
    data.push(week);
  }
  return data;
}

function getWeekStart(): string {
  const now = new Date();
  const monday = new Date(now);
  monday.setDate(now.getDate() - ((now.getDay() + 6) % 7));
  return monday.toISOString().split('T')[0];
}

function getLastWeekStart(weekStart: string): string {
  const d = new Date(weekStart + 'T00:00:00');
  d.setDate(d.getDate() - 7);
  return d.toISOString().split('T')[0];
}
