'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  FolderKanban,
  LayoutDashboard,
  LogOut,
  MessageSquareQuote,
  Inbox,
  Settings,
  Wrench,
  ExternalLink,
} from 'lucide-react';
import { createSupabaseBrowserClient } from '@/lib/supabase/client';
import { cn } from '@/lib/utils/cn';

const ADMIN_NAV = [
  { href: '/admin/dashboard', label: 'Tableau de bord', icon: LayoutDashboard },
  { href: '/admin/projects', label: 'Projets', icon: FolderKanban },
  { href: '/admin/services', label: 'Services', icon: Wrench },
  { href: '/admin/testimonials', label: 'Témoignages', icon: MessageSquareQuote },
  { href: '/admin/inquiries', label: 'Demandes', icon: Inbox },
  { href: '/admin/settings', label: 'Paramètres & SEO', icon: Settings },
];

export function AdminShell({
  adminEmail,
  children,
}: {
  adminEmail: string;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();

  const handleSignOut = async () => {
    const supabase = createSupabaseBrowserClient();
    if (supabase) {
      await supabase.auth.signOut();
    }
    router.push('/admin/login');
    router.refresh();
  };

  return (
    <div className="min-h-screen bg-canvas md:flex">
      <aside className="border-b border-border-subtle bg-surface md:w-64 md:shrink-0 md:border-b-0 md:border-r">
        <div className="flex h-full flex-col justify-between p-6">
          <div>
            <Link
              href="/admin/dashboard"
              className="font-serif text-xl text-ink-primary"
            >
              Studio CMS
            </Link>
            <p className="mt-1 truncate font-sans text-caption text-ink-secondary">
              {adminEmail}
            </p>

            <nav aria-label="Administration" className="mt-8 space-y-1">
              {ADMIN_NAV.map((item) => {
                const Icon = item.icon;
                const active =
                  pathname === item.href || pathname?.startsWith(`${item.href}/`);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-current={active ? 'page' : undefined}
                    className={cn(
                      'flex items-center gap-3 rounded-subtle px-3 py-2.5 font-sans text-body-sm transition-colors',
                      active
                        ? 'bg-ink-primary text-surface'
                        : 'text-ink-secondary hover:bg-canvas hover:text-ink-primary'
                    )}
                  >
                    <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{item.label}</span>
                  </Link>
                );
              })}
            </nav>
          </div>

          <div className="mt-8 space-y-2 border-t border-border-subtle pt-4">
            <Link
              href="/fr"
              className="flex items-center gap-2 rounded-subtle px-3 py-2 font-sans text-body-sm text-ink-secondary transition-colors hover:bg-canvas hover:text-ink-primary"
            >
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
              <span>Voir le site public</span>
            </Link>
            <button
              type="button"
              onClick={handleSignOut}
              className="flex w-full items-center gap-2 rounded-subtle px-3 py-2 font-sans text-body-sm text-ink-secondary transition-colors hover:bg-canvas hover:text-ink-primary"
            >
              <LogOut className="h-4 w-4" aria-hidden="true" />
              <span>Déconnexion</span>
            </button>
          </div>
        </div>
      </aside>

      <main className="flex-1 p-6 md:p-10">{children}</main>
    </div>
  );
}
