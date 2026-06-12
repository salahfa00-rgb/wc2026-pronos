'use client';

import { useState, useEffect } from 'react';
import { doc, updateDoc } from 'firebase/firestore';
import { updateProfile } from 'firebase/auth';
import ProtectedLayout from '@/components/ProtectedLayout';
import { useAuth } from '@/lib/auth-context';
import { db } from '@/lib/firebase';

// Liste blanche d'admins par email — ajoute ton email ici pour accéder à /admin
const ADMIN_EMAILS = ['[email protected]'];

export default function ProfilePage() {
  const { user, profile, refreshProfile } = useAuth();
  const [pseudo, setPseudo] = useState('');
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (profile) setPseudo(profile.pseudo);
  }, [profile]);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || pseudo.trim().length < 2) {
      setError('Le pseudo doit contenir au moins 2 caractères.');
      return;
    }
    setSaving(true);
    setError('');
    try {
      await updateDoc(doc(db, 'users', user.uid), { pseudo: pseudo.trim() });
      await updateProfile(user, { displayName: pseudo.trim() });
      await refreshProfile();
      setSaved(true);
      setTimeout(() => setSaved(false), 1500);
    } catch {
      setError('Une erreur est survenue. Réessaie.');
    } finally {
      setSaving(false);
    }
  };

  const isAdmin = user?.email && ADMIN_EMAILS.includes(user.email);

  return (
    <ProtectedLayout>
      <h1 className="text-2xl font-extrabold mb-4">Mon profil</h1>

      <div className="card p-4 max-w-md flex flex-col gap-3">
        <div>
          <label className="text-sm font-medium muted">Email</label>
          <p className="font-semibold">{user?.email}</p>
        </div>

        <form onSubmit={handleSave} className="flex flex-col gap-2">
          <label className="text-sm font-medium">Pseudo</label>
          <input
            className="input"
            value={pseudo}
            onChange={(e) => setPseudo(e.target.value)}
            maxLength={24}
          />
          {error && <p className="text-red-500 text-sm">{error}</p>}
          <button type="submit" disabled={saving} className="btn-primary self-start">
            {saving ? 'Enregistrement…' : saved ? '✓ Enregistré' : 'Enregistrer'}
          </button>
        </form>
      </div>

      {isAdmin && (
        <div className="mt-6">
          <a href="/admin" className="btn-secondary text-sm">⚙️ Accès administration</a>
        </div>
      )}

      <p className="text-xs muted mt-6">
        Pour devenir administrateur (gestion des résultats officiels), ajoute ton email dans
        la constante <code>ADMIN_EMAILS</code> du fichier <code>app/profile/page.tsx</code>.
      </p>
    </ProtectedLayout>
  );
}
