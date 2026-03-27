import { NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase/admin';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { user_id } = body;

    if (!user_id) {
      return NextResponse.json({ error: 'user_id required' }, { status: 400 });
    }

    // Seed weekly schedule
    const { error: scheduleErr } = await supabaseAdmin.rpc('seed_weekly_schedule', { target_user_id: user_id });
    if (scheduleErr) console.error('Schedule seed error:', scheduleErr);

    // Seed daily blocks
    const { error: blocksErr } = await supabaseAdmin.rpc('seed_daily_blocks', { target_user_id: user_id });
    if (blocksErr) console.error('Blocks seed error:', blocksErr);

    // Seed KPI targets
    const { error: kpiErr } = await supabaseAdmin.rpc('seed_kpi_targets', { target_user_id: user_id });
    if (kpiErr) console.error('KPI seed error:', kpiErr);

    // Seed product rules
    const { error: rulesErr } = await supabaseAdmin.rpc('seed_product_rules', { target_user_id: user_id });
    if (rulesErr) console.error('Rules seed error:', rulesErr);

    // Seed roadmap phases
    const { error: roadmapErr } = await supabaseAdmin.rpc('seed_roadmap_phases', { target_user_id: user_id });
    if (roadmapErr) console.error('Roadmap seed error:', roadmapErr);

    return NextResponse.json({ success: true, error: null });
  } catch (e) {
    console.error('Seed error:', e);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
