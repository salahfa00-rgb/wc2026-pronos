// Convertit un code pays ISO (lowercase) en emoji drapeau.
// Pour les codes spéciaux (gb-eng, gb-sct, xx, etc.) on affiche un drapeau générique ou une icône.

const SPECIAL: Record<string, string> = {
  'gb-eng': '🏴',
  'gb-sct': '🏴',
  'gb-wls': '🏴',
  xx: '🏳️',
};

function codeToEmoji(code: string): string {
  if (SPECIAL[code]) return SPECIAL[code];
  if (code.length !== 2) return '🏳️';
  const codePoints = code
    .toUpperCase()
    .split('')
    .map((c) => 127397 + c.charCodeAt(0));
  return String.fromCodePoint(...codePoints);
}

export default function Flag({ code, className }: { code: string; className?: string }) {
  return <span className={className}>{codeToEmoji(code)}</span>;
}
