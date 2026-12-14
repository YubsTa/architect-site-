'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button, Text } from '@/components/ui';
import type { ProjectCategory } from '@/types/studio';

export interface ProjectFormInitial {
  id?: string;
  title: string;
  slug: string;
  category: ProjectCategory;
  location: string;
  year: string;
  areaSqm: string;
  summary: string;
  description: string;
  coverImage: string;
  sketchImage: string;
  finalImage: string;
  seoTitle: string;
  seoDescription: string;
  isFeatured: boolean;
  isPublished: boolean;
}

const INPUT_CLASS =
  'mt-1.5 block w-full rounded-subtle border border-border-subtle bg-surface px-3.5 py-2.5 font-sans text-body-sm text-ink-primary focus:border-ink-primary focus:outline-none';

export function ProjectEditorForm({
  mode,
  initial,
}: {
  mode: 'create' | 'edit';
  initial?: Partial<ProjectFormInitial>;
}) {
  const router = useRouter();
  const [title, setTitle] = useState(initial?.title ?? '');
  const [slug, setSlug] = useState(initial?.slug ?? '');
  const [category, setCategory] = useState<ProjectCategory>(
    initial?.category ?? 'villa'
  );
  const [location, setLocation] = useState(initial?.location ?? '');
  const [year, setYear] = useState(initial?.year ?? '');
  const [areaSqm, setAreaSqm] = useState(initial?.areaSqm ?? '');
  const [summary, setSummary] = useState(initial?.summary ?? '');
  const [description, setDescription] = useState(initial?.description ?? '');
  const [coverImage, setCoverImage] = useState(initial?.coverImage ?? '');
  const [sketchImage, setSketchImage] = useState(initial?.sketchImage ?? '');
  const [finalImage, setFinalImage] = useState(initial?.finalImage ?? '');
  const [seoTitle, setSeoTitle] = useState(initial?.seoTitle ?? '');
  const [seoDescription, setSeoDescription] = useState(initial?.seoDescription ?? '');
  const [isFeatured, setIsFeatured] = useState(initial?.isFeatured ?? false);
  const [isPublished, setIsPublished] = useState(initial?.isPublished ?? false);

  const [saving, setSaving] = useState(false);
  const [uploadingField, setUploadingField] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleUpload = async (
    file: File | undefined,
    field: 'cover' | 'sketch' | 'final'
  ) => {
    if (!file) return;
    setUploadingField(field);
    setError(null);

    try {
      const formData = new FormData();
      formData.append('file', file);
      const res = await fetch('/api/admin/upload', { method: 'POST', body: formData });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || 'Upload failed');
        return;
      }
      if (field === 'cover') setCoverImage(data.url);
      if (field === 'sketch') setSketchImage(data.url);
      if (field === 'final') setFinalImage(data.url);
    } catch {
      setError('Upload failed');
    } finally {
      setUploadingField(null);
    }
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setSaving(true);
    setError(null);

    const payload = {
      title,
      slug,
      category,
      location: location || null,
      year: year ? Number(year) : null,
      areaSqm: areaSqm ? Number(areaSqm) : null,
      summary,
      description: description || null,
      coverImage: coverImage || null,
      sketchImage: sketchImage || null,
      finalImage: finalImage || null,
      seoTitle: seoTitle || null,
      seoDescription: seoDescription || null,
      isFeatured,
      isPublished,
    };

    try {
      const url =
        mode === 'edit' && initial?.id
          ? `/api/admin/projects/${initial.id}`
          : '/api/admin/projects';
      const method = mode === 'edit' ? 'PATCH' : 'POST';

      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await res.json();

      if (!res.ok) {
        setError(data.error || 'Could not save project');
        setSaving(false);
        return;
      }

      router.push('/admin/projects');
      router.refresh();
    } catch {
      setError('Network error while saving project');
      setSaving(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-3xl space-y-6">
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="title" className="block text-body-sm text-ink-primary">
            Titre *
          </label>
          <input
            id="title"
            required
            value={title}
            onChange={(e) => {
              const nextTitle = e.target.value;
              setTitle(nextTitle);
              if (mode === 'create' && !initial?.slug) {
                setSlug(
                  nextTitle
                    .toLowerCase()
                    .normalize('NFD')
                    .replace(/[\u0300-\u036f]/g, '')
                    .replace(/[^a-z0-9]+/g, '-')
                    .replace(/^-|-$/g, '')
                );
              }
            }}
            className={INPUT_CLASS}
          />
        </div>
        <div>
          <label htmlFor="slug" className="block text-body-sm text-ink-primary">
            Slug URL *
          </label>
          <input
            id="slug"
            required
            value={slug}
            onChange={(e) => setSlug(e.target.value)}
            className={INPUT_CLASS}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-4">
        <div className="sm:col-span-2">
          <label htmlFor="category" className="block text-body-sm text-ink-primary">
            Catégorie
          </label>
          <select
            id="category"
            value={category}
            onChange={(e) => setCategory(e.target.value as ProjectCategory)}
            className={INPUT_CLASS}
          >
            <option value="villa">Villa</option>
            <option value="residential">Résidentiel</option>
            <option value="commercial">Commercial</option>
            <option value="interior">Design intérieur</option>
            <option value="renovation">Rénovation</option>
          </select>
        </div>
        <div>
          <label htmlFor="year" className="block text-body-sm text-ink-primary">
            Année
          </label>
          <input
            id="year"
            type="number"
            value={year}
            onChange={(e) => setYear(e.target.value)}
            className={INPUT_CLASS}
          />
        </div>
        <div>
          <label htmlFor="areaSqm" className="block text-body-sm text-ink-primary">
            Surface (m²)
          </label>
          <input
            id="areaSqm"
            type="number"
            value={areaSqm}
            onChange={(e) => setAreaSqm(e.target.value)}
            className={INPUT_CLASS}
          />
        </div>
      </div>

      <div>
        <label htmlFor="location" className="block text-body-sm text-ink-primary">
          Localisation
        </label>
        <input
          id="location"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          className={INPUT_CLASS}
        />
      </div>

      <div>
        <label htmlFor="summary" className="block text-body-sm text-ink-primary">
          Résumé court
        </label>
        <textarea
          id="summary"
          rows={2}
          value={summary}
          onChange={(e) => setSummary(e.target.value)}
          className={INPUT_CLASS}
        />
      </div>

      <div>
        <label htmlFor="description" className="block text-body-sm text-ink-primary">
          Description complète
        </label>
        <textarea
          id="description"
          rows={5}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className={INPUT_CLASS}
        />
      </div>

      {/* Media & Before/After uploads */}
      <div className="space-y-4 rounded-subtle border border-border-subtle bg-surface p-5">
        <Text size="sm" tone="primary" className="font-medium">
          Médias & Comparateur Avant/Après
        </Text>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div>
            <label htmlFor="coverImage" className="block text-caption text-ink-secondary">
              Image de couverture (URL)
            </label>
            <input
              id="coverImage"
              value={coverImage}
              onChange={(e) => setCoverImage(e.target.value)}
              className={INPUT_CLASS}
            />
            <input
              type="file"
              accept="image/*"
              onChange={(e) => handleUpload(e.target.files?.[0], 'cover')}
              className="mt-2 block w-full text-caption"
            />
            {uploadingField === 'cover' && (
              <p className="mt-1 text-caption text-ink-secondary">Téléversement...</p>
            )}
          </div>

          <div>
            <label htmlFor="finalImage" className="block text-caption text-ink-secondary">
              Réalisation — Gauche (URL)
            </label>
            <input
              id="finalImage"
              value={finalImage}
              onChange={(e) => setFinalImage(e.target.value)}
              className={INPUT_CLASS}
            />
            <input
              type="file"
              accept="image/*"
              onChange={(e) => handleUpload(e.target.files?.[0], 'final')}
              className="mt-2 block w-full text-caption"
            />
            {uploadingField === 'final' && (
              <p className="mt-1 text-caption text-ink-secondary">Téléversement...</p>
            )}
          </div>

          <div>
            <label htmlFor="sketchImage" className="block text-caption text-ink-secondary">
              Dessin — Droite (URL)
            </label>
            <input
              id="sketchImage"
              value={sketchImage}
              onChange={(e) => setSketchImage(e.target.value)}
              className={INPUT_CLASS}
            />
            <input
              type="file"
              accept="image/*"
              onChange={(e) => handleUpload(e.target.files?.[0], 'sketch')}
              className="mt-2 block w-full text-caption"
            />
            {uploadingField === 'sketch' && (
              <p className="mt-1 text-caption text-ink-secondary">Téléversement...</p>
            )}
          </div>
        </div>
      </div>

      {/* SEO fields */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="seoTitle" className="block text-body-sm text-ink-primary">
            Titre SEO (facultatif)
          </label>
          <input
            id="seoTitle"
            value={seoTitle}
            onChange={(e) => setSeoTitle(e.target.value)}
            className={INPUT_CLASS}
          />
        </div>
        <div>
          <label htmlFor="seoDescription" className="block text-body-sm text-ink-primary">
            Description SEO (facultatif)
          </label>
          <input
            id="seoDescription"
            value={seoDescription}
            onChange={(e) => setSeoDescription(e.target.value)}
            className={INPUT_CLASS}
          />
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-6">
        <label className="inline-flex items-center gap-2 text-body-sm text-ink-primary">
          <input
            type="checkbox"
            checked={isPublished}
            onChange={(e) => setIsPublished(e.target.checked)}
            className="h-4 w-4 accent-ink-primary"
          />
          <span>Publier sur le site public</span>
        </label>

        <label className="inline-flex items-center gap-2 text-body-sm text-ink-primary">
          <input
            type="checkbox"
            checked={isFeatured}
            onChange={(e) => setIsFeatured(e.target.checked)}
            className="h-4 w-4 accent-ink-primary"
          />
          <span>Mettre en avant sur l’accueil</span>
        </label>
      </div>

      {error && (
        <div role="alert" className="rounded-subtle border border-red-300 bg-red-50 p-3 text-body-sm text-red-900">
          {error}
        </div>
      )}

      <div className="flex items-center gap-4">
        <Button type="submit" variant="primary" disabled={saving}>
          {saving ? 'Enregistrement...' : mode === 'edit' ? 'Enregistrer les modifications' : 'Créer le projet'}
        </Button>
        <Button type="button" variant="outline" onClick={() => router.push('/admin/projects')}>
          Annuler
        </Button>
      </div>
    </form>
  );
}
