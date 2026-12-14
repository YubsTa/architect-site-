import { notFound } from 'next/navigation';
import { getAuthenticatedAdmin } from '@/lib/supabase/server';
import { ProjectEditorForm } from '@/components/admin/project-editor';
import { EditorialHeading, Text } from '@/components/ui';
import type { ProjectCategory } from '@/types/studio';

export const dynamic = 'force-dynamic';

export default async function EditAdminProjectPage({
  params,
}: {
  params: { id: string };
}) {
  const admin = await getAuthenticatedAdmin();
  if (!admin) notFound();

  const { data: project, error } = await admin.supabase
    .from('projects')
    .select('*')
    .eq('id', params.id)
    .maybeSingle();

  if (error || !project) {
    notFound();
  }

  return (
    <div className="space-y-8">
      <div>
        <EditorialHeading as="h1" scale="display-md">
          Modifier le projet
        </EditorialHeading>
        <Text size="sm" tone="secondary" className="mt-1">
          {project.title}
        </Text>
      </div>

      <ProjectEditorForm
        mode="edit"
        initial={{
          id: project.id,
          title: project.title,
          slug: project.slug,
          category: project.category as ProjectCategory,
          location: project.location ?? '',
          year: project.year ? String(project.year) : '',
          areaSqm: project.area_sqm ? String(project.area_sqm) : '',
          summary: project.summary ?? '',
          description: project.description ?? '',
          coverImage: project.cover_image ?? '',
          sketchImage: project.sketch_image ?? '',
          finalImage: project.final_image ?? '',
          seoTitle: project.seo_title ?? '',
          seoDescription: project.seo_description ?? '',
          isFeatured: Boolean(project.is_featured),
          isPublished: Boolean(project.is_published),
        }}
      />
    </div>
  );
}
