'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/lib/auth-context';
import ThemeToggle from '@/components/ThemeToggle';

export default function LoginPage() {
  const { login } = useAuth();
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await login(email, password);
      router.push('/dashboard');
    } catch (err: any) {
      setError(translateError(err?.code));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <div className="pitch-pattern py-10 text-white text-center relative">
        <div className="absolute top-3 right-3">
          <ThemeToggle />
        </div>
        <h1 className="text-3xl font-extrabold">⚽ Pronos 2026</h1>
        <p className="text-white/80 mt-1 text-sm">Coupe du Monde 2026 — entre amis</p>
      </div>

      <div className="flex-1 flex items-center justify-center px-4 -mt-8">
        <div className="card p-6 w-full max-w-sm">
          <h2 className="text-xl font-bold mb-4">Connexion</h2>

          <form onSubmit={handleSubmit} className="flex flex-col gap-3">
            <div>
              <label className="text-sm font-medium">Email</label>
              <input
                type="email"
                required
                className="input mt-1"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="toi@email.com"
              />
            </div>
            <div>
              <label className="text-sm font-medium">Mot de passe</label>
              <input
                type="password"
                required
                className="input mt-1"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
              />
            </div>

            {error && <p className="text-red-500 text-sm">{error}</p>}

            <button type="submit" disabled={loading} className="btn-primary mt-2">
              {loading ? 'Connexion…' : 'Se connecter'}
            </button>
          </form>

          <p className="text-sm muted mt-4 text-center">
            Pas encore de compte ?{' '}
            <Link href="/register" className="text-pitchLight font-semibold underline">
              Inscris-toi
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

function translateError(code?: string): string {
  switch (code) {
    case 'auth/invalid-email':
      return 'Email invalide.';
    case 'auth/user-not-found':
    case 'auth/invalid-credential':
    case 'auth/wrong-password':
      return 'Email ou mot de passe incorrect.';
    case 'auth/too-many-requests':
      return 'Trop de tentatives. Réessaie plus tard.';
    default:
      return 'Une erreur est survenue. Réessaie.';
  }
}
