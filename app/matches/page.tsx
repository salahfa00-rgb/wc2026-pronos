'use client';

import { useState, useEffect } from 'react';
import ProtectedLayout from '@/components/ProtectedLayout';
import { matches, STAGES } from '@/lib/matches';
import { getAllOfficialResults } from '@/lib/data';
import MatchCard from '@/components/MatchCard';

export default function MatchesPage() {
  const [stageFilter, setStageFilter] = useState<string>('Phase de groupes');
  const [groupFilter, setGroupFilter] = useState<string>('Tous');
  const [results, setResults] = useState<Record<string, { scoreA: number; scoreB: number }>>({});

  useEffect(() => {
    getAllOfficialResults().then(setResults);
  }, []);

  const filteredMatches = matches.filter((m) => {
    if (stageFilter !== 'Tous' && m.stage !== stageFilter) return false;
    if (stageFilter === 'Phase de groupes' && groupFilter !== 'Tous' && m.group !== groupFilter) return false;
    return true;
  });

  const groupOptions = ['Tous', ...Array.from(new Set(matches.filter((m) => m.stage === 'Phase de groupes').map((m) => m.group))).sort()];

  return (
    <ProtectedLayout>
      <h1 className="text-2xl font-extrabold mb-1">Calendrier — Coupe du Monde 2026</h1>
      <p className="muted text-sm mb-4">Canada · Mexique · États-Unis — 11 juin au 19 juillet 2026</p>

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
          <MatchCard key={match.id} match={match} officialResult={results[match.id]} readOnly />
        ))}
      </div>
    </ProtectedLayout>
  );
}
