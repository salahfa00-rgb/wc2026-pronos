'use client';

import { useEffect, useState, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import ProtectedLayout from '@/components/ProtectedLayout';
import { useAuth } from '@/lib/auth-context';
import { Group, LeaderboardEntry } from '@/types';
import { getGroup, computeLeaderboard, leaveGroup } from '@/lib/data';

export default function GroupPage() {
  return (
    <Suspense fallback={<ProtectedLayout><p className="muted">Chargement…</p></ProtectedLayout>}>
      <GroupPageInner />
    </Suspense>
  );
}

function GroupPageInner() {
  const searchParams = useSearchParams();
  const id = searchParams.get('id') || '';
  const router = useRouter();
  const { user } = useAuth();
  const [group, setGroup] = useState<Group | null>(null);
  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!id) {
      router.push('/dashboard');
      return;
    }
    const load = async () => {
      setLoading(true);
      const g = await getGroup(id);
      if (!g) {
        router.push('/dashboard');
        return;
      }
      setGroup(g);
      const lb = await computeLeaderboard(g);
      setLeaderboard(lb);
      setLoading(false);
    };
    load();
  }, [id, router]);

  const handleCopy = () => {
    if (!group) return;
    navigator.clipboard.writeText(group.inviteCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  const handleLeave = async () => {
    if (!group || !user) return;
    if (!confirm(`Quitter le groupe "${group.name}" ?`)) return;
    await leaveGroup(group.id, user.uid);
    router.push('/dashboard');
  };

  if (loading || !group) {
    return (
      <ProtectedLayout>
        <p className="muted">Chargement…</p>
      </ProtectedLayout>
    );
  }

  return (
    <ProtectedLayout>
      <div className="flex items-center justify-between mb-1">
        <h1 className="text-2xl font-extrabold">{group.name}</h1>
        <Link href="/dashboard" className="btn-secondary text-sm">← Mes groupes</Link>
      </div>

      <div className="card p-4 mb-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <p className="text-sm muted">Code d'invitation</p>
          <p className="text-2xl font-mono font-extrabold tracking-widest">{group.inviteCode}</p>
        </div>
        <div className="flex gap-2">
          <button onClick={handleCopy} className="btn-secondary text-sm">
            {copied ? '✓ Copié' : 'Copier le code'}
          </button>
          <Link href={`/group/predictions?id=${group.id}`} className="btn-primary text-sm">
            Mes pronostics
          </Link>
        </div>
      </div>

      <h2 className="font-bold text-lg mb-2">🏆 Classement</h2>
      <div className="card overflow-hidden mb-4">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left muted border-b" style={{ borderColor: 'var(--border)' }}>
              <th className="p-3 w-10">#</th>
              <th className="p-3">Joueur</th>
              <th className="p-3 text-center">Points</th>
              <th className="p-3 text-center">Scores exacts</th>
              <th className="p-3 text-center hidden sm:table-cell">Pronos joués</th>
            </tr>
          </thead>
          <tbody>
            {leaderboard.map((entry, i) => (
              <tr
                key={entry.uid}
                className="border-b last:border-0"
                style={{ borderColor: 'var(--border)' }}
              >
                <td className="p-3 font-bold">
                  {i === 0 ? '🥇' : i === 1 ? '🥈' : i === 2 ? '🥉' : i + 1}
                </td>
                <td className="p-3 font-semibold">
                  {entry.pseudo}
                  {entry.uid === user?.uid && <span className="muted font-normal"> (toi)</span>}
                </td>
                <td className="p-3 text-center font-bold text-lg">{entry.points}</td>
                <td className="p-3 text-center">{entry.exactScores}</td>
                <td className="p-3 text-center hidden sm:table-cell muted">{entry.predictionsCount}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2 className="font-bold text-lg mb-2">👥 Membres ({group.members.length})</h2>
      <div className="card p-4 mb-4 flex flex-wrap gap-2">
        {group.members.map((uid) => (
          <span key={uid} className="badge badge-gold">
            {group.memberPseudos[uid] || 'Joueur'}
            {uid === group.ownerUid && ' 👑'}
          </span>
        ))}
      </div>

      {group.ownerUid !== user?.uid && (
        <button onClick={handleLeave} className="btn-secondary text-sm text-red-500 !border-red-300">
          Quitter le groupe
        </button>
      )}

      <div className="text-xs muted mt-6 space-y-1">
        <p>💡 Système de points : 3 pts pour un score exact, 1 pt pour le bon résultat (victoire/nul), 0 sinon.</p>
        <p>Le classement se met à jour automatiquement dès que l'administrateur saisit les résultats officiels.</p>
      </div>
    </ProtectedLayout>
  );
}
