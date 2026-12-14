'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { createSupabaseBrowserClient } from '@/lib/supabase/client';
import { Button, EditorialHeading, Text } from '@/components/ui';

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleLogin = async (event: React.FormEvent) => {
    event.preventDefault();
    setLoading(true);
    setError(null);

    const supabase = createSupabaseBrowserClient();
    if (!supabase) {
      setError(
        'Supabase n’est pas encore configuré. Ajoutez NEXT_PUBLIC_SUPABASE_URL et NEXT_PUBLIC_SUPABASE_ANON_KEY dans .env.local.'
      );
      setLoading(false);
      return;
    }

    const { error: signInError } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (signInError) {
      setError('Identifiants invalides ou accès refusé.');
      setLoading(false);
      return;
    }

    router.push('/admin/dashboard');
    router.refresh();
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-canvas px-6 py-12">
      <div className="w-full max-w-md rounded-subtle border border-border-subtle bg-surface p-8 md:p-10">
        <Text size="caption" tone="secondary">
          Administration privée
        </Text>
        <EditorialHeading as="h1" scale="display-md" className="mt-2">
          Connexion
        </EditorialHeading>
        <Text size="sm" tone="secondary" className="mt-2">
          Accès réservé aux administrateurs autorisés du studio.
        </Text>

        <form onSubmit={handleLogin} className="mt-8 space-y-5">
          <div>
            <label htmlFor="admin-email" className="block text-body-sm text-ink-primary">
              Email
            </label>
            <input
              id="admin-email"
              type="email"
              required
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-1.5 block w-full rounded-subtle border border-border-subtle bg-canvas px-3.5 py-2.5 text-body-sm text-ink-primary focus:border-ink-primary focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="admin-password" className="block text-body-sm text-ink-primary">
              Mot de passe
            </label>
            <input
              id="admin-password"
              type="password"
              required
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="mt-1.5 block w-full rounded-subtle border border-border-subtle bg-canvas px-3.5 py-2.5 text-body-sm text-ink-primary focus:border-ink-primary focus:outline-none"
            />
          </div>

          {error && (
            <div
              role="alert"
              className="rounded-subtle border border-red-300 bg-red-50 px-3.5 py-2.5 text-body-sm text-red-900"
            >
              {error}
            </div>
          )}

          <Button type="submit" variant="primary" className="w-full" disabled={loading}>
            {loading ? 'Connexion...' : 'Se connecter'}
          </Button>
        </form>

        <div className="mt-6 border-t border-border-subtle pt-5 text-center">
          <Link
            href="/fr"
            className="font-sans text-caption text-ink-secondary hover:text-ink-primary"
          >
            Retour au site public
          </Link>
        </div>
      </div>
    </main>
  );
}
