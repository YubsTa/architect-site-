# Architecture Studio

Editorial, minimalist architecture studio website and private CMS built with Next.js App Router, TypeScript, Tailwind CSS, Framer Motion, and Supabase.

## Features Implemented (Phases 1–6)

- **Design System & Typography:** Warm architectural palette (`#F7F6F2`, `#FFFFFF`, `#222320`, `#77766F`, `#C6B79F`, `#E6E3DC`), self-hosted `Playfair Display` and `Inter`, semantic HTML, visible focus states, and `prefers-reduced-motion` support.
- **Signature Before / After Slider:** Full-width interactive comparison component (`src/components/before-after/before-after-slider.tsx`) with finished architecture on the LEFT and hand-drawn sketch on the RIGHT, supporting mouse, touch, keyboard navigation, and subtle entrance animation.
- **Public Pages:** Localized Home, Projects portfolio with category filtering, dynamic Project Detail pages (metadata, gallery, architectural plans, 3D visualizations, before/after slider, previous/next pagination), Services, Studio, Contact (validated inquiry form + WhatsApp/Email/Location), Privacy, and Legal.
- **Supabase Backend & Admin CMS (`/admin`):**
  - SQL migrations for `profiles`, `projects`, `project_media`, `services`, `testimonials`, `inquiries`, and `site_settings`.
  - Strict Row Level Security (RLS) and Storage policies (`project-media`, `inquiry-attachments`).
  - Server-side authentication middleware + server-side admin verification on all `/admin` pages and `/api/admin/*` routes.
  - Private CMS for Dashboard live stats, Project CRUD + uploads, Services, Testimonials, Inquiries (status + private notes), and Site/SEO settings.
- **Multilingual & SEO:** French (default `/fr`), English (`/en`), and Arabic RTL (`/ar`), localized canonical/hreflang metadata, `sitemap.xml`, and `robots.txt`.

## Local Setup

```bash
cp .env.local.example .env.local
npm install
npm run dev
```

## Supabase Setup

1. Create a Supabase project and copy `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` into `.env.local` (never expose `SUPABASE_SERVICE_ROLE_KEY` in client code).
2. Run the SQL migrations in order via the Supabase SQL Editor or CLI:
   - `supabase/migrations/0001_initial_schema.sql`
   - `supabase/migrations/0002_rls_and_storage.sql`
3. Create your admin user in Supabase Auth (Email/Password), then grant the `admin` role in `public.profiles`:

```sql
insert into public.profiles (id, email, full_name, role)
values ('<AUTH_USER_UUID>', 'architect@example.com', 'Studio Admin', 'admin')
on conflict (id) do update set role = 'admin';
```

## Verification & Deployment (Vercel)

```bash
npm run typecheck
npm run lint
npm run build
```

Deploy on Vercel by importing the `architecture-studio` directory and setting `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `NEXT_PUBLIC_SITE_URL`, and `NEXT_PUBLIC_STUDIO_NAME` in Vercel Environment Variables.
