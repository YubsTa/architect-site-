'use client';

import { useEffect, useState } from 'react';
import { Button, EditorialHeading, Text } from '@/components/ui';

const INPUT_CLASS =
  'mt-1.5 block w-full rounded-subtle border border-border-subtle bg-surface px-3.5 py-2.5 text-body-sm text-ink-primary focus:border-ink-primary focus:outline-none';

export default function AdminSettingsPage() {
  const [studioName, setStudioName] = useState('Architecture Studio');
  const [tagline, setTagline] = useState('De l’imagination à la réalité.');
  const [architectBio, setArchitectBio] = useState('');
  const [philosophy, setPhilosophy] = useState('');
  const [email, setEmail] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [location, setLocation] = useState('');
  const [instagramUrl, setInstagramUrl] = useState('');
  const [linkedinUrl, setLinkedinUrl] = useState('');
  const [seoTitle, setSeoTitle] = useState('');
  const [seoDescription, setSeoDescription] = useState('');
  const [saving, setSaving] = useState(false);
  const [savedMessage, setSavedMessage] = useState<string | null>(null);

  useEffect(() => {
    const load = async () => {
      const res = await fetch('/api/admin/settings');
      if (!res.ok) return;
      const { settings } = await res.json();
      if (!settings) return;
      setStudioName(settings.studio_name ?? 'Architecture Studio');
      setTagline(settings.tagline ?? '');
      setArchitectBio(settings.architect_bio ?? '');
      setPhilosophy(settings.philosophy ?? '');
      setEmail(settings.email ?? '');
      setWhatsapp(settings.whatsapp ?? '');
      setLocation(settings.location ?? '');
      setInstagramUrl(settings.instagram_url ?? '');
      setLinkedinUrl(settings.linkedin_url ?? '');
      setSeoTitle(settings.seo_title ?? '');
      setSeoDescription(settings.seo_description ?? '');
    };
    void load();
  }, []);

  const handleSave = async (event: React.FormEvent) => {
    event.preventDefault();
    setSaving(true);
    setSavedMessage(null);

    const res = await fetch('/api/admin/settings', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        studioName,
        tagline,
        architectBio,
        philosophy,
        email,
        whatsapp,
        location,
        instagramUrl,
        linkedinUrl,
        seoTitle,
        seoDescription,
      }),
    });

    setSaving(false);
    setSavedMessage(
      res.ok ? 'Paramètres enregistrés.' : 'Erreur lors de la sauvegarde.'
    );
  };

  return (
    <div className="space-y-8">
      <div>
        <EditorialHeading as="h1" scale="display-md">
          Paramètres du site & SEO
        </EditorialHeading>
        <Text size="sm" tone="secondary" className="mt-1">
          Configurez le nom commercial, les coordonnées publiques, la biographie et les métadonnées SEO.
        </Text>
      </div>

      <form onSubmit={handleSave} className="max-w-3xl space-y-6">
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="studioName" className="block text-body-sm">
              Nom commercial du studio
            </label>
            <input
              id="studioName"
              required
              value={studioName}
              onChange={(e) => setStudioName(e.target.value)}
              className={INPUT_CLASS}
            />
          </div>
          <div>
            <label htmlFor="tagline" className="block text-body-sm">
              Signature
            </label>
            <input
              id="tagline"
              required
              value={tagline}
              onChange={(e) => setTagline(e.target.value)}
              className={INPUT_CLASS}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
          <div>
            <label htmlFor="email" className="block text-body-sm">
              Email public
            </label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className={INPUT_CLASS}
            />
          </div>
          <div>
            <label htmlFor="whatsapp" className="block text-body-sm">
              Numéro WhatsApp
            </label>
            <input
              id="whatsapp"
              placeholder="+213..."
              value={whatsapp}
              onChange={(e) => setWhatsapp(e.target.value)}
              className={INPUT_CLASS}
            />
          </div>
          <div>
            <label htmlFor="location" className="block text-body-sm">
              Ville / Adresse
            </label>
            <input
              id="location"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className={INPUT_CLASS}
            />
          </div>
        </div>

        <div>
          <label htmlFor="architectBio" className="block text-body-sm">
            Biographie vérifiée de l’architecte
          </label>
          <textarea
            id="architectBio"
            rows={4}
            value={architectBio}
            onChange={(e) => setArchitectBio(e.target.value)}
            className={INPUT_CLASS}
          />
        </div>

        <div>
          <label htmlFor="philosophy" className="block text-body-sm">
            Philosophie du studio
          </label>
          <textarea
            id="philosophy"
            rows={3}
            value={philosophy}
            onChange={(e) => setPhilosophy(e.target.value)}
            className={INPUT_CLASS}
          />
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="instagramUrl" className="block text-body-sm">
              Instagram URL
            </label>
            <input
              id="instagramUrl"
              type="url"
              value={instagramUrl}
              onChange={(e) => setInstagramUrl(e.target.value)}
              className={INPUT_CLASS}
            />
          </div>
          <div>
            <label htmlFor="linkedinUrl" className="block text-body-sm">
              LinkedIn URL
            </label>
            <input
              id="linkedinUrl"
              type="url"
              value={linkedinUrl}
              onChange={(e) => setLinkedinUrl(e.target.value)}
              className={INPUT_CLASS}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 border-t border-border-subtle pt-6 sm:grid-cols-2">
          <div>
            <label htmlFor="seoTitle" className="block text-body-sm">
              Titre SEO par défaut
            </label>
            <input
              id="seoTitle"
              value={seoTitle}
              onChange={(e) => setSeoTitle(e.target.value)}
              className={INPUT_CLASS}
            />
          </div>
          <div>
            <label htmlFor="seoDescription" className="block text-body-sm">
              Meta description SEO
            </label>
            <input
              id="seoDescription"
              value={seoDescription}
              onChange={(e) => setSeoDescription(e.target.value)}
              className={INPUT_CLASS}
            />
          </div>
        </div>

        {savedMessage && (
          <p role="status" className="text-body-sm text-ink-primary">
            {savedMessage}
          </p>
        )}

        <Button type="submit" variant="primary" disabled={saving}>
          {saving ? 'Enregistrement...' : 'Enregistrer les paramètres'}
        </Button>
      </form>
    </div>
  );
}
