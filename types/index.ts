export interface UserProfile {
  uid: string;
  pseudo: string;
  email: string;
  createdAt: number;
}

export interface Group {
  id: string;
  name: string;
  inviteCode: string;
  ownerUid: string;
  members: string[]; // array of uids
  memberPseudos: Record<string, string>; // uid -> pseudo cache
  createdAt: number;
}

export interface Match {
  id: string; // e.g. "m001"
  group: string; // "A".."L"
  teamA: string;
  teamB: string;
  flagA: string; // ISO country code lowercase for flag emoji rendering
  flagB: string;
  date: string; // ISO 8601 with timezone
  stadium: string;
  city: string;
  stage: string; // "Phase de groupes", "Huitièmes", etc.
  scoreA: number | null; // official result, null = not played
  scoreB: number | null;
  status: 'scheduled' | 'finished';
}

export interface Prediction {
  id: string; // `${uid}_${matchId}`
  uid: string;
  groupId: string;
  matchId: string;
  scoreA: number;
  scoreB: number;
  updatedAt: number;
}

export interface LeaderboardEntry {
  uid: string;
  pseudo: string;
  points: number;
  exactScores: number;
  predictionsCount: number;
}

export function calculatePoints(
  predScoreA: number,
  predScoreB: number,
  actualScoreA: number,
  actualScoreB: number
): number {
  // Exact score
  if (predScoreA === actualScoreA && predScoreB === actualScoreB) {
    return 3;
  }
  // Correct outcome (winner or draw)
  const predDiff = predScoreA - predScoreB;
  const actualDiff = actualScoreA - actualScoreB;
  const predOutcome = Math.sign(predDiff); // -1, 0, 1
  const actualOutcome = Math.sign(actualDiff);
  if (predOutcome === actualOutcome) {
    return 1;
  }
  return 0;
}

export function isExactScore(
  predScoreA: number,
  predScoreB: number,
  actualScoreA: number,
  actualScoreB: number
): boolean {
  return predScoreA === actualScoreA && predScoreB === actualScoreB;
}
