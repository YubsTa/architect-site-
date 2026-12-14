'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Badge, Button, ButtonLink, EditorialHeading, Text } from '@/components/ui';

interface AdminProjectRow {
  id: string;
  title: string;
  slug: string;
  category: string;
  location: string | null;
  year: number | null;
  is_featured: boolean;
  is_published: boolean;
}

export default function AdminProjectsPage() {
  const [projects, setProjects] = useState<AdminProjectRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadProjects = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/admin/projects');
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to load');
      setProjects(data.projects ?? []);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erreur de chargement');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void loadProjects();
  }, []);

  const togglePublish = async (project: AdminProjectRow) => {
    await fetch(`/api/admin/projects/${project.id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ isPublished: !project.is_published }),
    });
    void loadProjects();
  };

  const deleteProject = async (id: string) => {
    await fetch(`/api/admin/projects/${id}`, { method: 'DELETE' });
    void loadProjects();
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <EditorialHeading as="h1" scale="display-md">
            Projets
          </EditorialHeading>
          <Text size="sm" tone="secondary" className="mt-1">
            Créez, publiez et organisez vos projets architecturaux.
          </Text>
        </div>
        <ButtonLink href="/admin/projects/new" variant="primary" size="sm">
          Nouveau projet
        </ButtonLink>
      </div>

      {error && (
        <div role="alert" className="rounded-subtle border border-red-300 bg-red-50 p-4 text-body-sm text-red-900">
          {error}
        </div>
      )}

      <div className="rounded-subtle border border-border-subtle bg-surface">
        {loading ? (
          <div className="p-8 text-body-sm text-ink-secondary">Chargement...</div>
        ) : projects.length === 0 ? (
          <div className="p-8 text-body-sm text-ink-secondary">
            Aucun projet dans la base de données. Créez votre premier projet.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left font-sans text-body-sm">
              <thead className="border-b border-border-subtle text-caption text-ink-secondary">
                <tr>
                  <th className="p-4 font-medium">Titre</th>
                  <th className="p-4 font-medium">Catégorie</th>
                  <th className="p-4 font-medium">Statut</th>
                  <th className="p-4 text-right font-medium">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border-subtle">
                {projects.map((project) => (
                  <tr key={project.id}>
                    <td className="p-4">
                      <div className="font-medium text-ink-primary">{project.title}</div>
                      <div className="text-caption text-ink-secondary">/{project.slug}</div>
                    </td>
                    <td className="p-4 text-ink-secondary">{project.category}</td>
                    <td className="p-4">
                      <Badge tone={project.is_published ? 'accent' : 'neutral'}>
                        {project.is_published ? 'Publié' : 'Brouillon'}
                      </Badge>
                    </td>
                    <td className="p-4 text-right">
                      <div className="inline-flex items-center gap-3">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => togglePublish(project)}
                        >
                          {project.is_published ? 'Dépublier' : 'Publier'}
                        </Button>
                        <Link
                          href={`/admin/projects/${project.id}`}
                          className="text-body-sm text-ink-primary underline-offset-4 hover:underline"
                        >
                          Modifier
                        </Link>
                        <button
                          type="button"
                          onClick={() => deleteProject(project.id)}
                          className="text-body-sm text-red-700 hover:underline"
                        >
                          Supprimer
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
