import { Team, Player, Match, MetaWeapon, Tournament, PlayerRole, ObjectiveTier } from './types';

// --- GAME CONSTANTS (Black Ops 7) ---
export const MAPS = {
  hardpoint: ['Skyline', 'Babylon', 'Redcard', 'Pit', 'Raid', 'Hacienda'],
  snd: ['Gala', 'Redcard', 'Babylon', 'Skyline', 'Raid'],
  overload: ['Skyline', 'Redcard', 'Pit', 'Babylon']
};

export const META_WEAPONS: MetaWeapon[] = [
  // Early BO7 Meta (Theoretical)
  { id: 'w_jackal', name: 'Jackal PDW', type: 'SMG', tier: 'S', pickRate: 75.0, kdRatio: 1.08 },
  { id: 'w_ames', name: 'AMES 85', type: 'AR', tier: 'S', pickRate: 68.0, kdRatio: 1.10 },
  { id: 'w_lr762', name: 'LR 7.62', type: 'Sniper', tier: 'A', pickRate: 12.5, kdRatio: 1.25 },
  { id: 'w_xm4', name: 'XM4-S', type: 'AR', tier: 'A', pickRate: 15.0, kdRatio: 1.02 },
  { id: 'w_c9', name: 'C9', type: 'SMG', tier: 'B', pickRate: 8.0, kdRatio: 0.96 },
  { id: 'w_marine', name: 'Marine SP', type: 'Pistol', tier: 'A', pickRate: 90.0, kdRatio: 0.88 },
];

export const EVENTS: Tournament[] = [
  { id: 'kickoff', name: 'Opening Weekend', location: 'Columbus, OH', startDate: '2025-12-05', endDate: '2025-12-07', type: 'Qualifier', prizePool: 0, status: 'COMPLETED' },
  { id: 'major_1', name: 'Major I: Dallas', location: 'Dallas, TX', startDate: '2026-01-29', endDate: '2026-02-01', type: 'Major', prizePool: 375000, status: 'UPCOMING' },
  { id: 'major_2', name: 'Major II: London', location: 'London, UK', startDate: '2026-03-27', endDate: '2026-03-29', type: 'Major', prizePool: 375000, status: 'UPCOMING' },
  { id: 'major_3', name: 'Major III: Toronto', location: 'Toronto, CA', startDate: '2026-05-14', endDate: '2026-05-17', type: 'Major', prizePool: 375000, status: 'UPCOMING' },
  { id: 'major_4', name: 'Major IV: Los Angeles', location: 'Los Angeles, CA', startDate: '2026-06-18', endDate: '2026-06-21', type: 'Major', prizePool: 375000, status: 'UPCOMING' },
  { id: 'champs', name: 'CDL Championship 2026', location: 'Las Vegas, NV', startDate: '2026-07-16', endDate: '2026-07-19', type: 'Championship', prizePool: 2500000, status: 'UPCOMING' }
];

// --- TEAMS DATA (2026 Season - Black Ops 7) ---
// Updated based on Opening Weekend Standings
export const TEAMS: Team[] = [
  {
    id: 'optic',
    name: 'OpTic Texas',
    shortName: 'TX',
    location: 'Dallas',
    colors: { primary: '#00FF00', secondary: '#000000', accent: '#FFFFFF' },
    logoUrl: 'https://i.imgur.com/8Q8qq9p.png',
    coach: 'JKap',
    rosterIds: ['p_shotzzy', 'p_dashy', 'p_huke', 'p_mercules'],
    cdlPoints: 20,
    record: { overall: { wins: 2, losses: 0 }, hardpoint: { wins: 3, losses: 0 }, snd: { wins: 2, losses: 0 }, overload: { wins: 1, losses: 1 } }
  },
  {
    id: 'thieves',
    name: 'LA Thieves',
    shortName: 'LAT',
    location: 'Los Angeles',
    colors: { primary: '#E91E63', secondary: '#000000', accent: '#1F1F1F' },
    logoUrl: 'https://i.imgur.com/w4qq9q9.png',
    coach: 'Sender',
    rosterIds: ['p_abezy', 'p_kenny', 'p_scrap', 'p_hydra'],
    cdlPoints: 15,
    record: { overall: { wins: 1, losses: 1 }, hardpoint: { wins: 2, losses: 1 }, snd: { wins: 1, losses: 1 }, overload: { wins: 2, losses: 0 } }
  },
  {
    id: 'faze',
    name: 'FaZe Vegas',
    shortName: 'VEG',
    location: 'Las Vegas',
    colors: { primary: '#CC0000', secondary: '#000000', accent: '#FFD700' },
    logoUrl: 'https://i.imgur.com/5q8q9q9.png',
    coach: 'Crowder',
    rosterIds: ['p_simp', 'p_drazah', 'p_04', 'p_abuzah'],
    cdlPoints: 15,
    record: { overall: { wins: 2, losses: 0 }, hardpoint: { wins: 3, losses: 1 }, snd: { wins: 1, losses: 2 }, overload: { wins: 2, losses: 0 } }
  },
  {
    id: 'ultra',
    name: 'Toronto KOI',
    shortName: 'TOR',
    location: 'Toronto',
    colors: { primary: '#7B00FF', secondary: '#000000', accent: '#C8A2C8' },
    logoUrl: 'https://i.imgur.com/3q8q9q9.png',
    coach: 'Flux',
    rosterIds: ['p_cleanx', 'p_insight', 'p_joedeceives', 'p_reeal'],
    cdlPoints: 10,
    record: { overall: { wins: 1, losses: 1 }, hardpoint: { wins: 2, losses: 1 }, snd: { wins: 0, losses: 2 }, overload: { wins: 1, losses: 0 } }
  },
  {
    id: 'breach',
    name: 'Boston Breach',
    shortName: 'BOS',
    location: 'Boston',
    colors: { primary: '#00D9FF', secondary: '#000000', accent: '#FFFFFF' },
    logoUrl: 'https://i.imgur.com/456q9q9.png',
    coach: 'Zed',
    rosterIds: ['p_snoopy', 'p_purj', 'p_cammy', 'p_nastie'],
    cdlPoints: 10,
    record: { overall: { wins: 1, losses: 0 }, hardpoint: { wins: 1, losses: 1 }, snd: { wins: 1, losses: 1 }, overload: { wins: 1, losses: 0 } }
  },
  {
    id: 'g2',
    name: 'G2 Minnesota',
    shortName: 'MIN',
    location: 'Minnesota',
    colors: { primary: '#FFD700', secondary: '#000000', accent: '#FFFFFF' },
    logoUrl: 'https://i.imgur.com/1q8q9q9.png',
    coach: 'Saints',
    rosterIds: ['p_skyz', 'p_estreal', 'p_kremp', 'p_mamba'],
    cdlPoints: 10,
    record: { overall: { wins: 1, losses: 0 }, hardpoint: { wins: 1, losses: 0 }, snd: { wins: 1, losses: 0 }, overload: { wins: 1, losses: 0 } }
  },
  {
    id: 'c9',
    name: 'Cloud9 New York',
    shortName: 'NY',
    location: 'New York',
    colors: { primary: '#00B2FF', secondary: '#000000', accent: '#FFFFFF' },
    logoUrl: 'https://i.imgur.com/2q8q9q9.png',
    coach: 'Dreal',
    rosterIds: ['p_afro', 'p_beans', 'p_mack', 'p_vivid'],
    cdlPoints: 5,
    record: { overall: { wins: 1, losses: 1 }, hardpoint: { wins: 2, losses: 1 }, snd: { wins: 1, losses: 1 }, overload: { wins: 0, losses: 1 } }
  },
  {
    id: 'ravens',
    name: 'Carolina Royal Ravens',
    shortName: 'CRR',
    location: 'Charlotte',
    colors: { primary: '#8B4789', secondary: '#000000', accent: '#A0A0A0' },
    logoUrl: 'https://i.imgur.com/6q8q9q9.png',
    coach: 'BrianSaintt',
    rosterIds: ['p_craze', 'p_slasher', 'p_lurqxx', 'p_nero'],
    cdlPoints: 5,
    record: { overall: { wins: 1, losses: 1 }, hardpoint: { wins: 1, losses: 2 }, snd: { wins: 1, losses: 1 }, overload: { wins: 0, losses: 0 } }
  },
  {
    id: 'falcons',
    name: 'Riyadh Falcons',
    shortName: 'RF',
    location: 'Riyadh',
    colors: { primary: '#00A86B', secondary: '#000000', accent: '#FFD700' },
    logoUrl: 'https://i.imgur.com/7q8q9q9.png',
    coach: 'Revan',
    rosterIds: ['p_cellium', 'p_exnid', 'p_pred', 'p_kismet'],
    cdlPoints: 5,
    record: { overall: { wins: 1, losses: 1 }, hardpoint: { wins: 0, losses: 2 }, snd: { wins: 0, losses: 1 }, overload: { wins: 1, losses: 0 } }
  },
  {
    id: 'paris',
    name: 'Paris Gentle Mates',
    shortName: 'PAR',
    location: 'Paris',
    colors: { primary: '#9D5CFF', secondary: '#000000', accent: '#F0E514' },
    logoUrl: 'https://i.imgur.com/0q8q9q9.png',
    coach: 'Mayhem',
    rosterIds: ['p_envoy', 'p_ghosty', 'p_neptune', 'p_sib'],
    cdlPoints: 0,
    record: { overall: { wins: 0, losses: 2 }, hardpoint: { wins: 0, losses: 2 }, snd: { wins: 1, losses: 2 }, overload: { wins: 0, losses: 2 } }
  },
  {
    id: 'miami',
    name: 'Miami Heretics',
    shortName: 'MIA',
    location: 'Miami',
    colors: { primary: '#FF6B00', secondary: '#000000', accent: '#FEDD00' },
    logoUrl: 'https://i.imgur.com/9q8q9q9.png',
    coach: 'Jorge',
    rosterIds: ['p_methodzsick', 'p_mettalz', 'p_renkor', 'p_super'],
    cdlPoints: 0,
    record: { overall: { wins: 0, losses: 2 }, hardpoint: { wins: 0, losses: 2 }, snd: { wins: 0, losses: 2 }, overload: { wins: 0, losses: 2 } }
  },
  {
    id: 'surge',
    name: 'Vancouver Surge',
    shortName: 'VAN',
    location: 'Vancouver',
    colors: { primary: '#1E90FF', secondary: '#000000', accent: '#FFFFFF' },
    logoUrl: 'https://i.imgur.com/123q9q9.png',
    coach: 'Atura',
    rosterIds: ['p_abe', 'p_gwinn', 'p_lqgend', 'p_lunarz'],
    cdlPoints: 0,
    record: { overall: { wins: 0, losses: 2 }, hardpoint: { wins: 0, losses: 2 }, snd: { wins: 0, losses: 2 }, overload: { wins: 0, losses: 2 } }
  },
];

// --- PLAYERS DATA GENERATOR ---

const generateStats = (role: PlayerRole, tier: 'Star' | 'High' | 'Solid', manualKd?: number) => {
  const isStar = tier === 'Star';
  const isHigh = tier === 'High';
  const isSolid = tier === 'Solid';

  let kd = manualKd || (isStar ? 1.25 : isHigh ? 1.10 : 0.98);
  if (!manualKd) kd += (Math.random() * 0.1) - 0.05;

  let kpr = 0;
  let dmg10m = 0;
  let hill = 0;
  
  if (role === 'Main AR' || role === 'Flex AR') {
    kpr = kd * (0.6 + Math.random() * 0.1);
    dmg10m = 4500 + (kd * 2000);
    hill = 45 + (Math.random() * 40);
  } else {
    kpr = kd * (0.7 + Math.random() * 0.15);
    dmg10m = 4800 + (kd * 2200);
    hill = role === 'Objective SMG' ? 90 + Math.random() * 40 : 50 + Math.random() * 30;
  }

  const sndKd = kd * (0.9 + Math.random() * 0.3);
  const sndKpr = sndKd * 0.75;
  const firstBlood = role.includes('SMG') ? 15 + Math.random() * 10 : 8 + Math.random() * 8;

  return {
    kd,
    kpr,
    dmgPer10min: dmg10m,
    slayerRating: 70 + (kd * 25),
    bpRating: (kd - 0.5) * 2,
    hpKd: kd + (Math.random() * 0.1 - 0.05),
    hpKp10m: role.includes('SMG') ? 22 + Math.random() * 8 : 18 + Math.random() * 6,
    hpDmg10m: dmg10m,
    hillTimeAvg: hill,
    hillKd: kd - 0.05,
    sndKd,
    sndKpr,
    openingDuelWinPct: 45 + (kd * 10),
    firstBloodPct: firstBlood,
    clutchPct: 15 + Math.random() * 20,
    plantsPerMatch: role === 'Objective SMG' ? 1.5 + Math.random() : 0.5 + Math.random(),
    ovlKd: kd + (Math.random() * 0.15 - 0.07),
    ovlKp10m: role.includes('SMG') ? 20 + Math.random() * 5 : 16 + Math.random() * 5,
    ovlDmg10m: dmg10m - 200,
    ovlObjectiveTier: ((kd > 1.1 && hill > 60) ? 'S' : (kd > 1.0) ? 'A' : 'B') as ObjectiveTier,
    ovlCaptures: role === 'Objective SMG' ? 3 + Math.random() * 3 : 1 + Math.random() * 2,
    ovlTradeEff: 85 + (kd * 5)
  };
};

const create = (id: string, alias: string, name: string, teamId: string, role: PlayerRole, tier: 'Star' | 'High' | 'Solid', manualKd?: number): Player => ({
  id, alias, name, teamId, role,
  image: `https://ui-avatars.com/api/?name=${alias}&background=random&size=500`,
  stats: generateStats(role, tier, manualKd)
});

export const PLAYERS: Player[] = [
  // OpTic Texas
  create('p_shotzzy', 'Shotzzy', 'Anthony Cuevas-Castro', 'optic', 'Entry SMG', 'Star', 1.32),
  create('p_dashy', 'Dashy', 'Brandon Otell', 'optic', 'Main AR', 'Star', 1.28),
  create('p_huke', 'Huke', 'Cuyler Garland', 'optic', 'Flex AR', 'High', 1.05),
  create('p_mercules', 'Mercules', 'Mason Ramsey', 'optic', 'Objective SMG', 'High', 1.02),

  // LA Thieves
  create('p_abezy', 'aBeZy', 'Tyler Pharris', 'thieves', 'Entry SMG', 'Star', 1.15),
  create('p_kenny', 'Kenny', 'Kenneth Williams', 'thieves', 'Main AR', 'High', 1.08),
  create('p_scrap', 'Scrap', 'Thomas Ernst', 'thieves', 'Flex AR', 'Star', 1.35),
  create('p_hydra', 'HyDra', 'Paco Rusiewiez', 'thieves', 'Objective SMG', 'Star', 1.30),

  // FaZe Vegas
  create('p_simp', 'Simp', 'Chris Lehr', 'faze', 'Entry SMG', 'Star', 1.28),
  create('p_drazah', 'Drazah', 'Zack Jordan', 'faze', 'Main AR', 'High', 1.12),
  create('p_04', '04', 'Jovan Rodriguez', 'faze', 'Objective SMG', 'High', 1.05),
  create('p_abuzah', 'Abuzah', 'Jordan François', 'faze', 'Flex AR', 'High', 1.10),

  // Toronto KOI
  create('p_cleanx', 'CleanX', 'Tobias Juul Jønsson', 'ultra', 'Entry SMG', 'High', 1.10),
  create('p_insight', 'Insight', 'Adam Duffin', 'ultra', 'Main AR', 'High', 1.08),
  create('p_joedeceives', 'JoeDeceives', 'Joseph Soto', 'ultra', 'Flex AR', 'Solid', 1.02),
  create('p_reeal', 'ReeaL', 'José Manuel Fernández', 'ultra', 'Objective SMG', 'Solid', 0.99),

  // Boston Breach
  create('p_snoopy', 'Snoopy', 'Eric Pérez Lozano', 'breach', 'Objective SMG', 'Solid', 1.04),
  create('p_purj', 'Purj', 'Evan Perez', 'breach', 'Flex AR', 'Solid', 0.95),
  create('p_cammy', 'Cammy', 'Cameron McKilligan', 'breach', 'Entry SMG', 'High', 1.01),
  create('p_nastie', 'Nastie', 'Byron Plumridge', 'breach', 'Main AR', 'Solid', 0.98),

  // Cloud9 NY
  create('p_afro', 'Afro', 'Marcus Reid', 'c9', 'Entry SMG', 'High', 1.06),
  create('p_beans', 'Beans', 'Ben McMellon', 'c9', 'Main AR', 'Solid', 1.03),
  create('p_mack', 'Mack', 'Makenzie Kelley', 'c9', 'Flex AR', 'Solid', 0.97),
  create('p_vivid', 'Vivid', 'Reece Drost', 'c9', 'Objective SMG', 'Solid', 0.95),

  // G2 Minnesota
  create('p_skyz', 'Skyz', 'Cesar Bueno', 'g2', 'Main AR', 'High', 1.10),
  create('p_estreal', 'Estreal', 'Justice McMillan', 'g2', 'Entry SMG', 'Solid', 1.02),
  create('p_kremp', 'Kremp', 'Kyle Haworth', 'g2', 'Flex AR', 'Solid', 0.98),
  create('p_mamba', 'Mamba', 'Paul Solano', 'g2', 'Objective SMG', 'Solid', 0.92),

  // Miami Heretics
  create('p_methodzsick', 'MethodZsick', 'Zack Mantel', 'miami', 'Entry SMG', 'Solid', 0.96),
  create('p_mettalz', 'MettalZ', 'Adrian Serrano', 'miami', 'Main AR', 'Solid', 1.04),
  create('p_renkor', 'RenKoR', 'David Isern', 'miami', 'Flex AR', 'High', 1.12), // Rookie of the Year boost
  create('p_super', 'SupeR', 'Diego Escudero', 'miami', 'Objective SMG', 'Solid', 0.98),

  // Paris Gentle Mates
  create('p_envoy', 'Envoy', 'Dylan Hannon', 'paris', 'Entry SMG', 'High', 1.05),
  create('p_ghosty', 'Ghosty', 'Daniel Rothe', 'paris', 'Main AR', 'High', 1.15),
  create('p_neptune', 'Neptune', 'Travis McCloud', 'paris', 'Flex AR', 'Solid', 0.98),
  create('p_sib', 'Sib', 'Daunte Gray', 'paris', 'Objective SMG', 'High', 1.10),

  // Carolina Royal Ravens
  create('p_craze', 'Craze', 'Jay Mallhi', 'ravens', 'Entry SMG', 'Solid', 0.95),
  create('p_slasher', 'SlasheR', 'Austin Liddicoat', 'ravens', 'Main AR', 'High', 1.05),
  create('p_lurqxx', 'Lurqxx', 'Luis Ayala', 'ravens', 'Flex AR', 'Solid', 0.92),
  create('p_nero', 'Nero', 'Dylan Koch', 'ravens', 'Objective SMG', 'Solid', 1.01),

  // Riyadh Falcons
  create('p_cellium', 'Cellium', 'McArthur Jovel', 'falcons', 'Main AR', 'Star', 1.25),
  create('p_exnid', 'Exnid', 'Faisal Al-Harbi', 'falcons', 'Entry SMG', 'Solid', 0.94),
  create('p_pred', 'Pred', 'Haitham Alshukairi', 'falcons', 'Flex AR', 'Star', 1.18),
  create('p_kismet', 'KiSMET', 'Matthew Tinsley', 'falcons', 'Objective SMG', 'High', 0.99),

  // Vancouver Surge
  create('p_abe', 'Abe', 'Ronald Abraham', 'surge', 'Entry SMG', 'Solid', 0.95),
  create('p_gwinn', 'Gwinn', 'Isiah Gwinn', 'surge', 'Main AR', 'High', 1.12),
  create('p_lqgend', 'Lqgend', 'Kaci Sabri', 'surge', 'Flex AR', 'High', 1.08),
  create('p_lunarz', 'Lunarz', 'Noah Whillock', 'surge', 'Objective SMG', 'Solid', 0.97),
];

// --- MATCH DATA (Opening Weekend & Week 2) ---
export const MOCK_MATCHES: Match[] = [
  // --- OPENING WEEKEND (Dec 5-7, 2025) ---
  // Thursday
  {
    id: 'm_wk1_1', eventId: 'kickoff', teamAId: 'optic', teamBId: 'falcons', scoreA: 3, scoreB: 1, status: 'COMPLETED', startTime: 'Dec 5, 2025', stage: 1,
    details: { maps: [
      { mapName: 'Skyline', mode: 'Hardpoint', scoreA: 250, scoreB: 218, duration: '12:00' },
      { mapName: 'Gala', mode: 'Search & Destroy', scoreA: 6, scoreB: 4, duration: '15:30' },
      { mapName: 'Redcard', mode: 'Overload', scoreA: 2, scoreB: 3, duration: '11:45' },
      { mapName: 'Babylon', mode: 'Hardpoint', scoreA: 250, scoreB: 198, duration: '10:20' }
    ], mvpPlayerId: 'p_shotzzy' }
  },
  {
    id: 'm_wk1_2', eventId: 'kickoff', teamAId: 'thieves', teamBId: 'surge', scoreA: 3, scoreB: 0, status: 'COMPLETED', startTime: 'Dec 5, 2025', stage: 1,
    details: { maps: [
      { mapName: 'Raid', mode: 'Hardpoint', scoreA: 250, scoreB: 180, duration: '11:10' },
      { mapName: 'Redcard', mode: 'Search & Destroy', scoreA: 6, scoreB: 2, duration: '13:00' },
      { mapName: 'Skyline', mode: 'Overload', scoreA: 3, scoreB: 0, duration: '08:50' }
    ], mvpPlayerId: 'p_hydra' }
  },
  {
    id: 'm_wk1_3', eventId: 'kickoff', teamAId: 'faze', teamBId: 'ravens', scoreA: 3, scoreB: 2, status: 'COMPLETED', startTime: 'Dec 5, 2025', stage: 1,
    details: { maps: [
      { mapName: 'Pit', mode: 'Hardpoint', scoreA: 250, scoreB: 220, duration: '13:45' },
      { mapName: 'Babylon', mode: 'Search & Destroy', scoreA: 5, scoreB: 6, duration: '18:10' },
      { mapName: 'Redcard', mode: 'Overload', scoreA: 3, scoreB: 1, duration: '10:30' },
      { mapName: 'Skyline', mode: 'Hardpoint', scoreA: 240, scoreB: 250, duration: '14:20' },
      { mapName: 'Gala', mode: 'Search & Destroy', scoreA: 6, scoreB: 4, duration: '16:00' }
    ], mvpPlayerId: 'p_simp' }
  },
  {
    id: 'm_wk1_4', eventId: 'kickoff', teamAId: 'ultra', teamBId: 'paris', scoreA: 3, scoreB: 1, status: 'COMPLETED', startTime: 'Dec 5, 2025', stage: 1,
    details: { maps: [
      { mapName: 'Babylon', mode: 'Hardpoint', scoreA: 250, scoreB: 195, duration: '11:50' },
      { mapName: 'Redcard', mode: 'Search & Destroy', scoreA: 5, scoreB: 6, duration: '17:30' },
      { mapName: 'Pit', mode: 'Overload', scoreA: 3, scoreB: 1, duration: '09:40' },
      { mapName: 'Raid', mode: 'Hardpoint', scoreA: 250, scoreB: 210, duration: '12:15' }
    ], mvpPlayerId: 'p_cleanx' }
  },
  // Friday
  {
    id: 'm_wk1_5', eventId: 'kickoff', teamAId: 'breach', teamBId: 'c9', scoreA: 3, scoreB: 2, status: 'COMPLETED', startTime: 'Dec 6, 2025', stage: 1,
    details: { maps: [
      { mapName: 'Skyline', mode: 'Hardpoint', scoreA: 250, scoreB: 232, duration: '14:00' },
      { mapName: 'Gala', mode: 'Search & Destroy', scoreA: 3, scoreB: 6, duration: '13:45' },
      { mapName: 'Redcard', mode: 'Overload', scoreA: 3, scoreB: 2, duration: '11:10' },
      { mapName: 'Pit', mode: 'Hardpoint', scoreA: 245, scoreB: 250, duration: '15:20' },
      { mapName: 'Babylon', mode: 'Search & Destroy', scoreA: 6, scoreB: 5, duration: '19:00' }
    ], mvpPlayerId: 'p_cammy' }
  },
  {
    id: 'm_wk1_6', eventId: 'kickoff', teamAId: 'g2', teamBId: 'miami', scoreA: 3, scoreB: 0, status: 'COMPLETED', startTime: 'Dec 6, 2025', stage: 1,
    details: { maps: [
      { mapName: 'Raid', mode: 'Hardpoint', scoreA: 250, scoreB: 190, duration: '11:30' },
      { mapName: 'Redcard', mode: 'Search & Destroy', scoreA: 6, scoreB: 3, duration: '14:20' },
      { mapName: 'Skyline', mode: 'Overload', scoreA: 3, scoreB: 1, duration: '09:55' }
    ], mvpPlayerId: 'p_skyz' }
  },
  // Saturday
  {
    id: 'm_wk1_7', eventId: 'kickoff', teamAId: 'optic', teamBId: 'thieves', scoreA: 3, scoreB: 2, status: 'COMPLETED', startTime: 'Dec 7, 2025', stage: 1,
    details: { maps: [
      { mapName: 'Babylon', mode: 'Hardpoint', scoreA: 248, scoreB: 250, duration: '15:45' },
      { mapName: 'Gala', mode: 'Search & Destroy', scoreA: 6, scoreB: 4, duration: '16:20' },
      { mapName: 'Pit', mode: 'Overload', scoreA: 2, scoreB: 3, duration: '12:10' },
      { mapName: 'Skyline', mode: 'Hardpoint', scoreA: 250, scoreB: 210, duration: '13:05' },
      { mapName: 'Redcard', mode: 'Search & Destroy', scoreA: 6, scoreB: 5, duration: '18:50' }
    ], mvpPlayerId: 'p_shotzzy' }
  },
  {
    id: 'm_wk1_8', eventId: 'kickoff', teamAId: 'faze', teamBId: 'ultra', scoreA: 3, scoreB: 1, status: 'COMPLETED', startTime: 'Dec 7, 2025', stage: 1,
    details: { maps: [
      { mapName: 'Raid', mode: 'Hardpoint', scoreA: 250, scoreB: 225, duration: '13:30' },
      { mapName: 'Babylon', mode: 'Search & Destroy', scoreA: 4, scoreB: 6, duration: '15:15' },
      { mapName: 'Redcard', mode: 'Overload', scoreA: 3, scoreB: 0, duration: '08:45' },
      { mapName: 'Pit', mode: 'Hardpoint', scoreA: 250, scoreB: 198, duration: '11:20' }
    ], mvpPlayerId: 'p_drazah' }
  },
  // Sunday
  {
    id: 'm_wk1_9', eventId: 'kickoff', teamAId: 'falcons', teamBId: 'surge', scoreA: 3, scoreB: 1, status: 'COMPLETED', startTime: 'Dec 7, 2025', stage: 1,
    details: { maps: [
      { mapName: 'Skyline', mode: 'Hardpoint', scoreA: 250, scoreB: 200, duration: '12:00' },
      { mapName: 'Redcard', mode: 'Search & Destroy', scoreA: 6, scoreB: 4, duration: '14:30' },
      { mapName: 'Pit', mode: 'Overload', scoreA: 1, scoreB: 3, duration: '10:45' },
      { mapName: 'Babylon', mode: 'Hardpoint', scoreA: 250, scoreB: 220, duration: '13:10' }
    ], mvpPlayerId: 'p_pred' }
  },
  {
    id: 'm_wk1_10', eventId: 'kickoff', teamAId: 'ravens', teamBId: 'paris', scoreA: 3, scoreB: 2, status: 'COMPLETED', startTime: 'Dec 7, 2025', stage: 1,
    details: { maps: [
      { mapName: 'Raid', mode: 'Hardpoint', scoreA: 250, scoreB: 230, duration: '14:10' },
      { mapName: 'Gala', mode: 'Search & Destroy', scoreA: 4, scoreB: 6, duration: '16:00' },
      { mapName: 'Redcard', mode: 'Overload', scoreA: 3, scoreB: 2, duration: '12:30' },
      { mapName: 'Pit', mode: 'Hardpoint', scoreA: 210, scoreB: 250, duration: '13:40' },
      { mapName: 'Babylon', mode: 'Search & Destroy', scoreA: 6, scoreB: 5, duration: '18:20' }
    ], mvpPlayerId: 'p_nero' }
  },
  {
    id: 'm_wk1_11', eventId: 'kickoff', teamAId: 'c9', teamBId: 'miami', scoreA: 3, scoreB: 0, status: 'COMPLETED', startTime: 'Dec 7, 2025', stage: 1,
    details: { maps: [
      { mapName: 'Skyline', mode: 'Hardpoint', scoreA: 250, scoreB: 210, duration: '12:45' },
      { mapName: 'Redcard', mode: 'Search & Destroy', scoreA: 6, scoreB: 2, duration: '13:20' },
      { mapName: 'Babylon', mode: 'Overload', scoreA: 3, scoreB: 1, duration: '09:50' }
    ], mvpPlayerId: 'p_beans' }
  },

  // --- UPCOMING MATCHES (Week 2 - Dec 12-14) ---
  // Thursday Dec 12
  { id: 'm_wk2_1', eventId: 'major_1', teamAId: 'optic', teamBId: 'breach', scoreA: 0, scoreB: 0, status: 'UPCOMING', startTime: 'Dec 12, 3:00 PM EST', stage: 1 },
  { id: 'm_wk2_2', eventId: 'major_1', teamAId: 'thieves', teamBId: 'g2', scoreA: 0, scoreB: 0, status: 'UPCOMING', startTime: 'Dec 12, 5:00 PM EST', stage: 1 },
  { id: 'm_wk2_3', eventId: 'major_1', teamAId: 'faze', teamBId: 'c9', scoreA: 0, scoreB: 0, status: 'UPCOMING', startTime: 'Dec 12, 7:00 PM EST', stage: 1 },
  { id: 'm_wk2_4', eventId: 'major_1', teamAId: 'ultra', teamBId: 'ravens', scoreA: 0, scoreB: 0, status: 'UPCOMING', startTime: 'Dec 12, 9:00 PM EST', stage: 1 },
  // Friday Dec 13
  { id: 'm_wk2_5', eventId: 'major_1', teamAId: 'miami', teamBId: 'surge', scoreA: 0, scoreB: 0, status: 'UPCOMING', startTime: 'Dec 13, 3:00 PM EST', stage: 1 },
  { id: 'm_wk2_6', eventId: 'major_1', teamAId: 'paris', teamBId: 'falcons', scoreA: 0, scoreB: 0, status: 'UPCOMING', startTime: 'Dec 13, 5:00 PM EST', stage: 1 },
  { id: 'm_wk2_7', eventId: 'major_1', teamAId: 'optic', teamBId: 'thieves', scoreA: 0, scoreB: 0, status: 'UPCOMING', startTime: 'Dec 13, 7:00 PM EST', stage: 1 },
  { id: 'm_wk2_8', eventId: 'major_1', teamAId: 'breach', teamBId: 'faze', scoreA: 0, scoreB: 0, status: 'UPCOMING', startTime: 'Dec 13, 9:00 PM EST', stage: 1 },
  // Saturday Dec 14
  { id: 'm_wk2_9', eventId: 'major_1', teamAId: 'g2', teamBId: 'ultra', scoreA: 0, scoreB: 0, status: 'UPCOMING', startTime: 'Dec 14, 2:00 PM EST', stage: 1 },
  { id: 'm_wk2_10', eventId: 'major_1', teamAId: 'c9', teamBId: 'ravens', scoreA: 0, scoreB: 0, status: 'UPCOMING', startTime: 'Dec 14, 4:00 PM EST', stage: 1 },
  { id: 'm_wk2_11', eventId: 'major_1', teamAId: 'optic', teamBId: 'faze', scoreA: 0, scoreB: 0, status: 'UPCOMING', startTime: 'Dec 14, 6:00 PM EST', stage: 1 }, // Placeholder for Winners Finals context
  { id: 'm_wk2_12', eventId: 'major_1', teamAId: 'thieves', teamBId: 'ultra', scoreA: 0, scoreB: 0, status: 'UPCOMING', startTime: 'Dec 14, 8:00 PM EST', stage: 1 }, // Placeholder for Losers Finals context
  // Sunday Dec 15
  { id: 'm_wk2_13', eventId: 'major_1', teamAId: 'optic', teamBId: 'faze', scoreA: 0, scoreB: 0, status: 'UPCOMING', startTime: 'Dec 15, 4:00 PM EST', stage: 1 } // Grand Finals
];