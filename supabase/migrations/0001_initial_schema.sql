-- Architecture Studio — Initial PostgreSQL Schema
-- Tables: profiles, projects, project_media, services, testimonials, inquiries, site_settings

create extension if not exists pgcrypto;

-- Shared updated_at trigger function
create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

-- 1. User profiles & admin roles
create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  email text not null,
  full_name text,
  role text not null default 'viewer' check (role in ('admin', 'viewer')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create trigger trg_profiles_updated_at
  before update on public.profiles
  for each row execute function public.set_updated_at();

-- Helper function for RLS policies: returns true only for authorized admin users
create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.profiles
    where id = auth.uid()
      and role = 'admin'
  );
$$;

-- 2. Architectural projects
create table if not exists public.projects (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  slug text unique not null,
  category text not null check (category in ('residential', 'villa', 'commercial', 'interior', 'renovation')),
  location text,
  year integer check (year is null or (year >= 1950 and year <= 2100)),
  area_sqm integer check (area_sqm is null or area_sqm > 0),
  summary text not null default '',
  description text,
  cover_image text,
  sketch_image text,
  final_image text,
  seo_title text,
  seo_description text,
  is_featured boolean not null default false,
  is_published boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_projects_published_featured
  on public.projects (is_published, is_featured, created_at desc);

create index if not exists idx_projects_category
  on public.projects (category)
  where is_published = true;

create trigger trg_projects_updated_at
  before update on public.projects
  for each row execute function public.set_updated_at();

-- 3. Project media (gallery photos, architectural plans, 3D renders)
create table if not exists public.project_media (
  id uuid primary key default gen_random_uuid(),
  project_id uuid not null references public.projects (id) on delete cascade,
  media_type text not null check (media_type in ('gallery', 'plan', 'render_3d')),
  url text not null,
  alt text not null default '',
  caption text,
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

create index if not exists idx_project_media_project_sort
  on public.project_media (project_id, media_type, sort_order asc);

-- 4. Studio services
create table if not exists public.services (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  title text not null,
  description text not null,
  image_url text,
  sort_order integer not null default 0,
  is_published boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_services_published_order
  on public.services (is_published, sort_order asc);

create trigger trg_services_updated_at
  before update on public.services
  for each row execute function public.set_updated_at();

-- 5. Client testimonials (only verified & authorized quotes)
create table if not exists public.testimonials (
  id uuid primary key default gen_random_uuid(),
  author_name text not null,
  project_reference text,
  quote text not null,
  is_published boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_testimonials_published
  on public.testimonials (is_published, created_at desc);

create trigger trg_testimonials_updated_at
  before update on public.testimonials
  for each row execute function public.set_updated_at();

-- 6. Client project inquiries
create table if not exists public.inquiries (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  email text not null,
  phone text,
  location text not null,
  project_type text not null,
  description text not null,
  budget text,
  area_sqm text,
  timeline text,
  attachment_urls text[] not null default '{}',
  consent_accepted boolean not null default false check (consent_accepted = true),
  status text not null default 'new' check (
    status in ('new', 'to_contact', 'in_discussion', 'quote_sent', 'accepted', 'declined', 'archived')
  ),
  internal_notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_inquiries_status_created
  on public.inquiries (status, created_at desc);

create trigger trg_inquiries_updated_at
  before update on public.inquiries
  for each row execute function public.set_updated_at();

-- 7. Website & SEO settings (singleton configuration row)
create table if not exists public.site_settings (
  id uuid primary key default gen_random_uuid(),
  singleton_key text unique not null default 'default' check (singleton_key = 'default'),
  studio_name text not null default 'Architecture Studio',
  tagline text not null default 'De l’imagination à la réalité.',
  architect_bio text,
  philosophy text,
  email text,
  whatsapp text,
  location text,
  instagram_url text,
  linkedin_url text,
  seo_title text,
  seo_description text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create trigger trg_site_settings_updated_at
  before update on public.site_settings
  for each row execute function public.set_updated_at();

insert into public.site_settings (singleton_key, studio_name, tagline)
values ('default', 'Architecture Studio', 'De l’imagination à la réalité.')
on conflict (singleton_key) do nothing;
