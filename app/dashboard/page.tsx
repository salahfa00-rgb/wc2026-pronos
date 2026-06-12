'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import ProtectedLayout from '@/components/ProtectedLayout';
import { useAuth } from '@/lib/auth-context';
import { Group } from '@/types';
import { createGroup, getUserGroups, joinGroupByCode } from '@/lib/data';

export default function DashboardPage() {
  const { user, profile } = useAuth();
  const [groups, setGroups] = useState<Group[]>([]);
  const [loading, setLoading] = useState(true);

  const [showCreate, setShowCreate] = useState(false);
  const [showJoin, setShowJoin] = useState(false);
  const [groupName, setGroupName] = useState('');
  const [joinCode, setJoinCode] = useState('');
  const [actionLoading, setActionLoading] = useState(false);
  const [error, setError] = useState('');

  const load = async () => {
    if (!user) return;
    setLoading(true);
    const g = await getUserGroups(user.uid);
    setGroups(g.sort((a, b) => b.createdAt - a.createdAt));
    setLoading(false);
  };

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user]);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !profile || groupName.trim().length < 2) return;
    setActionLoading(true);
    setError('');
    try {
      await createGroup(groupName.trim(), user.uid, profile.pseudo);
      setGroupName('');
      setShowCreate(false);
      await load();
    } catch {
      setError('Impossible de créer le groupe. Réessaie.');
    } finally {
      setActionLoading(false);
    }
  };

  const handleJoin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !profile || joinCode.trim().length === 0) return;
    setActionLoading(true);
    setError('');
    try {
      const g = await joinGroupByCode(joinCode.trim(), user.uid, profile.pseudo);
      if (!g) {
        setError('Code invalide. Vérifie le code et réessaie.');
      } else {
        setJoinCode('');
        setShowJoin(false);
        await load();
      }
    } catch {
      setError('Une erreur est survenue. Réessaie.');
    } finally {
      setActionLoading(false);
    }
  };

  return (
    <ProtectedLayout>
      <div className="flex items-center justify-between mb-4">
        <h1 className="text-2xl font-extrabold">Mes groupes</h1>
        <div className="flex gap-2">
          <button onClick={() => { setShowJoin(true); setShowCreate(false); setError(''); }} className="btn-secondary text-sm">
            Rejoindre
          </button>
          <button onClick={() => { setShowCreate(true); setShowJoin(false); setError(''); }} className="btn-primary text-sm">
            + Créer
          </button>
        </div>
      </div>

      {showCreate && (
        <form onSubmit={handleCreate} className="card p-4 mb-4 flex flex-col gap-3">
          <label className="text-sm font-medium">Nom du groupe</label>
          <input
            className="input"
            value={groupName}
            onChange={(e) => setGroupName(e.target.value)}
            placeholder="Ex : Les Experts du Mondial"
            maxLength={40}
            autoFocus
          />
          {error && <p className="text-red-500 text-sm">{error}</p>}
          <div className="flex gap-2">
            <button type="submit" disabled={actionLoading} className="btn-primary text-sm">
              {actionLoading ? 'Création…' : 'Créer le groupe'}
            </button>
            <button type="button" onClick={() => setShowCreate(false)} className="btn-secondary text-sm">
              Annuler
            </button>
          </div>
        </form>
      )}

      {showJoin && (
        <form onSubmit={handleJoin} className="card p-4 mb-4 flex flex-col gap-3">
          <label className="text-sm font-medium">Code d'invitation</label>
          <input
            className="input uppercase tracking-widest font-mono"
            value={joinCode}
            onChange={(e) => setJoinCode(e.target.value.toUpperCase())}
            placeholder="EX : AB12CD"
            maxLength={6}
            autoFocus
          />
          {error && <p className="text-red-500 text-sm">{error}</p>}
          <div className="flex gap-2">
            <button type="submit" disabled={actionLoading} className="btn-primary text-sm">
              {actionLoading ? 'Connexion…' : 'Rejoindre'}
            </button>
            <button type="button" onClick={() => setShowJoin(false)} className="btn-secondary text-sm">
              Annuler
            </button>
          </div>
        </form>
      )}

      {loading ? (
        <p className="muted">Chargement des groupes…</p>
      ) : groups.length === 0 ? (
        <div className="card p-6 text-center">
          <p className="text-3xl mb-2">⚽</p>
          <p className="font-semibold mb-1">Aucun groupe pour le moment</p>
          <p className="muted text-sm">Crée un groupe ou rejoins-en un avec un code d'invitation.</p>
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 gap-3">
          {groups.map((g) => (
            <Link key={g.id} href={`/group?id=${g.id}`} className="card p-4 hover:shadow-md transition flex flex-col gap-2">
              <div className="flex items-center justify-between">
                <h3 className="font-bold text-lg">{g.name}</h3>
                <span className="badge badge-gold font-mono">{g.inviteCode}</span>
              </div>
              <p className="muted text-sm">{g.members.length} membre{g.members.length > 1 ? 's' : ''}</p>
            </Link>
          ))}
        </div>
      )}
    </ProtectedLayout>
  );
}
