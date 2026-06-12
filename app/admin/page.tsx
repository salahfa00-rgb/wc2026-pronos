'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import ProtectedLayout from '@/components/ProtectedLayout';
import { useAuth } from '@/lib/auth-context';
import { matches, STAGES } from '@/lib/matches';
import { getAllOfficialResults, setOfficialResult } from '@/lib/data';
import Flag from '@/components/Flag';

const ADMIN_EMAILS = ['[email protected]'];

export default function AdminPage() {
  const { user, loading } = useAuth();
  const router = useRouter();
  const [results, setResults] = useState<Record<string, { scoreA: number; scoreB: number }>>({});
  const [edits, setEdits] = useState<Record<string, { a: string; b: string }>>({});
  const [saving, setSaving] = useState<string | null>(null);
  const [stageFilter, setStageFilter] = useState<string>('Phase de groupes');

  useEffect(() => {
    if (!loading && (!user?.email || !ADMIN_EMAILS.includes(user.email))) {
      router.replace('/dashboard');
    }
  }, [user, loading, router]);

  useEffect(() => {
    getAllOfficialResults().then(setResults);
  }, []);

  if (loading || !user?.email || !ADMIN_EMAILS.includes(user.email)) {
    return (
      <ProtectedLayout>
        <p className="muted">Chargement…</p>
      </ProtectedLayout>
    );
  }

  const handleSave = async (matchId: string) => {
    const edit = edits[matchId];
    if (!edit) return;
    const a = parseInt(edit.a, 10);
    const b = parseInt(edit.b, 10);
    if (isNaN(a) || isNaN(b) || a < 0 || b < 0) return;
    setSaving(matchId);
    await setOfficialResult(matchId, a, b);
    setResults((prev) => ({ ...prev, [matchId]: { scoreA: a, scoreB: b } }));
    setSaving(null);
  };

  const filteredMatches = matches.filter((m) => stageFilter === 'Tous' || m.stage === stageFilter);

  return (
    <ProtectedLayout>
      <h1 className="text-2xl font-extrabold mb-1">⚙️ Administration</h1>
      <p className="muted text-sm mb-4">
        Saisis les résultats officiels. Le classement de tous les groupes se met à jour automatiquement.
      </p>

      <div className="mb-4">
        <select className="input !w-auto" value={stageFilter} onChange={(e) => setStageFilter(e.target.value)}>
          <option value="Tous">Toutes les phases</option>
          {STAGES.map((s) => (
            <option key={s} value={s}>{s}</option>
          ))}
        </select>
      </div>

      <div className="flex flex-col gap-2">
        {filteredMatches.map((m) => {
          const current = results[m.id];
          const edit = edits[m.id] || { a: current?.scoreA?.toString() ?? '', b: current?.scoreB?.toString() ?? '' };
          return (
            <div key={m.id} className="card p-3 flex items-center gap-3 flex-wrap">
              <span className="text-xs muted w-24 shrink-0">{m.stage === 'Phase de groupes' ? `Gr. ${m.group}` : m.stage}</span>
              <div className="flex items-center gap-2 flex-1 min-w-[160px]">
                <Flag code={m.flagA} />
                <span className="font-medium truncate">{m.teamA}</span>
                <span className="muted">vs</span>
                <span className="font-medium truncate">{m.teamB}</span>
                <Flag code={m.flagB} />
              </div>
              <div className="flex items-center gap-2">
                <input
                  type="number"
                  min={0}
                  className="input score-input"
                  value={edit.a}
                  onChange={(e) => setEdits((prev) => ({ ...prev, [m.id]: { ...edit, a: e.target.value } }))}
                />
                <span>-</span>
                <input
                  type="number"
                  min={0}
                  className="input score-input"
                  value={edit.b}
                  onChange={(e) => setEdits((prev) => ({ ...prev, [m.id]: { ...edit, b: e.target.value } }))}
                />
              </div>
              <button
                onClick={() => handleSave(m.id)}
                disabled={saving === m.id || edit.a === '' || edit.b === ''}
                className="btn-primary text-sm"
              >
                {saving === m.id ? '…' : current ? '✓ Modifier' : 'Valider'}
              </button>
            </div>
          );
        })}
      </div>
    </ProtectedLayout>
  );
}
