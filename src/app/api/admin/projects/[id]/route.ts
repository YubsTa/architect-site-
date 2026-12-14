import { NextResponse, type NextRequest } from 'next/server';
import { getAuthenticatedAdmin } from '@/lib/supabase/server';
import { projectSchema } from '@/lib/validation/schemas';

export async function GET(
  _request: NextRequest,
  { params }: { params: { id: string } }
) {
  const admin = await getAuthenticatedAdmin();
  if (!admin) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const { data, error } = await admin.supabase
    .from('projects')
    .select('*, project_media(*)')
    .eq('id', params.id)
    .maybeSingle();

  if (error || !data) {
    return NextResponse.json({ error: 'Project not found' }, { status: 404 });
  }

  return NextResponse.json({ project: data });
}

export async function PATCH(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  const admin = await getAuthenticatedAdmin();
  if (!admin) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Invalid JSON' }, { status: 400 });
  }

  const parsed = projectSchema.partial().safeParse(body);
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
  if (v.category !== undefined) updatePayload.category = v.category;
  if (v.location !== undefined) updatePayload.location = v.location || null;
  if (v.year !== undefined) updatePayload.year = v.year ?? null;
  if (v.areaSqm !== undefined) updatePayload.area_sqm = v.areaSqm ?? null;
  if (v.summary !== undefined) updatePayload.summary = v.summary;
  if (v.description !== undefined) updatePayload.description = v.description || null;
  if (v.coverImage !== undefined) updatePayload.cover_image = v.coverImage || null;
  if (v.sketchImage !== undefined) updatePayload.sketch_image = v.sketchImage || null;
  if (v.finalImage !== undefined) updatePayload.final_image = v.finalImage || null;
  if (v.seoTitle !== undefined) updatePayload.seo_title = v.seoTitle || null;
  if (v.seoDescription !== undefined) updatePayload.seo_description = v.seoDescription || null;
  if (v.isFeatured !== undefined) updatePayload.is_featured = v.isFeatured;
  if (v.isPublished !== undefined) updatePayload.is_published = v.isPublished;

  const { data, error } = await admin.supabase
    .from('projects')
    .update(updatePayload)
    .eq('id', params.id)
    .select()
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }

  return NextResponse.json({ project: data });
}

export async function DELETE(
  _request: NextRequest,
  { params }: { params: { id: string } }
) {
  const admin = await getAuthenticatedAdmin();
  if (!admin) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const { error } = await admin.supabase
    .from('projects')
    .delete()
    .eq('id', params.id);

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }

  return NextResponse.json({ ok: true });
}
