import {
  collection,
  doc,
  getDoc,
  getDocs,
  query,
  where,
  setDoc,
  updateDoc,
  arrayUnion,
  arrayRemove,
  serverTimestamp,
} from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { Group, Prediction, Match, LeaderboardEntry, calculatePoints, isExactScore } from '@/types';
import { matches } from '@/lib/matches';

// Génère un code d'invitation lisible (6 caractères alphanumériques majuscules)
export function generateInviteCode(): string {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; // sans caractères ambigus (0,O,1,I)
  let code = '';
  for (let i = 0; i < 6; i++) {
    code += chars[Math.floor(Math.random() * chars.length)];
  }
  return code;
}

export async function createGroup(name: string, ownerUid: string, ownerPseudo: string): Promise<Group> {
  let code = generateInviteCode();
  // S'assurer de l'unicité du code (faible probabilité de collision mais on vérifie)
  for (let attempts = 0; attempts < 5; attempts++) {
    const existing = await getDocs(query(collection(db, 'groups'), where('inviteCode', '==', code)));
    if (existing.empty) break;
    code = generateInviteCode();
  }

  const groupRef = doc(collection(db, 'groups'));
  const group: Group = {
    id: groupRef.id,
    name,
    inviteCode: code,
    ownerUid,
    members: [ownerUid],
    memberPseudos: { [ownerUid]: ownerPseudo },
    createdAt: Date.now(),
  };
  await setDoc(groupRef, group);
  return group;
}

export async function joinGroupByCode(code: string, uid: string, pseudo: string): Promise<Group | null> {
  const snap = await getDocs(query(collection(db, 'groups'), where('inviteCode', '==', code.toUpperCase())));
  if (snap.empty) return null;
  const groupDoc = snap.docs[0];
  const group = groupDoc.data() as Group;

  if (group.members.includes(uid)) {
    return group; // déjà membre
  }

  await updateDoc(doc(db, 'groups', group.id), {
    members: arrayUnion(uid),
    [`memberPseudos.${uid}`]: pseudo,
  });

  return { ...group, members: [...group.members, uid], memberPseudos: { ...group.memberPseudos, [uid]: pseudo } };
}

export async function getUserGroups(uid: string): Promise<Group[]> {
  const snap = await getDocs(query(collection(db, 'groups'), where('members', 'array-contains', uid)));
  return snap.docs.map((d) => d.data() as Group);
}

export async function getGroup(groupId: string): Promise<Group | null> {
  const snap = await getDoc(doc(db, 'groups', groupId));
  if (!snap.exists()) return null;
  return snap.data() as Group;
}

export async function leaveGroup(groupId: string, uid: string): Promise<void> {
  await updateDoc(doc(db, 'groups', groupId), {
    members: arrayRemove(uid),
  });
}

// ---- Pronostics ----

export function predictionId(uid: string, matchId: string): string {
  return `${uid}_${matchId}`;
}

export async function savePrediction(
  groupId: string,
  uid: string,
  matchId: string,
  scoreA: number,
  scoreB: number
): Promise<void> {
  const id = predictionId(uid, matchId);
  const pred: Prediction = {
    id,
    uid,
    groupId,
    matchId,
    scoreA,
    scoreB,
    updatedAt: Date.now(),
  };
  await setDoc(doc(db, 'groups', groupId, 'predictions', id), pred);
}

export async function getUserPredictions(groupId: string, uid: string): Promise<Record<string, Prediction>> {
  const snap = await getDocs(
    query(collection(db, 'groups', groupId, 'predictions'), where('uid', '==', uid))
  );
  const result: Record<string, Prediction> = {};
  snap.docs.forEach((d) => {
    const p = d.data() as Prediction;
    result[p.matchId] = p;
  });
  return result;
}

export async function getAllGroupPredictions(groupId: string): Promise<Prediction[]> {
  const snap = await getDocs(collection(db, 'groups', groupId, 'predictions'));
  return snap.docs.map((d) => d.data() as Prediction);
}

// ---- Résultats officiels (admin) ----

export async function setOfficialResult(matchId: string, scoreA: number, scoreB: number): Promise<void> {
  await setDoc(
    doc(db, 'results', matchId),
    { matchId, scoreA, scoreB, status: 'finished', updatedAt: Date.now() },
    { merge: true }
  );
}

export async function getAllOfficialResults(): Promise<Record<string, { scoreA: number; scoreB: number }>> {
  const snap = await getDocs(collection(db, 'results'));
  const result: Record<string, { scoreA: number; scoreB: number }> = {};
  snap.docs.forEach((d) => {
    const data = d.data();
    result[d.id] = { scoreA: data.scoreA, scoreB: data.scoreB };
  });
  return result;
}

// ---- Classement ----

export async function computeLeaderboard(group: Group): Promise<LeaderboardEntry[]> {
  const [predictions, results] = await Promise.all([
    getAllGroupPredictions(group.id),
    getAllOfficialResults(),
  ]);

  const entries: Record<string, LeaderboardEntry> = {};
  group.members.forEach((uid) => {
    entries[uid] = {
      uid,
      pseudo: group.memberPseudos[uid] || 'Joueur',
      points: 0,
      exactScores: 0,
      predictionsCount: 0,
    };
  });

  predictions.forEach((pred) => {
    const result = results[pred.matchId];
    if (!result || !entries[pred.uid]) return;
    entries[pred.uid].predictionsCount += 1;
    const pts = calculatePoints(pred.scoreA, pred.scoreB, result.scoreA, result.scoreB);
    entries[pred.uid].points += pts;
    if (isExactScore(pred.scoreA, pred.scoreB, result.scoreA, result.scoreB)) {
      entries[pred.uid].exactScores += 1;
    }
  });

  return Object.values(entries).sort((a, b) => {
    if (b.points !== a.points) return b.points - a.points;
    if (b.exactScores !== a.exactScores) return b.exactScores - a.exactScores;
    return a.pseudo.localeCompare(b.pseudo);
  });
}

export function isMatchLocked(match: Match): boolean {
  return new Date(match.date).getTime() <= Date.now();
}
