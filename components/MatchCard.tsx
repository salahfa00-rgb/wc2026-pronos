'use client';

import { useState, useEffect } from 'react';
import { Match, Prediction } from '@/types';
import Flag from '@/components/Flag';
import ScoreInput from '@/components/ScoreInput';
import { isMatchLocked } from '@/lib/data';

interface MatchCardProps {
  match: Match;
  prediction?: Prediction;
  officialResult?: { scoreA: number; scoreB: number };
  onSave?: (scoreA: number, scoreB: number) => Promise<void>;
  readOnly?: boolean;
}

export default function MatchCard({ match, prediction, officialResult, onSave, readOnly }: MatchCardProps) {
  const [a, setA] = useState<number | null>(prediction?.scoreA ?? null);
  const [b, setB] = useState<number | null>(prediction?.scoreB ?? null);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    setA(prediction?.scoreA ?? null);
    setB(prediction?.scoreB ?? null);
  }, [prediction]);

  const locked = isMatchLocked(match);
  const date = new Date(match.date);
  const dateStr = date.toLocaleDateString('fr-FR', { weekday: 'short', day: '2-digit', month: 'short' });
  const timeStr = date.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' });

  const handleSave = async () => {
    if (a === null || b === null || !onSave) return;
    setSaving(true);
    try {
      await onSave(a, b);
      setSaved(true);
      setTimeout(() => setSaved(false), 1500);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="card p-4 flex flex-col gap-3">
      <div className="flex items-center justify-between text-xs muted">
        <span>{match.stage}{match.group !== '-' ? ` · Groupe ${match.group}` : ''}</span>
        <span className="flex items-center gap-2">
          <span>{dateStr} · {timeStr}</span>
          {locked ? (
            <span className="badge badge-locked">🔒 Verrouillé</span>
          ) : (
            <span className="badge badge-gold">Ouvert</span>
          )}
        </span>
      </div>

      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 flex-1 min-w-0">
          <Flag code={match.flagA} className="text-2xl" />
          <span className="font-semibold truncate">{match.teamA}</span>
        </div>

        <div className="flex flex-col items-center gap-1 shrink-0">
          {readOnly || locked ? (
            <div className="flex items-center gap-2 font-bold text-lg">
              <span className="w-8 text-center">{prediction?.scoreA ?? '–'}</span>
              <span className="muted">-</span>
              <span className="w-8 text-center">{prediction?.scoreB ?? '–'}</span>
            </div>
          ) : (
            <ScoreInput
              scoreA={a}
              scoreB={b}
              onChange={(na, nb) => { setA(na); setB(nb); }}
            />
          )}
        </div>

        <div className="flex items-center gap-2 flex-1 min-w-0 justify-end text-right">
          <span className="font-semibold truncate">{match.teamB}</span>
          <Flag code={match.flagB} className="text-2xl" />
        </div>
      </div>

      <div className="flex items-center justify-between text-xs muted">
        <span>{match.stadium} · {match.city}</span>
        {officialResult && (
          <span className="badge badge-gold">
            Résultat : {officialResult.scoreA} - {officialResult.scoreB}
          </span>
        )}
      </div>

      {!readOnly && !locked && onSave && (
        <button
          onClick={handleSave}
          disabled={a === null || b === null || saving}
          className="btn-primary text-sm self-end"
        >
          {saving ? 'Enregistrement…' : saved ? '✓ Enregistré' : 'Enregistrer le pronostic'}
        </button>
      )}
    </div>
  );
}
