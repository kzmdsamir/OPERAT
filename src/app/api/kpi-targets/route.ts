import { NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';

export async function GET(request: Request) {
  try {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return NextResponse.json({ data: null, error: 'Unauthorized' }, { status: 401 });

    const { searchParams } = new URL(request.url);
    const domain = searchParams.get('domain');

    let query = supabase.from('kpi_targets').select('*').eq('user_id', user.id);
    if (domain) query = query.eq('domain', domain);

    const { data, error } = await query.order('domain');

    if (error) return NextResponse.json({ data: null, error: error.message }, { status: 400 });
    return NextResponse.json({ data, error: null });
  } catch (_e) {
    return NextResponse.json({ data: null, error: 'Internal server error' }, { status: 500 });
  }
}

export async function PUT(request: Request) {
  try {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return NextResponse.json({ data: null, error: 'Unauthorized' }, { status: 401 });

    const body = await request.json();
    const { data, error } = await supabase
      .from('kpi_targets')
      .update({ ...body, updated_at: new Date().toISOString() })
      .eq('id', body.id)
      .eq('user_id', user.id)
      .select()
      .single();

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
      .from('kpi_targets')
      .upsert({ ...body, user_id: user.id })
      .select()
      .single();

    if (error) return NextResponse.json({ data: null, error: error.message }, { status: 400 });
    return NextResponse.json({ data, error: null }, { status: 201 });
  } catch (_e) {
    return NextResponse.json({ data: null, error: 'Internal server error' }, { status: 500 });
  }
}

export async function DELETE(request: Request) {
  try {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return NextResponse.json({ data: null, error: 'Unauthorized' }, { status: 401 });

    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');

    if (!id) return NextResponse.json({ data: null, error: 'ID required' }, { status: 400 });

    const { error } = await supabase
      .from('kpi_targets')
      .delete()
      .eq('id', id)
      .eq('user_id', user.id);

    if (error) return NextResponse.json({ data: null, error: error.message }, { status: 400 });
    return NextResponse.json({ data: 'Deleted successfully', error: null });
  } catch (_e) {
    return NextResponse.json({ data: null, error: 'Internal server error' }, { status: 500 });
  }
}
