'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/lib/auth-context';
import ThemeToggle from '@/components/ThemeToggle';

export default function RegisterPage() {
  const { register } = useAuth();
  const router = useRouter();
  const [pseudo, setPseudo] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (pseudo.trim().length < 2) {
      setError('Le pseudo doit contenir au moins 2 caractères.');
      return;
    }
    if (password.length < 6) {
      setError('Le mot de passe doit contenir au moins 6 caractères.');
      return;
    }

    setLoading(true);
    try {
      await register(email, password, pseudo.trim());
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
          <h2 className="text-xl font-bold mb-4">Créer un compte</h2>

          <form onSubmit={handleSubmit} className="flex flex-col gap-3">
            <div>
              <label className="text-sm font-medium">Pseudo</label>
              <input
                type="text"
                required
                className="input mt-1"
                value={pseudo}
                onChange={(e) => setPseudo(e.target.value)}
                placeholder="Ton pseudo"
                maxLength={24}
              />
            </div>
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
                placeholder="Au moins 6 caractères"
              />
            </div>

            {error && <p className="text-red-500 text-sm">{error}</p>}

            <button type="submit" disabled={loading} className="btn-primary mt-2">
              {loading ? 'Création…' : 'Créer mon compte'}
            </button>
          </form>

          <p className="text-sm muted mt-4 text-center">
            Déjà inscrit ?{' '}
            <Link href="/login" className="text-pitchLight font-semibold underline">
              Connecte-toi
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

function translateError(code?: string): string {
  switch (code) {
    case 'auth/email-already-in-use':
      return 'Cet email est déjà utilisé.';
    case 'auth/invalid-email':
      return 'Email invalide.';
    case 'auth/weak-password':
      return 'Mot de passe trop faible (6 caractères minimum).';
    default:
      return 'Une erreur est survenue. Réessaie.';
  }
}
