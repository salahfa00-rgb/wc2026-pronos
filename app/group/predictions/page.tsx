'use client';

import { useEffect, useState, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import ProtectedLayout from '@/components/ProtectedLayout';
import { useAuth } from '@/lib/auth-context';
import { Group, Prediction, Match } from '@/types';
import { getGroup, getUserPredictions, savePrediction, getAllOfficialResults } from '@/lib/data';
import { matches, STAGES } from '@/lib/matches';
import MatchCard from '@/components/MatchCard';

export default function PredictionsPage() {
  return (
    <Suspense fallback={<ProtectedLayout><p className="muted">Chargement…</p></ProtectedLayout>}>
      <PredictionsPageInner />
    </Suspense>
  );
}

function PredictionsPageInner() {
  const searchParams = useSearchParams();
  const id = searchParams.get('id') || '';
  const router = useRouter();
  const { user } = useAuth();
  const [group, setGroup] = useState<Group | null>(null);
  const [predictions, setPredictions] = useState<Record<string, Prediction>>({});
  const [results, setResults] = useState<Record<string, { scoreA: number; scoreB: number }>>({});
  const [loading, setLoading] = useState(true);
  const [stageFilter, setStageFilter] = useState<string>('Phase de groupes');
  const [groupFilter, setGroupFilter] = useState<string>('Tous');

  useEffect(() => {
    const load = async () => {
      if (!user || !id) return;
      setLoading(true);
      const g = await getGroup(id);
      if (!g) {
        router.push('/dashboard');
        return;
      }
      setGroup(g);
      const [preds, res] = await Promise.all([
        getUserPredictions(g.id, user.uid),
        getAllOfficialResults(),
      ]);
      setPredictions(preds);
      setResults(res);
      setLoading(false);
    };
    load();
  }, [id, user, router]);

  const handleSave = async (matchId: string, scoreA: number, scoreB: number) => {
    if (!group || !user) return;
    await savePrediction(group.id, user.uid, matchId, scoreA, scoreB);
    setPredictions((prev) => ({
      ...prev,
      [matchId]: {
        id: `${user.uid}_${matchId}`,
        uid: user.uid,
        groupId: group.id,
        matchId,
        scoreA,
        scoreB,
        updatedAt: Date.now(),
      },
    }));
  };

  const filteredMatches = matches.filter((m) => {
    if (stageFilter !== 'Tous' && m.stage !== stageFilter) return false;
    if (stageFilter === 'Phase de groupes' && groupFilter !== 'Tous' && m.group !== groupFilter) return false;
    return true;
  });

  const groupOptions = ['Tous', ...Array.from(new Set(matches.filter((m) => m.stage === 'Phase de groupes').map((m) => m.group))).sort()];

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
        <h1 className="text-2xl font-extrabold">Mes pronostics</h1>
        <Link href={`/group?id=${group.id}`} className="btn-secondary text-sm">← {group.name}</Link>
      </div>
      <p className="muted text-sm mb-4">
        Saisis un score pour chaque match. Modifiable jusqu'au coup d'envoi.
      </p>

      <div className="flex flex-wrap gap-2 mb-4">
        <select className="input !w-auto" value={stageFilter} onChange={(e) => setStageFilter(e.target.value)}>
          <option value="Tous">Toutes les phases</option>
          {STAGES.map((s) => (
            <option key={s} value={s}>{s}</option>
          ))}
        </select>
        {stageFilter === 'Phase de groupes' && (
          <select className="input !w-auto" value={groupFilter} onChange={(e) => setGroupFilter(e.target.value)}>
            {groupOptions.map((g) => (
              <option key={g} value={g}>{g === 'Tous' ? 'Tous les groupes' : `Groupe ${g}`}</option>
            ))}
          </select>
        )}
      </div>

      <div className="flex flex-col gap-3">
        {filteredMatches.map((match) => (
          <MatchCard
            key={match.id}
            match={match}
            prediction={predictions[match.id]}
            officialResult={results[match.id]}
            onSave={(a, b) => handleSave(match.id, a, b)}
          />
        ))}
      </div>
    </ProtectedLayout>
  );
}
