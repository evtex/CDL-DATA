// 2026 Season Types - Black Ops 7 Era

export type GameMode = 'Hardpoint' | 'Search & Destroy' | 'Overload';
export type PlayerRole = 'Main AR' | 'Flex AR' | 'Entry SMG' | 'Objective SMG' | 'Sniper' | 'Coach' | 'Substitute';
export type MatchStatus = 'LIVE' | 'UPCOMING' | 'COMPLETED' | 'DELAYED';
export type EventType = 'Major' | 'Minor' | 'Qualifier' | 'Championship';
export type WeaponType = 'AR' | 'SMG' | 'Sniper' | 'LMG' | 'Pistol';
export type ObjectiveTier = 'S' | 'A' | 'B' | 'C' | 'D';

export interface SeasonInfo {
  year: number;
  startDate: string;
  endDate: string;
  currentStage: number;
  majors: Tournament[];
  minors: Tournament[];
  championship: Tournament;
}

export interface Tournament {
  id: string;
  name: string;
  location: string;
  startDate: string;
  endDate: string;
  type: EventType;
  prizePool: number;
  status: 'UPCOMING' | 'LIVE' | 'COMPLETED';
}

export interface Team {
  id: string;
  name: string;
  shortName: string;
  location: string;
  colors: {
    primary: string;
    secondary: string;
    accent: string;
  };
  logoUrl: string;
  coach: string;
  rosterIds: string[]; // references Player.id
  cdlPoints: number;
  record: {
    overall: { wins: number; losses: number };
    hardpoint: { wins: number; losses: number };
    snd: { wins: number; losses: number };
    overload: { wins: number; losses: number };
  };
}

export interface PlayerStats {
  // Overall
  kd: number;
  kpr: number;
  dmgPer10min: number;
  slayerRating: number;
  bpRating: number; // Breaking Point Rating

  // Hardpoint (HP)
  hpKd: number;
  hpKp10m: number;
  hpDmg10m: number;
  hillTimeAvg: number;
  hillKd: number;

  // Search & Destroy (SND)
  sndKd: number;
  sndKpr: number;
  openingDuelWinPct: number;
  firstBloodPct: number;
  clutchPct: number;
  plantsPerMatch: number;

  // Overload (Replaces Control)
  ovlKd: number;
  ovlKp10m: number;
  ovlDmg10m: number;
  ovlObjectiveTier: ObjectiveTier;
  ovlCaptures: number;
  ovlTradeEff: number; // Percentage
}

export interface Player {
  id: string;
  alias: string;
  name: string;
  teamId: string;
  role: PlayerRole;
  image: string;
  stats: PlayerStats;
}

export interface Match {
  id: string;
  eventId: string;
  teamAId: string;
  teamBId: string;
  scoreA: number;
  scoreB: number;
  status: MatchStatus;
  startTime: string;
  stage: number;
  streamUrl?: string;
  details?: MatchDetails;
}

export interface MatchDetails {
  maps: MapStats[];
  mvpPlayerId?: string;
}

export interface MapStats {
  mapName: string;
  mode: GameMode;
  scoreA: number;
  scoreB: number;
  duration: string;
}

export interface WeaponLoadout {
  id: string;
  weaponId: string;
  attachments: string[];
  perks: string[];
}

export interface MetaWeapon {
  id: string;
  name: string;
  type: WeaponType;
  tier: 'S' | 'A' | 'B' | 'C';
  pickRate: number;
  kdRatio: number;
  bestClass?: string[]; // List of attachments
}

export interface StandingsEntry {
  rank: number;
  teamId: string;
  points: number;
  seriesRecord: string; // "12-3"
  mapRecord: string; // "36-15"
  mapDiff: number;
}

export interface LeaderboardEntry {
  playerId: string;
  rank: number;
  value: number;
  metric: string; // e.g., "K/D Ratio"
}

// Chat types
export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  content: string;
  timestamp: Date;
  isThinking?: boolean;
}

export interface AnalysisResult {
  title: string;
  tacticalBreakdown: string;
  keyInsights: string[];
  recommendedPlay: string;
}