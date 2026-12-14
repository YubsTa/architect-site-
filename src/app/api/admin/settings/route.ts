import { NextResponse, type NextRequest } from 'next/server';
import { getAuthenticatedAdmin } from '@/lib/supabase/server';
import { siteSettingsSchema } from '@/lib/validation/schemas';

export async function GET() {
  const admin = await getAuthenticatedAdmin();
  if (!admin) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const { data, error } = await admin.supabase
    .from('site_settings')
    .select('*')
    .eq('singleton_key', 'default')
    .maybeSingle();

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ settings: data });
}

export async function PATCH(request: NextRequest) {
  const admin = await getAuthenticatedAdmin();
  if (!admin) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const body = await request.json().catch(() => null);
  const parsed = siteSettingsSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || 'Validation error' },
      { status: 400 }
    );
  }

  const v = parsed.data;
  const { data, error } = await admin.supabase
    .from('site_settings')
    .update({
      studio_name: v.studioName,
      tagline: v.tagline,
      architect_bio: v.architectBio || null,
      philosophy: v.philosophy || null,
      email: v.email || null,
      whatsapp: v.whatsapp || null,
      location: v.location || null,
      instagram_url: v.instagramUrl || null,
      linkedin_url: v.linkedinUrl || null,
      seo_title: v.seoTitle || null,
      seo_description: v.seoDescription || null,
    })
    .eq('singleton_key', 'default')
    .select()
    .single();

  if (error) return NextResponse.json({ error: error.message }, { status: 400 });
  return NextResponse.json({ settings: data });
}
