'use client';

import { useEffect, useState } from 'react';
import { Button, EditorialHeading, Text } from '@/components/ui';

interface AdminServiceRow {
  id: string;
  title: string;
  slug: string;
  description: string;
  sort_order: number;
  is_published: boolean;
}

export default function AdminServicesPage() {
  const [services, setServices] = useState<AdminServiceRow[]>([]);
  const [title, setTitle] = useState('');
  const [slug, setSlug] = useState('');
  const [description, setDescription] = useState('');
  const [sortOrder, setSortOrder] = useState('1');
  const [saving, setSaving] = useState(false);

  const loadServices = async () => {
    const res = await fetch('/api/admin/services');
    if (res.ok) {
      const data = await res.json();
      setServices(data.services ?? []);
    }
  };

  useEffect(() => {
    void loadServices();
  }, []);

  const createService = async (event: React.FormEvent) => {
    event.preventDefault();
    setSaving(true);
    await fetch('/api/admin/services', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        title,
        slug,
        description,
        sortOrder: Number(sortOrder) || 0,
        isPublished: true,
      }),
    });
    setTitle('');
    setSlug('');
    setDescription('');
    setSaving(false);
    void loadServices();
  };

  const deleteService = async (id: string) => {
    await fetch(`/api/admin/services?id=${encodeURIComponent(id)}`, {
      method: 'DELETE',
    });
    void loadServices();
  };

  return (
    <div className="space-y-10">
      <div>
        <EditorialHeading as="h1" scale="display-md">
          Services
        </EditorialHeading>
        <Text size="sm" tone="secondary" className="mt-1">
          Gérez les prestations architecturales affichées sur le site public.
        </Text>
      </div>

      <form
        onSubmit={createService}
        className="max-w-2xl space-y-4 rounded-subtle border border-border-subtle bg-surface p-6"
      >
        <h2 className="font-serif text-xl text-ink-primary">Ajouter un service</h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <input
            required
            placeholder="Titre"
            value={title}
            onChange={(e) => {
              setTitle(e.target.value);
              setSlug(
                e.target.value
                  .toLowerCase()
                  .normalize('NFD')
                  .replace(/[\u0300-\u036f]/g, '')
                  .replace(/[^a-z0-9]+/g, '-')
                  .replace(/^-|-$/g, '')
              );
            }}
            className="rounded-subtle border border-border-subtle bg-canvas px-3 py-2 text-body-sm"
          />
          <input
            required
            placeholder="slug-url"
            value={slug}
            onChange={(e) => setSlug(e.target.value)}
            className="rounded-subtle border border-border-subtle bg-canvas px-3 py-2 text-body-sm"
          />
          <input
            type="number"
            placeholder="Ordre"
            value={sortOrder}
            onChange={(e) => setSortOrder(e.target.value)}
            className="rounded-subtle border border-border-subtle bg-canvas px-3 py-2 text-body-sm"
          />
        </div>
        <textarea
          required
          rows={3}
          placeholder="Description du service..."
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="block w-full rounded-subtle border border-border-subtle bg-canvas px-3 py-2 text-body-sm"
        />
        <Button type="submit" variant="primary" size="sm" disabled={saving}>
          {saving ? 'Ajout...' : 'Ajouter'}
        </Button>
      </form>

      <div className="divide-y divide-border-subtle rounded-subtle border border-border-subtle bg-surface">
        {services.length === 0 ? (
          <div className="p-6 text-body-sm text-ink-secondary">
            Aucun service enregistré.
          </div>
        ) : (
          services.map((service) => (
            <div key={service.id} className="flex items-start justify-between gap-4 p-5">
              <div>
                <div className="font-serif text-lg text-ink-primary">
                  {service.sort_order}. {service.title}
                </div>
                <Text size="sm" tone="secondary" className="mt-1">
                  {service.description}
                </Text>
              </div>
              <button
                type="button"
                onClick={() => deleteService(service.id)}
                className="text-body-sm text-red-700 hover:underline"
              >
                Supprimer
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
