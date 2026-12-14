'use client';

import { useEffect, useState } from 'react';
import { Badge, Button, EditorialHeading, Text } from '@/components/ui';

interface AdminTestimonialRow {
  id: string;
  author_name: string;
  project_reference: string | null;
  quote: string;
  is_published: boolean;
}

export default function AdminTestimonialsPage() {
  const [items, setItems] = useState<AdminTestimonialRow[]>([]);
  const [authorName, setAuthorName] = useState('');
  const [projectReference, setProjectReference] = useState('');
  const [quote, setQuote] = useState('');
  const [saving, setSaving] = useState(false);

  const loadItems = async () => {
    const res = await fetch('/api/admin/testimonials');
    if (res.ok) {
      const data = await res.json();
      setItems(data.testimonials ?? []);
    }
  };

  useEffect(() => {
    void loadItems();
  }, []);

  const createItem = async (event: React.FormEvent) => {
    event.preventDefault();
    setSaving(true);
    await fetch('/api/admin/testimonials', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        authorName,
        projectReference: projectReference || null,
        quote,
        isPublished: true,
      }),
    });
    setAuthorName('');
    setProjectReference('');
    setQuote('');
    setSaving(false);
    void loadItems();
  };

  const togglePublish = async (item: AdminTestimonialRow) => {
    await fetch('/api/admin/testimonials', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id: item.id, isPublished: !item.is_published }),
    });
    void loadItems();
  };

  const deleteItem = async (id: string) => {
    await fetch(`/api/admin/testimonials?id=${encodeURIComponent(id)}`, {
      method: 'DELETE',
    });
    void loadItems();
  };

  return (
    <div className="space-y-10">
      <div>
        <EditorialHeading as="h1" scale="display-md">
          Témoignages
        </EditorialHeading>
        <Text size="sm" tone="secondary" className="mt-1">
          Ajoutez uniquement des témoignages authentiques et autorisés par vos clients.
        </Text>
      </div>

      <form
        onSubmit={createItem}
        className="max-w-2xl space-y-4 rounded-subtle border border-border-subtle bg-surface p-6"
      >
        <h2 className="font-serif text-xl text-ink-primary">Ajouter un témoignage</h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <input
            required
            placeholder="Nom du client"
            value={authorName}
            onChange={(e) => setAuthorName(e.target.value)}
            className="rounded-subtle border border-border-subtle bg-canvas px-3 py-2 text-body-sm"
          />
          <input
            placeholder="Référence projet (facultatif)"
            value={projectReference}
            onChange={(e) => setProjectReference(e.target.value)}
            className="rounded-subtle border border-border-subtle bg-canvas px-3 py-2 text-body-sm"
          />
        </div>
        <textarea
          required
          rows={3}
          placeholder="Citation vérifiée du client..."
          value={quote}
          onChange={(e) => setQuote(e.target.value)}
          className="block w-full rounded-subtle border border-border-subtle bg-canvas px-3 py-2 text-body-sm"
        />
        <Button type="submit" variant="primary" size="sm" disabled={saving}>
          {saving ? 'Ajout...' : 'Ajouter'}
        </Button>
      </form>

      <div className="divide-y divide-border-subtle rounded-subtle border border-border-subtle bg-surface">
        {items.length === 0 ? (
          <div className="p-6 text-body-sm text-ink-secondary">
            Aucun témoignage publié. La section reste automatiquement masquée sur le site public.
          </div>
        ) : (
          items.map((item) => (
            <div key={item.id} className="flex flex-wrap items-start justify-between gap-4 p-5">
              <div className="max-w-xl">
                <div className="flex items-center gap-2">
                  <span className="font-medium text-ink-primary">{item.author_name}</span>
                  <Badge tone={item.is_published ? 'accent' : 'neutral'}>
                    {item.is_published ? 'Publié' : 'Masqué'}
                  </Badge>
                </div>
                <Text size="sm" tone="secondary" className="mt-2">
                  “{item.quote}”
                </Text>
              </div>
              <div className="flex items-center gap-3">
                <Button variant="outline" size="sm" onClick={() => togglePublish(item)}>
                  {item.is_published ? 'Masquer' : 'Publier'}
                </Button>
                <button
                  type="button"
                  onClick={() => deleteItem(item.id)}
                  className="text-body-sm text-red-700 hover:underline"
                >
                  Supprimer
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
