import { NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';
import { generateOllamaInsights } from '@/lib/ai/ollama';

export async function GET(request: Request) {
  try {
    const supabase = await createClient();
    const { data: { user }, error: authError } = await supabase.auth.getUser();

    if (authError || !user) {
      return NextResponse.json({ data: null, error: 'Unauthorized' }, { status: 401 });
    }

    // 1. Fetch real context (Last 7 days of activities)
    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);

    const { data: activities } = await supabase
      .from('activities')
      .select('category, type, value')
      .eq('user_id', user.id)
      .gte('date', sevenDaysAgo.toISOString().split('T')[0]);

    if (!activities) {
      return NextResponse.json({ data: null, error: 'No data to analyze' }, { status: 400 });
    }

    // Transparently hydrate back to semantic categories on read!
    const { TYPE_LABELS } = await import('@/types');
    const hydratedActivities = activities.map((a: any) => {
       let hydratedCategory = a.category;
       for (const [domain, typesObj] of Object.entries(TYPE_LABELS)) {
         if (Object.values(typesObj).includes(a.type)) hydratedCategory = domain;
       }
       return { ...a, category: hydratedCategory };
    });

    // Aggregate data for the prompt
    const domainCounts = hydratedActivities.reduce((acc: any, act) => {
      acc[act.category] = (acc[act.category] || 0) + 1;
      return acc;
    }, {});

    const totalOps = hydratedActivities.length;
    const executionPct = Math.round(((domainCounts['execution'] || 0) / totalOps) * 100) || 0;
    const learnPct = Math.round(((domainCounts['ai_learning'] || 0) / totalOps) * 100) || 0;
    const businessPct = Math.round((((domainCounts['marketing'] || 0) + (domainCounts['outreach'] || 0)) / totalOps) * 100) || 0;

    // 2. Build the System Prompt
    const prompt = `You are a world-class CEO Coach and Strategic AI built into a Founder Operating System.
Your job is to read the founder's recent operational data and provide a concise, high-level strategic insight.

Data from the last 7 days (${totalOps} total operations logged):
- Execution/Deep Work: ${executionPct}% of focus
- Skill/Learning: ${learnPct}% of focus
- Business/Growth (Marketing/Outreach): ${businessPct}% of focus

Rules:
1. Provide exactly 3 short sentences.
2. Target the biggest weakness or imbalance in the data.
3. Provide one actionable recommendation for tomorrow.
4. Do not use filler introductions like "Based on the data".

Analyze the data and provide your insight now:`;

    // 3. Call local Ollama
    const insight = await generateOllamaInsights(prompt, 'qwen3:8b');

    return NextResponse.json({ data: insight, error: null });

  } catch (e: any) {
    console.error('AI Route Error:', e);
    return NextResponse.json({ data: null, error: 'Internal server error while generating insights' }, { status: 500 });
  }
}
