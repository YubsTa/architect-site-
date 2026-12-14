import 'server-only';

import {
  DEMO_PROJECTS,
  DEMO_SERVICES_BY_LOCALE,
  DEMO_SITE_SETTINGS,
  DEMO_TESTIMONIALS,
} from '@/data/demo';
import type { Locale } from '@/lib/i18n/config';
import type {
  Inquiry,
  Project,
  ProjectCategory,
  ProjectMedia,
  ProjectMediaType,
  Service,
  SiteSettings,
  Testimonial,
} from '@/types/studio';
import { createSupabaseServerClient } from './server';

interface DbProjectRow {
  id: string;
  title: string;
  slug: string;
  category: ProjectCategory;
  location: string | null;
  year: number | null;
  area_sqm: number | null;
  summary: string | null;
  description: string | null;
  cover_image: string | null;
  sketch_image: string | null;
  final_image: string | null;
  seo_title: string | null;
  seo_description: string | null;
  is_featured: boolean;
  is_published: boolean;
  created_at: string;
  updated_at: string;
  project_media?: DbProjectMediaRow[];
}

interface DbProjectMediaRow {
  id: string;
  project_id: string;
  media_type: ProjectMediaType;
  url: string;
  alt: string;
  caption: string | null;
  sort_order: number;
}

function mapMediaRow(row: DbProjectMediaRow): ProjectMedia {
  return {
    id: row.id,
    projectId: row.project_id,
    mediaType: row.media_type,
    url: row.url,
    alt: row.alt,
    caption: row.caption,
    sortOrder: row.sort_order,
  };
}

function mapProjectRow(row: DbProjectRow): Project {
  return {
    id: row.id,
    title: row.title,
    slug: row.slug,
    category: row.category,
    location: row.location,
    year: row.year,
    areaSqm: row.area_sqm,
    summary: row.summary ?? '',
    description: row.description,
    coverImage: row.cover_image,
    sketchImage: row.sketch_image,
    finalImage: row.final_image,
    seoTitle: row.seo_title,
    seoDescription: row.seo_description,
    isFeatured: row.is_featured,
    isPublished: row.is_published,
    isDemo: false,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
    media: row.project_media
      ? row.project_media.map(mapMediaRow).sort((a, b) => a.sortOrder - b.sortOrder)
      : undefined,
  };
}

export async function getPublicSiteSettings(): Promise<SiteSettings> {
  const supabase = createSupabaseServerClient();
  if (!supabase) return DEMO_SITE_SETTINGS;

  const { data, error } = await supabase
    .from('site_settings')
    .select('*')
    .eq('singleton_key', 'default')
    .maybeSingle();

  if (error || !data) return DEMO_SITE_SETTINGS;

  return {
    id: data.id,
    studioName: data.studio_name || DEMO_SITE_SETTINGS.studioName,
    tagline: data.tagline || DEMO_SITE_SETTINGS.tagline,
    architectBio: data.architect_bio,
    philosophy: data.philosophy,
    email: data.email,
    whatsapp: data.whatsapp,
    location: data.location,
    instagramUrl: data.instagram_url,
    linkedinUrl: data.linkedin_url,
    seoTitle: data.seo_title,
    seoDescription: data.seo_description,
  };
}

export async function getPublishedProjects(): Promise<Project[]> {
  const supabase = createSupabaseServerClient();
  if (!supabase) return DEMO_PROJECTS;

  const { data, error } = await supabase
    .from('projects')
    .select('*, project_media(*)')
    .eq('is_published', true)
    .order('is_featured', { ascending: false })
    .order('created_at', { ascending: false });

  if (error || !data || data.length === 0) {
    return DEMO_PROJECTS;
  }

  return (data as DbProjectRow[]).map(mapProjectRow);
}

export async function getPublishedProjectBySlug(slug: string): Promise<Project | null> {
  const projects = await getPublishedProjects();
  return projects.find((project) => project.slug === slug) ?? null;
}

export async function getPublishedServices(locale: Locale): Promise<Service[]> {
  const supabase = createSupabaseServerClient();
  if (!supabase) return DEMO_SERVICES_BY_LOCALE[locale];

  const { data, error } = await supabase
    .from('services')
    .select('*')
    .eq('is_published', true)
    .order('sort_order', { ascending: true });

  if (error || !data || data.length === 0) {
    return DEMO_SERVICES_BY_LOCALE[locale];
  }

  return data.map((row) => ({
    id: row.id,
    slug: row.slug,
    title: row.title,
    description: row.description,
    imageUrl: row.image_url,
    sortOrder: row.sort_order,
    isPublished: row.is_published,
  }));
}

export async function getPublishedTestimonials(): Promise<Testimonial[]> {
  const supabase = createSupabaseServerClient();
  if (!supabase) return DEMO_TESTIMONIALS;

  const { data, error } = await supabase
    .from('testimonials')
    .select('*')
    .eq('is_published', true)
    .order('created_at', { ascending: false });

  if (error || !data) return DEMO_TESTIMONIALS;

  return data.map((row) => ({
    id: row.id,
    authorName: row.author_name,
    projectReference: row.project_reference,
    quote: row.quote,
    isPublished: row.is_published,
  }));
}

export interface AdminDashboardStats {
  publishedProjects: number;
  draftProjects: number;
  totalInquiries: number;
  newInquiries: number;
}

export async function getAdminDashboardData(): Promise<{
  stats: AdminDashboardStats;
  recentInquiries: Inquiry[];
}> {
  const supabase = createSupabaseServerClient();
  if (!supabase) {
    return {
      stats: {
        publishedProjects: 0,
        draftProjects: 0,
        totalInquiries: 0,
        newInquiries: 0,
      },
      recentInquiries: [],
    };
  }

  const [
    publishedRes,
    draftRes,
    totalInquiriesRes,
    newInquiriesRes,
    recentInquiriesRes,
  ] = await Promise.all([
    supabase
      .from('projects')
      .select('id', { count: 'exact', head: true })
      .eq('is_published', true),
    supabase
      .from('projects')
      .select('id', { count: 'exact', head: true })
      .eq('is_published', false),
    supabase.from('inquiries').select('id', { count: 'exact', head: true }),
    supabase
      .from('inquiries')
      .select('id', { count: 'exact', head: true })
      .eq('status', 'new'),
    supabase
      .from('inquiries')
      .select('*')
      .order('created_at', { ascending: false })
      .limit(5),
  ]);

  const recentInquiries: Inquiry[] = (recentInquiriesRes.data ?? []).map((row) => ({
    id: row.id,
    fullName: row.full_name,
    email: row.email,
    phone: row.phone,
    location: row.location,
    projectType: row.project_type,
    description: row.description,
    budget: row.budget,
    areaSqm: row.area_sqm,
    timeline: row.timeline,
    attachmentUrls: row.attachment_urls ?? [],
    status: row.status,
    internalNotes: row.internal_notes,
    createdAt: row.created_at,
  }));

  return {
    stats: {
      publishedProjects: publishedRes.count ?? 0,
      draftProjects: draftRes.count ?? 0,
      totalInquiries: totalInquiriesRes.count ?? 0,
      newInquiries: newInquiriesRes.count ?? 0,
    },
    recentInquiries,
  };
}
