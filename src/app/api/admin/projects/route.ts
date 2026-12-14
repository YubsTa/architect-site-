import { NextResponse, type NextRequest } from 'next/server';
import { getAuthenticatedAdmin } from '@/lib/supabase/server';
import { projectSchema } from '@/lib/validation/schemas';

export async function GET() {
  const admin = await getAuthenticatedAdmin();
  if (!admin) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const { data, error } = await admin.supabase
    .from('projects')
    .select('*, project_media(*)')
    .order('created_at', { ascending: false });

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ projects: data ?? [] });
}

export async function POST(request: NextRequest) {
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

  const parsed = projectSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || 'Validation error' },
      { status: 400 }
    );
  }

  const v = parsed.data;
  const { data, error } = await admin.supabase
    .from('projects')
    .insert({
      title: v.title,
      slug: v.slug,
      category: v.category,
      location: v.location || null,
      year: v.year ?? null,
      area_sqm: v.areaSqm ?? null,
      summary: v.summary,
      description: v.description || null,
      cover_image: v.coverImage || null,
      sketch_image: v.sketchImage || null,
      final_image: v.finalImage || null,
      seo_title: v.seoTitle || null,
      seo_description: v.seoDescription || null,
      is_featured: v.isFeatured,
      is_published: v.isPublished,
    })
    .select()
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }

  return NextResponse.json({ project: data }, { status: 201 });
}
