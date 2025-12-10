import { Team, Match, Player } from '../types';
import { MOCK_MATCHES, PLAYERS } from '../constants';

export interface PredictionResult {
  teamA: {
    id: string;
    probability: number; // 0-100
    score: number;
  };
  teamB: {
    id: string;
    probability: number; // 0-100
    score: number;
  };
  factors: {
    form: { a: number; b: number; weight: number }; // 30%
    h2h: { a: number; b: number; weight: number };  // 20%
    stats: { a: number; b: number; weight: number }; // 25% (Roster Strength)
    maps: { a: number; b: number; weight: number };  // 25% (Map Pool)
  };
}

// --- HELPER FUNCTIONS ---

const getTeamMatches = (teamId: string, allMatches: Match[]) => {
  return allMatches
    .filter(m => (m.teamAId === teamId || m.teamBId === teamId) && m.status === 'COMPLETED')
    .sort((a, b) => {
      // Mock date sorting - in real app parse dates
      // Assuming mock data array order is roughly chronological or use ID
      return b.id.localeCompare(a.id); 
    });
};

const calculateWeightedForm = (teamId: string, matches: Match[]): number => {
  const recent = matches.slice(0, 5);
  if (recent.length === 0) return 0.5; // Default average

  let weightedScore = 0;
  let totalWeight = 0;
  
  // Weights: Most recent = 2.0, then 1.5, 1.0, 0.8, 0.5
  const weights = [2.0, 1.5, 1.0, 0.8, 0.5];

  recent.forEach((match, index) => {
    const weight = weights[index] || 0.5;
    const isTeamA = match.teamAId === teamId;
    const myScore = isTeamA ? match.scoreA : match.scoreB;
    const oppScore = isTeamA ? match.scoreB : match.scoreA;
    
    // Win = 1, Loss = 0. Closely contested loss (Game 5) = 0.3
    let resultValue = 0;
    if (myScore > oppScore) {
      resultValue = 1;
    } else if (myScore + oppScore === 5) {
      // Game 5 loss gets partial credit
      resultValue = 0.3;
    }

    weightedScore += resultValue * weight;
    totalWeight += weight;
  });

  return weightedScore / totalWeight;
};

const calculateRosterStrength = (teamId: string): number => {
  const roster = PLAYERS.filter(p => p.teamId === teamId);
  if (roster.length === 0) return 0.5;

  // Aggregate Slayer Ratings and KD
  const avgSlayer = roster.reduce((acc, p) => acc + p.stats.slayerRating, 0) / roster.length;
  const avgKd = roster.reduce((acc, p) => acc + p.stats.kd, 0) / roster.length;

  // Normalize: Slayer 85-95 range, KD 0.9-1.2 range
  const normSlayer = Math.min(1, Math.max(0, (avgSlayer - 80) / 20));
  const normKd = Math.min(1, Math.max(0, (avgKd - 0.9) / 0.4));

  return (normSlayer * 0.6 + normKd * 0.4);
};

// --- MAIN ALGORITHM ---

export const predictMatchup = (teamA: Team, teamB: Team): PredictionResult => {
  const allMatches = MOCK_MATCHES; // In real app, pass this in or fetch it
  
  // 1. RECENT FORM (30%)
  const matchesA = getTeamMatches(teamA.id, allMatches);
  const matchesB = getTeamMatches(teamB.id, allMatches);
  
  const formA = calculateWeightedForm(teamA.id, matchesA);
  const formB = calculateWeightedForm(teamB.id, matchesB);

  // 2. HEAD-TO-HEAD (20%)
  const h2hMatches = allMatches.filter(m => 
    (m.teamAId === teamA.id && m.teamBId === teamB.id) || 
    (m.teamAId === teamB.id && m.teamBId === teamA.id)
  );
  
  let h2hA = 0.5; // Default even if no history
  let h2hB = 0.5;
  
  if (h2hMatches.length > 0) {
    const winsA = h2hMatches.filter(m => (m.teamAId === teamA.id && m.scoreA > m.scoreB) || (m.teamBId === teamA.id && m.scoreB > m.scoreA)).length;
    h2hA = winsA / h2hMatches.length;
    h2hB = 1 - h2hA;
  }

  // 3. STATS / ROSTER STRENGTH (25%)
  const statsA = calculateRosterStrength(teamA.id);
  const statsB = calculateRosterStrength(teamB.id);

  // 4. MAP POOL / RECORD (25%)
  // Using overall win rate as proxy for map pool depth in this MVP
  const wrA = teamA.record.overall.wins / Math.max(1, teamA.record.overall.wins + teamA.record.overall.losses);
  const wrB = teamB.record.overall.wins / Math.max(1, teamB.record.overall.wins + teamB.record.overall.losses);

  // --- COMPOSITE SCORE ---
  const scoreA = (formA * 30) + (h2hA * 20) + (statsA * 25) + (wrA * 25);
  const scoreB = (formB * 30) + (h2hB * 20) + (statsB * 25) + (wrB * 25);

  // Normalize to percentage
  const total = scoreA + scoreB;
  const probA = Math.round((scoreA / total) * 100);
  const probB = 100 - probA;

  return {
    teamA: { id: teamA.id, probability: probA, score: scoreA },
    teamB: { id: teamB.id, probability: probB, score: scoreB },
    factors: {
      form: { a: formA * 100, b: formB * 100, weight: 30 },
      h2h: { a: h2hA * 100, b: h2hB * 100, weight: 20 },
      stats: { a: statsA * 100, b: statsB * 100, weight: 25 },
      maps: { a: wrA * 100, b: wrB * 100, weight: 25 }
    }
  };
};