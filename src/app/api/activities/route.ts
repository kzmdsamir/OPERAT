import { NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';

export async function GET(request: Request) {
  try {
    const supabase = await createClient();
    const { data: { user }, error: authError } = await supabase.auth.getUser();

    if (authError || !user) {
      return NextResponse.json({ data: null, error: 'Unauthorized' }, { status: 401 });
    }

    const { searchParams } = new URL(request.url);
    const category = searchParams.get('category');
    const type = searchParams.get('type');
    const startDate = searchParams.get('start_date');
    const endDate = searchParams.get('end_date');
    const limit = parseInt(searchParams.get('limit') || '100');
    const offset = parseInt(searchParams.get('offset') || '0');
    const sort = searchParams.get('sort') || 'created_at';
    const order = searchParams.get('order') || 'desc';

    let query = supabase
      .from('activities')
      .select('*')
      .eq('user_id', user.id);

    if (category) query = query.eq('category', category);
    if (type) query = query.eq('type', type);
    if (startDate) query = query.gte('date', startDate);
    if (endDate) query = query.lte('date', endDate);

    query = query
      .order(sort, { ascending: order === 'asc' })
      .range(offset, offset + limit - 1);

    const { data, error } = await query;

    if (error) {
      return NextResponse.json({ data: null, error: error.message }, { status: 400 });
    }

    // Transparently hydrate back to semantic categories on read!
    const { TYPE_LABELS } = await import('@/types');
    const hydratedData = data.map((a: any) => {
       let hydratedCategory = a.category;
       for (const [domain, typesObj] of Object.entries(TYPE_LABELS)) {
         if (Object.values(typesObj).includes(a.type)) hydratedCategory = domain;
       }
       return { ...a, category: hydratedCategory };
    });

    return NextResponse.json({ data: hydratedData, error: null });
  } catch (_e) {
    return NextResponse.json({ data: null, error: 'Internal server error' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const supabase = await createClient();
    const { data: { user }, error: authError } = await supabase.auth.getUser();

    if (authError || !user) {
      return NextResponse.json({ data: null, error: 'Unauthorized' }, { status: 401 });
    }

    const body = await request.json();
    const { date, category, type, value, notes } = body;

    if (!category || !type) {
      return NextResponse.json({ data: null, error: 'category and type are required' }, { status: 400 });
    }

    // DB Constraint Bypass: The DB has a strict CHECK constraint for ('product', 'marketing', 'portfolio', 'ai', 'revenue', 'general')
    // We map custom frontend categories to safe DB categories, then rehydrate them on read.
    const DB_MAPPING: Record<string, string> = {
      execution: 'product',
      development: 'product',
      ai_learning: 'ai',
      outreach: 'marketing',
      productivity: 'general',
      content: 'marketing',
      master: 'general'
    };
    const safeCategory = DB_MAPPING[category] || category;

    const { data, error } = await supabase
      .from('activities')
      .insert({
        user_id: user.id,
        date: date || new Date().toISOString().split('T')[0],
        category: safeCategory,
        type,
        value: parseFloat(value) || 1,
        notes: notes || '',
      })
      .select()
      .single();

    if (error) {
      return NextResponse.json({ data: null, error: error.message }, { status: 400 });
    }

    return NextResponse.json({ data, error: null }, { status: 201 });
  } catch (_e) {
    return NextResponse.json({ data: null, error: 'Internal server error' }, { status: 500 });
  }
}
