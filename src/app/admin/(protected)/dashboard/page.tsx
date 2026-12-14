import Link from 'next/link';
import { getAdminDashboardData } from '@/lib/supabase/queries';
import { ButtonLink, EditorialHeading, Text } from '@/components/ui';

export const dynamic = 'force-dynamic';

export default async function AdminDashboardPage() {
  const { stats, recentInquiries } = await getAdminDashboardData();

  const statCards = [
    { label: 'Projets publiés', value: stats.publishedProjects },
    { label: 'Projets en brouillon', value: stats.draftProjects },
    { label: 'Demandes reçues', value: stats.totalInquiries },
    { label: 'Nouvelles demandes', value: stats.newInquiries },
  ];

  return (
    <div className="space-y-10">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <EditorialHeading as="h1" scale="display-md">
            Tableau de bord
          </EditorialHeading>
          <Text size="sm" tone="secondary" className="mt-1">
            Statistiques calculées en temps réel depuis Supabase.
          </Text>
        </div>
        <ButtonLink href="/admin/projects/new" variant="primary" size="sm">
          Nouveau projet
        </ButtonLink>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {statCards.map((card) => (
          <div
            key={card.label}
            className="rounded-subtle border border-border-subtle bg-surface p-6"
          >
            <Text size="caption" tone="secondary">
              {card.label}
            </Text>
            <p className="mt-2 font-serif text-4xl text-ink-primary">{card.value}</p>
          </div>
        ))}
      </div>

      <div className="rounded-subtle border border-border-subtle bg-surface p-6">
        <div className="flex items-center justify-between gap-4">
          <h2 className="font-serif text-xl text-ink-primary">Dernières demandes</h2>
          <Link
            href="/admin/inquiries"
            className="font-sans text-body-sm text-ink-secondary hover:text-ink-primary"
          >
            Tout voir
          </Link>
        </div>

        {recentInquiries.length === 0 ? (
          <Text size="sm" tone="secondary" className="mt-6">
            Aucune demande enregistrée pour le moment.
          </Text>
        ) : (
          <div className="mt-6 overflow-x-auto">
            <table className="w-full text-left font-sans text-body-sm">
              <thead className="border-b border-border-subtle text-caption text-ink-secondary">
                <tr>
                  <th className="pb-3 pr-4 font-medium">Client</th>
                  <th className="pb-3 pr-4 font-medium">Projet</th>
                  <th className="pb-3 pr-4 font-medium">Localisation</th>
                  <th className="pb-3 font-medium">Statut</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border-subtle">
                {recentInquiries.map((inq) => (
                  <tr key={inq.id}>
                    <td className="py-3 pr-4 text-ink-primary">{inq.fullName}</td>
                    <td className="py-3 pr-4 text-ink-secondary">{inq.projectType}</td>
                    <td className="py-3 pr-4 text-ink-secondary">{inq.location}</td>
                    <td className="py-3 text-ink-primary">{inq.status}</td>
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
