import { NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';

import { TYPE_LABELS } from '@/types';

export async function POST(request: Request) {
  try {
    const supabase = await createClient();
    const { data: { user }, error: authError } = await supabase.auth.getUser();

    if (authError || !user) {
      return NextResponse.json({ data: null, error: 'Unauthorized' }, { status: 401 });
    }

    // Known specific targets to carry over the founder OS system defaults where applicable
    const specificTargets: Record<string, { w: string; n: string; t: number; u: string }> = {
      'Deep Work Hrs': { w: '4 hrs/day', n: 'Maintain > 80%', t: 28, u: 'hrs' },
      'Tasks Done': { w: '3/day', n: 'Execute on time', t: 21, u: 'tasks' },
      'Daily Planning': { w: 'Yes', n: '100% Habit', t: 7, u: 'days' },
      'No Distraction': { w: '2/day', n: 'Deep Focus', t: 14, u: 'sessions' },
      'Shutdown Routine': { w: 'Yes', n: '100% Habit', t: 7, u: 'days' },
      'Feature Built': { w: '3/week', n: 'Finish MVP', t: 3, u: 'features' },
      'UI Screen': { w: '5/week', n: 'Polish App', t: 5, u: 'screens' },
      'Bug Fixed': { w: '5/week', n: 'Zero Tech Debt', t: 5, u: 'bugs' },
      'System Module': { w: '1/week', n: 'Scale Architecture', t: 1, u: 'modules' },
      'Dev Session/Commit': { w: 'Daily', n: 'Consistent Shipping', t: 7, u: 'commits' },
      'AI Topic Learned': { w: '3/week', n: 'Master Local LLMs', t: 3, u: 'topics' },
      'RAG Experiment': { w: '2/week', n: 'Build Vector DB', t: 2, u: 'experiments' },
      'Automation Built': { w: '1/week', n: 'Delegate Tasks', t: 1, u: 'automations' },
      'Learning Hrs': { w: '7 hrs/week', n: '100 hours', t: 7, u: 'hrs' },
      'Portfolio Video': { w: '2/week', n: '12 Pro Videos', t: 2, u: 'videos' },
      'Showreel Update': { w: 'Monthly', n: 'Quarterly Polish', t: 1, u: 'updates' },
      'Educational Post': { w: '3/week', n: 'Authority Built', t: 3, u: 'posts' },
      'Dev Progress Post': { w: '2/week', n: 'Build In Public', t: 2, u: 'posts' },
      'Lead Generated': { w: '5/week', n: '50 Qualified Leads', t: 5, u: 'leads' },
      'DMs Sent': { w: '10/week', n: 'Outreach Habit', t: 10, u: 'dms' },
      'Beta User': { w: '2/week', n: '20 Active Users', t: 2, u: 'users' },
      'MRR': { w: '$50/week', n: '$1000 MRR', t: 50, u: 'mrr' },
    };

    const defaultKPIs: any[] = [];
    
    // Dynamically build the KPI Matrix based EXACTLY on the Activity Dropdown types
    for (const [domain, types] of Object.entries(TYPE_LABELS)) {
      for (const [typeKey, label] of Object.entries(types)) {
        const specs = specificTargets[label] || { w: '0', n: 'Define Goal', t: 0, u: 'units' };
        defaultKPIs.push({
          domain,
          metric_name: label,
          weekly_target: specs.w,
          ninety_day_goal: specs.n,
          current_value: 0,
          target_value: specs.t,
          unit: specs.u
        });
      }
    }

    // Delete existing so we can refresh cleanly
    await supabase.from('kpi_targets').delete().eq('user_id', user.id);

    // Insert new defaults
    const inserts = defaultKPIs.map(kpi => ({
      ...kpi,
      user_id: user.id
    }));

    const { error } = await supabase.from('kpi_targets').insert(inserts);

    if (error) {
       console.error(error);
       return NextResponse.json({ data: null, error: 'Failed to seed table' }, { status: 500 });
    }

    return NextResponse.json({ data: 'Success', error: null }, { status: 201 });

  } catch (e: any) {
    console.error('Seed error:', e);
    return NextResponse.json({ data: null, error: 'Internal error' }, { status: 500 });
  }
}
