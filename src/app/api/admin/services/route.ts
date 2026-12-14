import { NextResponse, type NextRequest } from 'next/server';
import { getAuthenticatedAdmin } from '@/lib/supabase/server';
import { serviceSchema } from '@/lib/validation/schemas';

export async function GET() {
  const admin = await getAuthenticatedAdmin();
  if (!admin) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const { data, error } = await admin.supabase
    .from('services')
    .select('*')
    .order('sort_order', { ascending: true });

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ services: data ?? [] });
}

export async function POST(request: NextRequest) {
  const admin = await getAuthenticatedAdmin();
  if (!admin) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const body = await request.json().catch(() => null);
  const parsed = serviceSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || 'Validation error' },
      { status: 400 }
    );
  }

  const v = parsed.data;
  const { data, error } = await admin.supabase
    .from('services')
    .insert({
      title: v.title,
      slug: v.slug,
      description: v.description,
      image_url: v.imageUrl || null,
      sort_order: v.sortOrder,
      is_published: v.isPublished,
    })
    .select()
    .single();

  if (error) return NextResponse.json({ error: error.message }, { status: 400 });
  return NextResponse.json({ service: data }, { status: 201 });
}

export async function PATCH(request: NextRequest) {
  const admin = await getAuthenticatedAdmin();
  if (!admin) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const body = (await request.json().catch(() => null)) as { id?: string } | null;
  if (!body?.id) {
    return NextResponse.json({ error: 'Service ID required' }, { status: 400 });
  }

  const parsed = serviceSchema.partial().safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || 'Validation error' },
      { status: 400 }
    );
  }

  const v = parsed.data;
  const updatePayload: Record<string, unknown> = {};
  if (v.title !== undefined) updatePayload.title = v.title;
  if (v.slug !== undefined) updatePayload.slug = v.slug;
  if (v.description !== undefined) updatePayload.description = v.description;
  if (v.imageUrl !== undefined) updatePayload.image_url = v.imageUrl || null;
  if (v.sortOrder !== undefined) updatePayload.sort_order = v.sortOrder;
  if (v.isPublished !== undefined) updatePayload.is_published = v.isPublished;

  const { data, error } = await admin.supabase
    .from('services')
    .update(updatePayload)
    .eq('id', body.id)
    .select()
    .single();

  if (error) return NextResponse.json({ error: error.message }, { status: 400 });
  return NextResponse.json({ service: data });
}

export async function DELETE(request: NextRequest) {
  const admin = await getAuthenticatedAdmin();
  if (!admin) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const id = request.nextUrl.searchParams.get('id');
  if (!id) return NextResponse.json({ error: 'Service ID required' }, { status: 400 });

  const { error } = await admin.supabase.from('services').delete().eq('id', id);
  if (error) return NextResponse.json({ error: error.message }, { status: 400 });
  return NextResponse.json({ ok: true });
}
