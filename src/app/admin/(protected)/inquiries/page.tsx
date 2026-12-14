'use client';

import { useEffect, useState } from 'react';
import { Button, EditorialHeading, Text } from '@/components/ui';
import type { InquiryStatus } from '@/types/studio';

interface AdminInquiryRow {
  id: string;
  full_name: string;
  email: string;
  phone: string | null;
  location: string;
  project_type: string;
  description: string;
  budget: string | null;
  area_sqm: string | null;
  timeline: string | null;
  status: InquiryStatus;
  internal_notes: string | null;
  created_at: string;
}

const STATUS_OPTIONS: Array<{ value: InquiryStatus; label: string }> = [
  { value: 'new', label: 'Nouvelle' },
  { value: 'to_contact', label: 'À contacter' },
  { value: 'in_discussion', label: 'En discussion' },
  { value: 'quote_sent', label: 'Devis envoyé' },
  { value: 'accepted', label: 'Acceptée' },
  { value: 'declined', label: 'Refusée' },
  { value: 'archived', label: 'Archivée' },
];

export default function AdminInquiriesPage() {
  const [inquiries, setInquiries] = useState<AdminInquiryRow[]>([]);
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [notesDraft, setNotesDraft] = useState<Record<string, string>>({});

  const loadInquiries = async (status: string) => {
    const res = await fetch(`/api/admin/inquiries?status=${encodeURIComponent(status)}`);
    if (res.ok) {
      const data = await res.json();
      setInquiries(data.inquiries ?? []);
    }
  };

  useEffect(() => {
    void loadInquiries(filterStatus);
  }, [filterStatus]);

  const updateInquiry = async (
    id: string,
    status: InquiryStatus,
    internalNotes: string | null
  ) => {
    await fetch('/api/admin/inquiries', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id, status, internalNotes }),
    });
    void loadInquiries(filterStatus);
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <EditorialHeading as="h1" scale="display-md">
            Demandes de projets
          </EditorialHeading>
          <Text size="sm" tone="secondary" className="mt-1">
            Suivez les demandes clients, mettez à jour les statuts et ajoutez des notes internes.
          </Text>
        </div>

        <select
          aria-label="Filtrer par statut"
          value={filterStatus}
          onChange={(e) => setFilterStatus(e.target.value)}
          className="rounded-subtle border border-border-subtle bg-surface px-3.5 py-2 text-body-sm"
        >
          <option value="all">Tous les statuts</option>
          {STATUS_OPTIONS.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      </div>

      <div className="space-y-5">
        {inquiries.length === 0 ? (
          <div className="rounded-subtle border border-border-subtle bg-surface p-8 text-body-sm text-ink-secondary">
            Aucune demande trouvée pour ce filtre.
          </div>
        ) : (
          inquiries.map((inq) => {
            const notesValue = notesDraft[inq.id] ?? inq.internal_notes ?? '';
            const whatsappDigits = inq.phone
              ? inq.phone.replace(/[^\d+]/g, '').replace(/^\+/, '')
              : null;

            return (
              <div
                key={inq.id}
                className="rounded-subtle border border-border-subtle bg-surface p-6 space-y-4"
              >
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <h2 className="font-serif text-xl text-ink-primary">{inq.full_name}</h2>
                    <Text size="sm" tone="secondary">
                      {inq.project_type} · {inq.location}
                    </Text>
                    <div className="mt-2 flex flex-wrap gap-4 text-caption">
                      <a href={`mailto:${inq.email}`} className="text-ink-primary underline">
                        {inq.email}
                      </a>
                      {whatsappDigits && (
                        <a
                          href={`https://wa.me/${whatsappDigits}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-ink-primary underline"
                        >
                          WhatsApp ({inq.phone})
                        </a>
                      )}
                    </div>
                  </div>

                  <select
                    aria-label="Statut de la demande"
                    value={inq.status}
                    onChange={(e) =>
                      updateInquiry(inq.id, e.target.value as InquiryStatus, notesValue)
                    }
                    className="rounded-subtle border border-border-subtle bg-canvas px-3 py-1.5 text-body-sm"
                  >
                    {STATUS_OPTIONS.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>

                <Text size="sm" tone="primary">
                  {inq.description}
                </Text>

                {(inq.budget || inq.area_sqm || inq.timeline) && (
                  <div className="flex flex-wrap gap-6 text-caption text-ink-secondary">
                    {inq.budget && <span>Budget : {inq.budget}</span>}
                    {inq.area_sqm && <span>Surface : {inq.area_sqm} m²</span>}
                    {inq.timeline && <span>Délai : {inq.timeline}</span>}
                  </div>
                )}

                <div className="flex flex-col gap-2 border-t border-border-subtle pt-4 sm:flex-row">
                  <input
                    placeholder="Notes internes (privées)..."
                    value={notesValue}
                    onChange={(e) =>
                      setNotesDraft((prev) => ({ ...prev, [inq.id]: e.target.value }))
                    }
                    className="flex-1 rounded-subtle border border-border-subtle bg-canvas px-3 py-2 text-body-sm"
                  />
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => updateInquiry(inq.id, inq.status, notesValue)}
                  >
                    Enregistrer la note
                  </Button>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
