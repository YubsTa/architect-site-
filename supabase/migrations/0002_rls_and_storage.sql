-- Architecture Studio — Row Level Security (RLS) & Storage Policies

alter table public.profiles enable row level security;
alter table public.projects enable row level security;
alter table public.project_media enable row level security;
alter table public.services enable row level security;
alter table public.testimonials enable row level security;
alter table public.inquiries enable row level security;
alter table public.site_settings enable row level security;

-- PROFILES
create policy "Users can view their own profile"
  on public.profiles for select
  using (auth.uid() = id or public.is_admin());

create policy "Admins can manage profiles"
  on public.profiles for all
  using (public.is_admin())
  with check (public.is_admin());

-- PROJECTS
create policy "Public can read published projects"
  on public.projects for select
  using (is_published = true or public.is_admin());

create policy "Admins can insert projects"
  on public.projects for insert
  with check (public.is_admin());

create policy "Admins can update projects"
  on public.projects for update
  using (public.is_admin())
  with check (public.is_admin());

create policy "Admins can delete projects"
  on public.projects for delete
  using (public.is_admin());

-- PROJECT MEDIA
create policy "Public can read media of published projects"
  on public.project_media for select
  using (
    public.is_admin()
    or exists (
      select 1
      from public.projects p
      where p.id = project_media.project_id
        and p.is_published = true
    )
  );

create policy "Admins can manage project media"
  on public.project_media for all
  using (public.is_admin())
  with check (public.is_admin());

-- SERVICES
create policy "Public can read published services"
  on public.services for select
  using (is_published = true or public.is_admin());

create policy "Admins can manage services"
  on public.services for all
  using (public.is_admin())
  with check (public.is_admin());

-- TESTIMONIALS
create policy "Public can read published testimonials"
  on public.testimonials for select
  using (is_published = true or public.is_admin());

create policy "Admins can manage testimonials"
  on public.testimonials for all
  using (public.is_admin())
  with check (public.is_admin());

-- INQUIRIES (public insert only; strictly private read/update/delete for admins)
create policy "Public can submit inquiries"
  on public.inquiries for insert
  with check (consent_accepted = true);

create policy "Admins can read inquiries"
  on public.inquiries for select
  using (public.is_admin());

create policy "Admins can update inquiries"
  on public.inquiries for update
  using (public.is_admin())
  with check (public.is_admin());

create policy "Admins can delete inquiries"
  on public.inquiries for delete
  using (public.is_admin());

-- SITE SETTINGS
create policy "Public can read site settings"
  on public.site_settings for select
  using (true);

create policy "Admins can update site settings"
  on public.site_settings for update
  using (public.is_admin())
  with check (public.is_admin());

-- STORAGE BUCKETS
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values
  (
    'project-media',
    'project-media',
    true,
    10485760,
    array['image/jpeg', 'image/png', 'image/webp', 'image/avif', 'image/svg+xml', 'application/pdf']
  ),
  (
    'inquiry-attachments',
    'inquiry-attachments',
    false,
    10485760,
    array['image/jpeg', 'image/png', 'image/webp', 'application/pdf']
  )
on conflict (id) do nothing;

-- Storage RLS policies
create policy "Public can view project media files"
  on storage.objects for select
  using (bucket_id = 'project-media');

create policy "Admins can upload project media files"
  on storage.objects for insert
  with check (bucket_id = 'project-media' and public.is_admin());

create policy "Admins can update project media files"
  on storage.objects for update
  using (bucket_id = 'project-media' and public.is_admin());

create policy "Admins can delete project media files"
  on storage.objects for delete
  using (bucket_id = 'project-media' and public.is_admin());

create policy "Admins can read inquiry attachments"
  on storage.objects for select
  using (bucket_id = 'inquiry-attachments' and public.is_admin());
