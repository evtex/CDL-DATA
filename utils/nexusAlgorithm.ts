import { Player, PlayerRole } from '../types';
import { PLAYERS, TEAMS } from '../constants';

// --- TYPES ---

export interface NexusBreakdown {
  killEfficiency: number; // Max 25
  slayerImpact: number;   // Max 20
  modePerformance: number; // Max 30
  impactRating: number;   // Max 15
  consistency: number;    // Max 10
}

export interface NexusProfile {
  total: number;
  tier: 'S' | 'A' | 'B' | 'C' | 'D';
  breakdown: NexusBreakdown;
  percentile: number; // Rank within role
  trend: 'HEATING UP' | 'COLD' | 'CONSISTENT';
  history: { match: number; rating: number }[];
  similarPlayers: Player[];
}

// --- CONSTANTS & HELPERS ---

const TIER_MAPPING: Record<string, number> = { 'S': 10, 'A': 8, 'B': 6, 'C': 4, 'D': 2 };

// Normalize a value between 0 and 1 based on min/max of the league
const normalize = (val: number, min: number, max: number) => {
  return Math.min(1, Math.max(0, (val - min) / (max - min)));
};

// --- CORE ALGORITHM ---

export const calculateNexusRating = (player: Player, allPlayers: Player[] = PLAYERS): NexusProfile => {
  const rolePlayers = allPlayers.filter(p => p.role === player.role);
  
  // 1. CALCULATE AVERAGES & MAX (For Normalization)
  const stats = {
    kd: { avg: 1.0, max: 1.4 }, // Baselines
    kp10m: { avg: 20, max: 35 },
    dmg: { avg: 4000, max: 6000 },
    hill: { avg: 50, max: 100 },
    sndKpr: { avg: 0.7, max: 1.2 },
  };
  
  // Calculate Role Average KD
  const roleAvgKd = rolePlayers.reduce((acc, p) => acc + p.stats.kd, 0) / rolePlayers.length;

  // --- COMPONENT 1: KILL EFFICIENCY (25%) ---
  // Formula: (Player K/D / Role Avg K/D) * 25 (Capped/Normalized)
  // We use a sigmoid-like curve to prevent runaway scores
  const kdRatio = player.stats.kd / roleAvgKd;
  const killEfficiency = Math.min(25, (kdRatio - 0.5) * 25); // 1.0 ratio gives ~12.5, 1.5 ratio gives ~25

  // --- COMPONENT 2: SLAYER IMPACT (20%) ---
  // (KP10M * 0.6 + DMG/10M * 0.4) normalized * 20
  const normKp10m = normalize(player.stats.hpKp10m, 15, stats.kp10m.max);
  const normDmg = normalize(player.stats.dmgPer10min, 3000, stats.dmg.max);
  const slayerImpact = ((normKp10m * 0.6) + (normDmg * 0.4)) * 20;

  // --- COMPONENT 3: MODE PERFORMANCE (30%) ---
  
  // HP (33% of 30 = 10pts)
  const normHill = normalize(player.stats.hillTimeAvg, 20, 90);
  const hpScore = (normHill * 0.5 + normalize(player.stats.hpKd, 0.8, 1.4) * 0.5) * 10;

  // SnD (33% of 30 = 10pts)
  const normSndKpr = normalize(player.stats.sndKpr, 0.5, 1.2);
  const normFirstBlood = normalize(player.stats.firstBloodPct, 5, 25);
  const sndScore = (normSndKpr * 0.6 + normFirstBlood * 0.4) * 10;

  // Overload (34% of 30 = 10pts)
  // @ts-ignore
  const tierScore = TIER_MAPPING[player.stats.ovlObjectiveTier] || 5;
  const ovlScore = (tierScore / 10) * 10;

  const modePerformance = hpScore + sndScore + ovlScore;

  // --- COMPONENT 4: IMPACT RATING (15%) ---
  // Plus/Minus simulation (derived from KD and Slayer Rating for demo)
  const simulatedPlusMinus = (player.stats.kd - 1) * 10 + (player.stats.slayerRating - 80) / 5;
  const normImpact = normalize(simulatedPlusMinus, -5, 10);
  const impactRating = normImpact * 15;

  // --- COMPONENT 5: CONSISTENCY (10%) ---
  // Simulated StdDev based on ID hash to be deterministic
  const idSum = player.id.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
  const variance = (idSum % 20) / 100; // 0.00 to 0.20
  const consistency = (1 - variance) * 10;

  // --- TOTAL & TIER ---
  let total = killEfficiency + slayerImpact + modePerformance + impactRating + consistency;
  total = Math.min(99.9, Math.max(40, total)); // Clamp between 40 and 99.9

  let tier: NexusProfile['tier'] = 'C';
  if (total >= 90) tier = 'S';
  else if (total >= 80) tier = 'A';
  else if (total >= 70) tier = 'B';
  else if (total < 60) tier = 'D';

  // --- TREND DETECTION ---
  // Mock history based on current rating with slight noise
  const history = Array.from({ length: 10 }, (_, i) => {
    const noise = Math.sin(i + idSum) * 5;
    return { 
      match: i + 1, 
      rating: Math.min(99, Math.max(50, total + noise - (i < 5 ? 5 : 0))) // Simulate improvement if i is low (older games)
    }; 
  });

  const recentAvg = history.slice(5).reduce((a, b) => a + b.rating, 0) / 5;
  const seasonAvg = history.reduce((a, b) => a + b.rating, 0) / 10;
  
  let trend: NexusProfile['trend'] = 'CONSISTENT';
  if (recentAvg > seasonAvg + 3) trend = 'HEATING UP';
  if (recentAvg < seasonAvg - 3) trend = 'COLD';

  // --- PERCENTILE ---
  // Calculate ratings for all players to find rank
  // Note: For performance, we'd normally pre-calculate this, but for <100 players it's fine.
  // We'll approximate rank based on stats.kd for demo speed to avoid recursion loops if we called this function for everyone.
  // A simple approximation:
  const rank = rolePlayers.filter(p => p.stats.kd > player.stats.kd).length;
  const percentile = Math.round(((rolePlayers.length - rank) / rolePlayers.length) * 100);

  // --- SIMILAR PLAYERS ---
  const similarPlayers = allPlayers
    .filter(p => p.id !== player.id && p.role === player.role)
    .map(p => ({ p, diff: Math.abs(p.stats.kd - player.stats.kd) }))
    .sort((a, b) => a.diff - b.diff)
    .slice(0, 3)
    .map(x => x.p);

  return {
    total,
    tier,
    breakdown: {
      killEfficiency,
      slayerImpact,
      modePerformance,
      impactRating,
      consistency
    },
    percentile,
    trend,
    history,
    similarPlayers
  };
};