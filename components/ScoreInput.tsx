'use client';

interface ScoreInputProps {
  scoreA: number | null;
  scoreB: number | null;
  onChange: (a: number, b: number) => void;
  disabled?: boolean;
}

export default function ScoreInput({ scoreA, scoreB, onChange, disabled }: ScoreInputProps) {
  const clamp = (v: number) => Math.max(0, Math.min(99, v));

  return (
    <div className="flex items-center gap-2">
      <input
        type="number"
        inputMode="numeric"
        min={0}
        max={99}
        className="input score-input"
        value={scoreA ?? ''}
        disabled={disabled}
        onChange={(e) => {
          const v = e.target.value === '' ? 0 : clamp(parseInt(e.target.value, 10) || 0);
          onChange(v, scoreB ?? 0);
        }}
      />
      <span className="font-bold muted">-</span>
      <input
        type="number"
        inputMode="numeric"
        min={0}
        max={99}
        className="input score-input"
        value={scoreB ?? ''}
        disabled={disabled}
        onChange={(e) => {
          const v = e.target.value === '' ? 0 : clamp(parseInt(e.target.value, 10) || 0);
          onChange(scoreA ?? 0, v);
        }}
      />
    </div>
  );
}
