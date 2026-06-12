import { Match } from '@/types';

// Données de la phase de groupes basées sur le tirage officiel de décembre 2025.
// Les horaires sont approximatifs (heure locale du stade convertie en UTC) — à corriger si besoin.
// Les phases à élimination directe sont des emplacements à compléter au fur et à mesure
// (les équipes qualifiées ne sont connues qu'après la phase de groupes).

export const matches: Match[] = [
  // ---- Groupe A ----
  { id: 'g_a1', group: 'A', teamA: 'Mexique', teamB: 'Afrique du Sud', flagA: 'mx', flagB: 'za', date: '2026-06-11T19:00:00-06:00', stadium: 'Estadio Banorte', city: 'Mexico', stage: 'Phase de groupes', scoreA: null, scoreB: null, status: 'scheduled' },
  { id: 'g_a2', group: 'A', teamA: 'Tchéquie', teamB: 'Corée du Sud', flagA: 'cz', flagB: 'kr', date: '2026-06-14T15:00:00-04:00', stadium: 'Atlanta Stadium', city: 'Atlanta', stage: 'Phase de groupes', scoreA: null, scoreB: null, status: 'scheduled' },
  { id: 'g_a3', group: 'A', teamA: 'Mexique', teamB: 'Corée du Sud', flagA: 'mx', flagB: 'kr', date: '2026-06-18T21:00:00-06:00', stadium: 'Estadio Akron', city: 'Zapopan', stage: 'Phase de groupes', scoreA: null, scoreB: null, status: 'scheduled' },
  { id: 'g_a4', group: 'A', teamA: 'Tchéquie', teamB: 'Afrique du Sud', flagA: 'cz', flagB: 'za', date: '2026-06-18T12:00:00-04:00', stadium: 'Atlanta Stadium', city: 'Atlanta', stage: 'Phase de groupes', scoreA: null, scoreB: null, status: 'scheduled' },
  { id: 'g_a5', group: 'A', teamA: 'Corée du Sud', teamB: 'Afrique du Sud', flagA: 'kr', flagB: 'za', date: '2026-06-23T15:00:00-06:00', stadium: 'Estadio Banorte', city: 'Mexico', stage: 'Phase de groupes', scoreA: null, scoreB: null, status: 'scheduled' },
  { id: 'g_a6', group: 'A', teamA: 'Mexique', teamB: 'Tchéquie', flagA: 'mx', flagB: 'cz', date: '2026-06-23T15:00:00-04:00', stadium: 'Atlanta Stadium', city: 'Atlanta', stage: 'Phase de groupes', scoreA: null, scoreB: null, status: 'scheduled' },

  // ---- Groupe B ----
  { id: 'g_b1', group: 'B', teamA: 'Canada', teamB: 'Bosnie-Herzégovine', flagA: 'ca', flagB: 'ba', date: '2026-06-12T19:00:00-04:00', stadium: 'BMO Field', city: 'Toronto', stage: 'Phase de groupes', scoreA: null, scoreB: null, status: 'scheduled' },
  { id: 'g_b2', group: 'B', teamA: 'Qatar', teamB: 'Suisse', flagA: 'qa', flagB: 'ch', date: '2026-06-13T20:00:00-07:00', stadium: 'Levi\'s Stadium', city: 'Santa Clara', stage: 'Phase de groupes', scoreA: null, scoreB: null, status: 'scheduled' },
  { id: 'g_b3', group: 'B', teamA: 'Suisse', teamB: 'Bosnie-Herzégovine', flagA: 'ch', flagB: 'ba', date: '2026-06-18T12:00:00-07:00', stadium: 'Los Angeles Stadium', city: 'Inglewood', stage: 'Phase de groupes', scoreA: null, scoreB: null, status: 'scheduled' },
  { id: 'g_b4', group: 'B', teamA: 'Canada', teamB: 'Qatar', flagA: 'ca', flagB: 'qa', date: '2026-06-18T15:00:00-07:00', stadium: 'BC Place', city: 'Vancouver', stage: 'Phase de groupes', scoreA: null, scoreB: null, status: 'scheduled' },
  { id: 'g_b5', group: 'B', teamA: 'Bosnie-Herzégovine', teamB: 'Qatar', flagA: 'ba', flagB: 'qa', date: '2026-06-23T12:00:00-07:00', stadium: 'Levi\'s Stadium', city: 'Santa Clara', stage: 'Phase de groupes', scoreA: null, scoreB: null, status: 'scheduled' },
  { id: 'g_b6', group: 'B', teamA: 'Suisse', teamB: 'Canada', flagA: 'ch', flagB: 'ca', date: '2026-06-23T15:00:00-07:00', stadium: 'BC Place', city: 'Vancouver', stage: 'Phase de groupes', scoreA: null, scoreB: null, status: 'scheduled' },

  // ---- Groupe C ----
  { id: 'g_c1', group: 'C', teamA: 'Brésil', teamB: 'Maroc', flagA: 'br', flagB: 'ma', date: '2026-06-13T20:00:00-04:00', stadium: 'New York New Jersey Stadium', city: 'East Rutherford', stage: 'Phase de groupes', scoreA: null, scoreB: null, status: 'scheduled' },
  { id: 'g_c2', group: 'C', teamA: 'Haïti', teamB: 'Écosse', flagA: 'ht', flagB: 'gb-sct', date: '2026-06-13T23:00:00-04:00', stadium: 'Gillette Stadium', city: 'Foxborough', stage: 'Phase de groupes', scoreA: null, scoreB: null, status: 'scheduled' },
  { id: 'g_c3', group: 'C', teamA: 'Écosse', teamB: 'Maroc', flagA: 'gb-sct', flagB: 'ma', date: '2026-06-19T23:00:00-04:00', stadium: 'Gillette Stadium', city: 'Foxborough', stage: 'Phase de groupes', scoreA: null, scoreB: null, status: 'scheduled' },
  { id: 'g_c4', group: 'C', teamA: 'Brésil', teamB: 'Haïti', flagA: 'br', flagB: 'ht', date: '2026-06-19T20:00:00-04:00', stadium: 'New York New Jersey Stadium', city: 'East Rutherford', stage: 'Phase de groupes', scoreA: null, scoreB: null, status: 'scheduled' },
  { id: 'g_c5', group: 'C', teamA: 'Maroc', teamB: 'Haïti', flagA: 'ma', flagB: 'ht', date: '2026-06-24T16:00:00-04:00', stadium: 'New York New Jersey Stadium', city: 'East Rutherford', stage: 'Phase de groupes', scoreA: null, scoreB: null, status: 'scheduled' },
  { id: 'g_c6', group: 'C', teamA: 'Écosse', teamB: 'Brésil', flagA: 'gb-sct', flagB: 'br', date: '2026-06-24T23:00:00-04:00', stadium: 'Hard Rock Stadium', city: 'Miami', stage: 'Phase de groupes', scoreA: null, scoreB: null, status: 'scheduled' },

  // ---- Groupe D ----
  { id: 'g_d1', group: 'D', teamA: 'États-Unis', teamB: 'Paraguay', flagA: 'us', flagB: 'py', date: '2026-06-12T02:00:00-07:00', stadium: 'Los Angeles Stadium', city: 'Inglewood', stage: 'Phase de groupes', scoreA: null, scoreB: null, status: 'scheduled' },
  { id: 'g_d2', group: 'D', teamA: 'Australie', teamB: 'Turquie', flagA: 'au', flagB: 'tr', date: '2026-06-12T05:00:00-07:00', stadium: 'BC Place', city: 'Vancouver', stage: 'Phase de groupes', scoreA: null, scoreB: null, status: 'scheduled' },
  { id: 'g_d3', group: 'D', teamA: 'Turquie', teamB: 'Paraguay', flagA: 'tr', flagB: 'py', date: '2026-06-17T15:00:00-07:00', stadium: 'Levi\'s Stadium', city: 'Santa Clara', stage: 'Phase de groupes', scoreA: null, scoreB: null, status: 'scheduled' },
  { id: 'g_d4', group: 'D', teamA: 'États-Unis', teamB: 'Australie', flagA: 'us', flagB: 'au', date: '2026-06-17T19:00:00-07:00', stadium: 'Levi\'s Stadium', city: 'Santa Clara', stage: 'Phase de groupes', scoreA: null, scoreB: null, status: 'scheduled' },
  { id: 'g_d5', group: 'D', teamA: 'Paraguay', teamB: 'Australie', flagA: 'py', flagB: 'au', date: '2026-06-22T15:00:00-07:00', stadium: 'BC Place', city: 'Vancouver', stage: 'Phase de groupes', scoreA: null, scoreB: null, status: 'scheduled' },
  { id: 'g_d6', group: 'D', teamA: 'Turquie', teamB: 'États-Unis', flagA: 'tr', flagB: 'us', date: '2026-06-22T16:00:00-07:00', stadium: 'Los Angeles Stadium', city: 'Inglewood', stage: 'Phase de groupes', scoreA: null, scoreB: null, status: 'scheduled' },

  // ---- Groupe E ----
  { id: 'g_e1', group: 'E', teamA: 'Allemagne', teamB: 'Curaçao', flagA: 'de', flagB: 'cw', date: '2026-06-14T12:00:00-05:00', stadium: 'Houston Stadium', city: 'Houston', stage: 'Phase de groupes', scoreA: null, scoreB: null, status: 'scheduled' },
  { id: 'g_e2', group: 'E', teamA: 'Côte d\'Ivoire', teamB: 'Équateur', flagA: 'ci', flagB: 'ec', date: '2026-06-13T19:00:00-05:00', stadium: 'Lincoln Financial Field', city: 'Philadelphie', stage: 'Phase de groupes', scoreA: null, scoreB: null, status: 'scheduled' },
  { id: 'g_e3', group: 'E', teamA: 'Allemagne', teamB: 'Côte d\'Ivoire', flagA: 'de', flagB: 'ci', date: '2026-06-20T15:00:00-04:00', stadium: 'Lincoln Financial Field', city: 'Philadelphie', stage: 'Phase de groupes', scoreA: null, scoreB: null, status: 'scheduled' },
  { id: 'g_e4', group: 'E', teamA: 'Équateur', teamB: 'Curaçao', flagA: 'ec', flagB: 'cw', date: '2026-06-20T12:00:00-05:00', stadium: 'Houston Stadium', city: 'Houston', stage: 'Phase de groupes', scoreA: null, scoreB: null, status: 'scheduled' },
  { id: 'g_e5', group: 'E', teamA: 'Curaçao', teamB: 'Côte d\'Ivoire', flagA: 'cw', flagB: 'ci', date: '2026-06-25T15:00:00-05:00', stadium: 'Houston Stadium', city: 'Houston', stage: 'Phase de groupes', scoreA: null, scoreB: null, status: 'scheduled' },
  { id: 'g_e6', group: 'E', teamA: 'Équateur', teamB: 'Allemagne', flagA: 'ec', flagB: 'de', date: '2026-06-25T15:00:00-04:00', stadium: 'Lincoln Financial Field', city: 'Philadelphie', stage: 'Phase de groupes', scoreA: null, scoreB: null, status: 'scheduled' },

  // ---- Groupe F ----
  { id: 'g_f1', group: 'F', teamA: 'Pays-Bas', teamB: 'Japon', flagA: 'nl', flagB: 'jp', date: '2026-06-14T21:00:00-05:00', stadium: 'AT&T Stadium', city: 'Arlington', stage: 'Phase de groupes', scoreA: null, scoreB: null, status: 'scheduled' },
  { id: 'g_f2', group: 'F', teamA: 'Tunisie', teamB: 'Sénégal', flagA: 'tn', flagB: 'sn', date: '2026-06-15T18:00:00-05:00', stadium: 'AT&T Stadium', city: 'Arlington', stage: 'Phase de groupes', scoreA: null, scoreB: null, status: 'scheduled' },
  { id: 'g_f3', group: 'F', teamA: 'Pays-Bas', teamB: 'Tunisie', flagA: 'nl', flagB: 'tn', date: '2026-06-21T15:00:00-05:00', stadium: 'AT&T Stadium', city: 'Arlington', stage: 'Phase de groupes', scoreA: null, scoreB: null, status: 'scheduled' },
  { id: 'g_f4', group: 'F', teamA: 'Japon', teamB: 'Sénégal', flagA: 'jp', flagB: 'sn', date: '2026-06-21T12:00:00-05:00', stadium: 'NRG Stadium', city: 'Houston', stage: 'Phase de groupes', scoreA: null, scoreB: null, status: 'scheduled' },
  { id: 'g_f5', group: 'F', teamA: 'Sénégal', teamB: 'Pays-Bas', flagA: 'sn', flagB: 'nl', date: '2026-06-26T15:00:00-05:00', stadium: 'AT&T Stadium', city: 'Arlington', stage: 'Phase de groupes', scoreA: null, scoreB: null, status: 'scheduled' },
  { id: 'g_f6', group: 'F', teamA: 'Japon', teamB: 'Tunisie', flagA: 'jp', flagB: 'tn', date: '2026-06-26T15:00:00-06:00', stadium: 'Estadio Banorte', city: 'Mexico', stage: 'Phase de groupes', scoreA: null, scoreB: null, status: 'scheduled' },

  // ---- Groupe G ----
  { id: 'g_g1', group: 'G', teamA: 'Belgique', teamB: 'Cap-Vert', flagA: 'be', flagB: 'cv', date: '2026-06-16T13:00:00-04:00', stadium: 'Lincoln Financial Field', city: 'Philadelphie', stage: 'Phase de groupes', scoreA: null, scoreB: null, status: 'scheduled' },
  { id: 'g_g2', group: 'G', teamA: 'Égypte', teamB: 'Iran', flagA: 'eg', flagB: 'ir', date: '2026-06-15T15:00:00-07:00', stadium: 'Los Angeles Stadium', city: 'Inglewood', stage: 'Phase de groupes', scoreA: null, scoreB: null, status: 'scheduled' },
  { id: 'g_g3', group: 'G', teamA: 'Belgique', teamB: 'Égypte', flagA: 'be', flagB: 'eg', date: '2026-06-21T18:00:00-04:00', stadium: 'Lincoln Financial Field', city: 'Philadelphie', stage: 'Phase de groupes', scoreA: null, scoreB: null, status: 'scheduled' },
  { id: 'g_g4', group: 'G', teamA: 'Cap-Vert', teamB: 'Iran', flagA: 'cv', flagB: 'ir', date: '2026-06-21T15:00:00-07:00', stadium: 'Levi\'s Stadium', city: 'Santa Clara', stage: 'Phase de groupes', scoreA: null, scoreB: null, status: 'scheduled' },
  { id: 'g_g5', group: 'G', teamA: 'Iran', teamB: 'Belgique', flagA: 'ir', flagB: 'be', date: '2026-06-26T12:00:00-04:00', stadium: 'Lincoln Financial Field', city: 'Philadelphie', stage: 'Phase de groupes', scoreA: null, scoreB: null, status: 'scheduled' },
  { id: 'g_g6', group: 'G', teamA: 'Cap-Vert', teamB: 'Égypte', flagA: 'cv', flagB: 'eg', date: '2026-06-26T15:00:00-07:00', stadium: 'Levi\'s Stadium', city: 'Santa Clara', stage: 'Phase de groupes', scoreA: null, scoreB: null, status: 'scheduled' },

  // ---- Groupe H ----
  { id: 'g_h1', group: 'H', teamA: 'Espagne', teamB: 'Costa Rica / Jamaïque / Bermudes', flagA: 'es', flagB: 'cr', date: '2026-06-16T16:00:00-05:00', stadium: 'AT&T Stadium', city: 'Arlington', stage: 'Phase de groupes', scoreA: null, scoreB: null, status: 'scheduled' },
  { id: 'g_h2', group: 'H', teamA: 'Uruguay', teamB: 'Arabie Saoudite', flagA: 'uy', flagB: 'sa', date: '2026-06-17T13:00:00-06:00', stadium: 'Estadio Banorte', city: 'Mexico', stage: 'Phase de groupes', scoreA: null, scoreB: null, status: 'scheduled' },
  { id: 'g_h3', group: 'H', teamA: 'Espagne', teamB: 'Uruguay', flagA: 'es', flagB: 'uy', date: '2026-06-22T18:00:00-05:00', stadium: 'AT&T Stadium', city: 'Arlington', stage: 'Phase de groupes', scoreA: null, scoreB: null, status: 'scheduled' },
  { id: 'g_h4', group: 'H', teamA: 'Arabie Saoudite', teamB: 'Costa Rica / Jamaïque / Bermudes', flagA: 'sa', flagB: 'cr', date: '2026-06-22T15:00:00-06:00', stadium: 'Estadio Banorte', city: 'Mexico', stage: 'Phase de groupes', scoreA: null, scoreB: null, status: 'scheduled' },
  { id: 'g_h5', group: 'H', teamA: 'Costa Rica / Jamaïque / Bermudes', teamB: 'Uruguay', flagA: 'cr', flagB: 'uy', date: '2026-06-27T15:00:00-06:00', stadium: 'Estadio Banorte', city: 'Mexico', stage: 'Phase de groupes', scoreA: null, scoreB: null, status: 'scheduled' },
  { id: 'g_h6', group: 'H', teamA: 'Arabie Saoudite', teamB: 'Espagne', flagA: 'sa', flagB: 'es', date: '2026-06-27T15:00:00-05:00', stadium: 'AT&T Stadium', city: 'Arlington', stage: 'Phase de groupes', scoreA: null, scoreB: null, status: 'scheduled' },

  // ---- Groupe I ----
  { id: 'g_i1', group: 'I', teamA: 'France', teamB: 'Sénégal / Irak', flagA: 'fr', flagB: 'sn', date: '2026-06-16T15:00:00-04:00', stadium: 'New York New Jersey Stadium', city: 'East Rutherford', stage: 'Phase de groupes', scoreA: null, scoreB: null, status: 'scheduled' },
  { id: 'g_i2', group: 'I', teamA: 'Irak', teamB: 'Norvège', flagA: 'iq', flagB: 'no', date: '2026-06-16T18:00:00-04:00', stadium: 'Gillette Stadium', city: 'Foxborough', stage: 'Phase de groupes', scoreA: null, scoreB: null, status: 'scheduled' },
  { id: 'g_i3', group: 'I', teamA: 'France', teamB: 'Norvège', flagA: 'fr', flagB: 'no', date: '2026-06-21T15:00:00-04:00', stadium: 'New York New Jersey Stadium', city: 'East Rutherford', stage: 'Phase de groupes', scoreA: null, scoreB: null, status: 'scheduled' },
  { id: 'g_i4', group: 'I', teamA: 'Irak', teamB: 'Sénégal', flagA: 'iq', flagB: 'sn', date: '2026-06-21T18:00:00-04:00', stadium: 'Gillette Stadium', city: 'Foxborough', stage: 'Phase de groupes', scoreA: null, scoreB: null, status: 'scheduled' },
  { id: 'g_i5', group: 'I', teamA: 'Norvège', teamB: 'France', flagA: 'no', flagB: 'fr', date: '2026-06-26T15:00:00-04:00', stadium: 'New York New Jersey Stadium', city: 'East Rutherford', stage: 'Phase de groupes', scoreA: null, scoreB: null, status: 'scheduled' },
  { id: 'g_i6', group: 'I', teamA: 'Sénégal', teamB: 'Irak', flagA: 'sn', flagB: 'iq', date: '2026-06-26T18:00:00-04:00', stadium: 'Gillette Stadium', city: 'Foxborough', stage: 'Phase de groupes', scoreA: null, scoreB: null, status: 'scheduled' },

  // ---- Groupe J ----
  { id: 'g_j1', group: 'J', teamA: 'Argentine', teamB: 'Algérie', flagA: 'ar', flagB: 'dz', date: '2026-06-16T20:00:00-05:00', stadium: 'GEHA Field at Arrowhead Stadium', city: 'Kansas City', stage: 'Phase de groupes', scoreA: null, scoreB: null, status: 'scheduled' },
  { id: 'g_j2', group: 'J', teamA: 'Autriche', teamB: 'Jordanie', flagA: 'at', flagB: 'jo', date: '2026-06-17T00:00:00-07:00', stadium: 'Levi\'s Stadium', city: 'Santa Clara', stage: 'Phase de groupes', scoreA: null, scoreB: null, status: 'scheduled' },
  { id: 'g_j3', group: 'J', teamA: 'Argentine', teamB: 'Autriche', flagA: 'ar', flagB: 'at', date: '2026-06-22T20:00:00-05:00', stadium: 'GEHA Field at Arrowhead Stadium', city: 'Kansas City', stage: 'Phase de groupes', scoreA: null, scoreB: null, status: 'scheduled' },
  { id: 'g_j4', group: 'J', teamA: 'Jordanie', teamB: 'Algérie', flagA: 'jo', flagB: 'dz', date: '2026-06-22T15:00:00-07:00', stadium: 'Levi\'s Stadium', city: 'Santa Clara', stage: 'Phase de groupes', scoreA: null, scoreB: null, status: 'scheduled' },
  { id: 'g_j5', group: 'J', teamA: 'Algérie', teamB: 'Autriche', flagA: 'dz', flagB: 'at', date: '2026-06-26T15:00:00-05:00', stadium: 'GEHA Field at Arrowhead Stadium', city: 'Kansas City', stage: 'Phase de groupes', scoreA: null, scoreB: null, status: 'scheduled' },
  { id: 'g_j6', group: 'J', teamA: 'Jordanie', teamB: 'Argentine', flagA: 'jo', flagB: 'ar', date: '2026-06-26T18:00:00-07:00', stadium: 'Levi\'s Stadium', city: 'Santa Clara', stage: 'Phase de groupes', scoreA: null, scoreB: null, status: 'scheduled' },

  // ---- Groupe K ----
  { id: 'g_k1', group: 'K', teamA: 'Portugal', teamB: 'RD Congo', flagA: 'pt', flagB: 'cd', date: '2026-06-17T12:00:00-05:00', stadium: 'NRG Stadium', city: 'Houston', stage: 'Phase de groupes', scoreA: null, scoreB: null, status: 'scheduled' },
  { id: 'g_k2', group: 'K', teamA: 'Ouzbékistan', teamB: 'Colombie', flagA: 'uz', flagB: 'co', date: '2026-06-17T20:00:00-06:00', stadium: 'Estadio Banorte', city: 'Mexico', stage: 'Phase de groupes', scoreA: null, scoreB: null, status: 'scheduled' },
  { id: 'g_k3', group: 'K', teamA: 'Portugal', teamB: 'Ouzbékistan', flagA: 'pt', flagB: 'uz', date: '2026-06-23T18:00:00-05:00', stadium: 'NRG Stadium', city: 'Houston', stage: 'Phase de groupes', scoreA: null, scoreB: null, status: 'scheduled' },
  { id: 'g_k4', group: 'K', teamA: 'Colombie', teamB: 'RD Congo', flagA: 'co', flagB: 'cd', date: '2026-06-23T15:00:00-06:00', stadium: 'Estadio Banorte', city: 'Mexico', stage: 'Phase de groupes', scoreA: null, scoreB: null, status: 'scheduled' },
  { id: 'g_k5', group: 'K', teamA: 'RD Congo', teamB: 'Ouzbékistan', flagA: 'cd', flagB: 'uz', date: '2026-06-27T15:00:00-05:00', stadium: 'NRG Stadium', city: 'Houston', stage: 'Phase de groupes', scoreA: null, scoreB: null, status: 'scheduled' },
  { id: 'g_k6', group: 'K', teamA: 'Colombie', teamB: 'Portugal', flagA: 'co', flagB: 'pt', date: '2026-06-27T15:00:00-06:00', stadium: 'Estadio Banorte', city: 'Mexico', stage: 'Phase de groupes', scoreA: null, scoreB: null, status: 'scheduled' },

  // ---- Groupe L ----
  { id: 'g_l1', group: 'L', teamA: 'Angleterre', teamB: 'Croatie', flagA: 'gb-eng', flagB: 'hr', date: '2026-06-17T15:00:00-05:00', stadium: 'AT&T Stadium', city: 'Arlington', stage: 'Phase de groupes', scoreA: null, scoreB: null, status: 'scheduled' },
  { id: 'g_l2', group: 'L', teamA: 'Ghana', teamB: 'Panama', flagA: 'gh', flagB: 'pa', date: '2026-06-17T19:00:00-04:00', stadium: 'BMO Field', city: 'Toronto', stage: 'Phase de groupes', scoreA: null, scoreB: null, status: 'scheduled' },
  { id: 'g_l3', group: 'L', teamA: 'Angleterre', teamB: 'Ghana', flagA: 'gb-eng', flagB: 'gh', date: '2026-06-23T21:00:00-04:00', stadium: 'Gillette Stadium', city: 'Foxborough', stage: 'Phase de groupes', scoreA: null, scoreB: null, status: 'scheduled' },
  { id: 'g_l4', group: 'L', teamA: 'Croatie', teamB: 'Panama', flagA: 'hr', flagB: 'pa', date: '2026-06-23T18:00:00-04:00', stadium: 'BMO Field', city: 'Toronto', stage: 'Phase de groupes', scoreA: null, scoreB: null, status: 'scheduled' },
  { id: 'g_l5', group: 'L', teamA: 'Panama', teamB: 'Angleterre', flagA: 'pa', flagB: 'gb-eng', date: '2026-06-27T22:00:00-04:00', stadium: 'New York New Jersey Stadium', city: 'East Rutherford', stage: 'Phase de groupes', scoreA: null, scoreB: null, status: 'scheduled' },
  { id: 'g_l6', group: 'L', teamA: 'Croatie', teamB: 'Ghana', flagA: 'hr', flagB: 'gh', date: '2026-06-27T18:00:00-04:00', stadium: 'BMO Field', city: 'Toronto', stage: 'Phase de groupes', scoreA: null, scoreB: null, status: 'scheduled' },

  // ---- Phases finales (à compléter une fois les équipes qualifiées connues) ----
  // 32es de finale (28 juin - 3 juillet)
  { id: 'ko_32_1', group: '-', teamA: 'À déterminer', teamB: 'À déterminer', flagA: 'xx', flagB: 'xx', date: '2026-06-28T15:00:00-04:00', stadium: 'À déterminer', city: 'À déterminer', stage: '32es de finale', scoreA: null, scoreB: null, status: 'scheduled' },
  // 16es de finale (4 - 7 juillet)
  { id: 'ko_16_1', group: '-', teamA: 'À déterminer', teamB: 'À déterminer', flagA: 'xx', flagB: 'xx', date: '2026-07-04T15:00:00-04:00', stadium: 'À déterminer', city: 'À déterminer', stage: '16es de finale', scoreA: null, scoreB: null, status: 'scheduled' },
  // Quarts de finale (9 - 11 juillet)
  { id: 'ko_qf_1', group: '-', teamA: 'À déterminer', teamB: 'À déterminer', flagA: 'xx', flagB: 'xx', date: '2026-07-09T15:00:00-04:00', stadium: 'À déterminer', city: 'À déterminer', stage: 'Quarts de finale', scoreA: null, scoreB: null, status: 'scheduled' },
  // Demi-finales (14 - 15 juillet)
  { id: 'ko_sf_1', group: '-', teamA: 'À déterminer', teamB: 'À déterminer', flagA: 'xx', flagB: 'xx', date: '2026-07-14T15:00:00-04:00', stadium: 'À déterminer', city: 'À déterminer', stage: 'Demi-finales', scoreA: null, scoreB: null, status: 'scheduled' },
  // Petite finale (18 juillet)
  { id: 'ko_3rd', group: '-', teamA: 'À déterminer', teamB: 'À déterminer', flagA: 'xx', flagB: 'xx', date: '2026-07-18T15:00:00-04:00', stadium: 'À déterminer', city: 'Miami', stage: 'Match pour la 3e place', scoreA: null, scoreB: null, status: 'scheduled' },
  // Finale (19 juillet)
  { id: 'ko_final', group: '-', teamA: 'À déterminer', teamB: 'À déterminer', flagA: 'xx', flagB: 'xx', date: '2026-07-19T15:00:00-04:00', stadium: 'New York New Jersey Stadium', city: 'East Rutherford', stage: 'Finale', scoreA: null, scoreB: null, status: 'scheduled' },
];

export function getMatchById(id: string): Match | undefined {
  return matches.find((m) => m.id === id);
}

export const STAGES = [
  'Phase de groupes',
  '32es de finale',
  '16es de finale',
  'Quarts de finale',
  'Demi-finales',
  'Match pour la 3e place',
  'Finale',
];
