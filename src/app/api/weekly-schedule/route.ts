import { NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';

export async function GET() {
  try {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return NextResponse.json({ data: null, error: 'Unauthorized' }, { status: 401 });

    const { data, error } = await supabase
      .from('weekly_schedule')
      .select('*')
      .eq('user_id', user.id)
      .order('day_of_week');

    if (error) return NextResponse.json({ data: null, error: error.message }, { status: 400 });
    return NextResponse.json({ data, error: null });
  } catch (_e) {
    return NextResponse.json({ data: null, error: 'Internal server error' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return NextResponse.json({ data: null, error: 'Unauthorized' }, { status: 401 });

    const body = await request.json();
    const { data, error } = await supabase
      .from('weekly_schedule')
      .upsert({ ...body, user_id: user.id })
      .select()
      .single();

    if (error) return NextResponse.json({ data: null, error: error.message }, { status: 400 });
    return NextResponse.json({ data, error: null }, { status: 201 });
  } catch (_e) {
    return NextResponse.json({ data: null, error: 'Internal server error' }, { status: 500 });
  }
}
