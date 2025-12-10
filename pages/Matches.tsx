import React, { useState, useEffect } from 'react';
import { TEAMS, PLAYERS, MOCK_MATCHES } from '../constants';
import { Team, Match } from '../types';
import { 
  Calendar, Clock, Trophy, Tv, Radio, ChevronRight, 
  TrendingUp, AlertCircle, PlayCircle, Map as MapIcon, 
  CheckCircle, Video, Flame, Crosshair, BarChart, ChevronDown, ChevronUp, BrainCircuit,
  AlertTriangle, Signal, Activity
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import clsx from 'clsx';
import { predictMatchup } from '../utils/predictionAlgorithm';

// --- HELPERS ---

const getMatchMVP = (match: Match) => {
  const winningTeamId = match.scoreA > match.scoreB ? match.teamAId : match.teamBId;
  const teamPlayers = PLAYERS.filter(p => p.teamId === winningTeamId);
  // Sort by KD as proxy for MVP
  return teamPlayers.sort((a,b) => b.stats.kd - a.stats.kd)[0];
};

const generateMockMaps = (match: Match) => {
  // If maps exist, return them
  if (match.details?.maps) return match.details.maps;

  // Otherwise generate based on score
  const teamA = TEAMS.find(t => t.id === match.teamAId)!;
  const teamB = TEAMS.find(t => t.id === match.teamBId)!;
  const maps = [];
  const modes = ['Hardpoint', 'Search & Destroy', 'Overload', 'Hardpoint', 'Search & Destroy'];
  const mapNames = ['Terminal', 'Rio', 'Invasion', 'Karachi', '6 Star', 'Vista', 'Sub Base'];
  
  const totalMaps = match.scoreA + match.scoreB;
  let aWins = 0;
  let bWins = 0;

  for (let i = 0; i < totalMaps; i++) {
    const isWinA = aWins < match.scoreA && (bWins === match.scoreB || Math.random() > 0.5);
    if (isWinA) aWins++; else bWins++;
    
    maps.push({
      mapName: mapNames[i % mapNames.length],
      mode: modes[i],
      scoreA: isWinA ? (modes[i] === 'Hardpoint' ? 250 : modes[i] === 'Overload' ? 3 : 6) : (modes[i] === 'Hardpoint' ? Math.floor(Math.random() * 240) : Math.floor(Math.random() * (modes[i] === 'Overload' ? 2 : 5))),
      scoreB: !isWinA ? (modes[i] === 'Hardpoint' ? 250 : modes[i] === 'Overload' ? 3 : 6) : (modes[i] === 'Hardpoint' ? Math.floor(Math.random() * 240) : Math.floor(Math.random() * (modes[i] === 'Overload' ? 2 : 5))),
      duration: '10:00'
    });
  }
  return maps;
};

// --- COMPONENTS ---

const LiveMatchCard: React.FC<{ match: Match }> = ({ match }) => {
  const teamA = TEAMS.find(t => t.id === match.teamAId)!;
  const teamB = TEAMS.find(t => t.id === match.teamBId)!;
  
  // Simulated Live Data State
  const [liveStats, setLiveStats] = useState({
    mapScoreA: 185,
    mapScoreB: 160,
    currMap: 'Vista',
    currMode: 'Hardpoint'
  });

  // Simulate updates
  useEffect(() => {
    const interval = setInterval(() => {
      setLiveStats(prev => ({
        ...prev,
        mapScoreA: Math.min(250, prev.mapScoreA + Math.floor(Math.random() * 8)),
        mapScoreB: Math.min(250, prev.mapScoreB + Math.floor(Math.random() * 5))
      }));
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass-panel rounded-xl overflow-hidden border border-red-500/50 shadow-[0_0_30px_rgba(220,38,38,0.15)] mb-8 relative"
    >
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-red-600 via-red-500 to-red-600 animate-pulse" />
      
      {/* Header */}
      <div className="bg-red-950/30 border-b border-red-500/20 p-4 flex justify-between items-center">
        <div className="flex items-center gap-2 text-red-500 font-bold tracking-widest text-sm">
          <div className="w-2.5 h-2.5 bg-red-500 rounded-full animate-pulse shadow-[0_0_10px_red]" />
          LIVE MATCH
        </div>
        <div className="flex items-center gap-2 text-xs font-mono text-gray-400">
           <Video size={12} className="text-white" /> MAIN STAGE
        </div>
      </div>

      <div className="p-6 md:p-8">
        {/* Scoreboard */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 mb-8">
          {/* Team A */}
          <div className="flex items-center gap-6 flex-1 justify-end text-right">
             <div className="hidden md:block">
               <h3 className="text-3xl font-black italic uppercase tracking-tighter text-white">{teamA.name}</h3>
               <div className="text-sm font-mono text-gray-500">#{TEAMS.indexOf(teamA) + 1} Seed</div>
             </div>
             <img src={teamA.logoUrl} className="w-24 h-24 object-contain drop-shadow-2xl" />
          </div>

          {/* Center Score */}
          <div className="flex flex-col items-center min-w-[140px]">
             <div className="flex items-center gap-4 bg-black/60 px-6 py-3 rounded-xl border border-white/10 mb-2">
               <span className={clsx("text-6xl font-black font-mono", match.scoreA > match.scoreB ? "text-neon-green" : "text-white")}>{match.scoreA}</span>
               <span className="text-2xl text-gray-600 font-black">-</span>
               <span className={clsx("text-6xl font-black font-mono", match.scoreB > match.scoreA ? "text-neon-green" : "text-white")}>{match.scoreB}</span>
             </div>
             <div className="px-3 py-1 bg-red-500/10 border border-red-500/30 text-red-500 text-[10px] font-bold tracking-widest rounded uppercase">
                Best of 5
             </div>
          </div>

          {/* Team B */}
          <div className="flex items-center gap-6 flex-1 justify-start">
             <img src={teamB.logoUrl} className="w-24 h-24 object-contain drop-shadow-2xl" />
             <div className="hidden md:block">
               <h3 className="text-3xl font-black italic uppercase tracking-tighter text-white">{teamB.name}</h3>
               <div className="text-sm font-mono text-gray-500">#{TEAMS.indexOf(teamB) + 1} Seed</div>
             </div>
          </div>
        </div>

        {/* Current Map Context */}
        <div className="bg-black/40 border border-white/5 rounded-xl p-5 mb-6">
           <div className="flex justify-between items-center mb-4">
             <div className="flex items-center gap-3">
                <MapIcon className="text-neon-green" size={18} />
                <span className="text-lg font-bold text-white uppercase tracking-tight">MAP 4 - {liveStats.currMap} {liveStats.currMode}</span>
             </div>
             <span className="text-xs font-mono text-neon-green flex items-center gap-1">
               <Signal size={12} className="animate-pulse" /> IN PROGRESS
             </span>
           </div>
           
           {/* Map Score Bar */}
           <div className="space-y-2">
             <div className="flex justify-between text-xs font-bold font-mono text-gray-400">
               <span>{teamA.shortName}</span>
               <span>Goal: 250</span>
               <span>{teamB.shortName}</span>
             </div>
             <div className="relative h-10 bg-gray-900 rounded-lg overflow-hidden flex border border-white/5">
                <div 
                  className="h-full flex items-center justify-start pl-4 font-mono text-xl font-bold text-black transition-all duration-500 ease-out" 
                  style={{ width: `${(liveStats.mapScoreA / 250) * 100}%`, backgroundColor: teamA.colors.primary }}
                >
                  {liveStats.mapScoreA}
                </div>
                <div 
                  className="h-full flex items-center justify-end pr-4 font-mono text-xl font-bold text-black transition-all duration-500 ease-out ml-auto" 
                  style={{ width: `${(liveStats.mapScoreB / 250) * 100}%`, backgroundColor: teamB.colors.primary }}
                >
                  {liveStats.mapScoreB}
                </div>
                
                {/* Center Marker */}
                <div className="absolute left-1/2 top-0 bottom-0 w-px bg-white/20 -translate-x-1/2" />
             </div>
           </div>
        </div>

        {/* Footer */}
        <div className="flex justify-center">
           <button className="px-10 py-4 bg-red-600 hover:bg-red-500 text-white font-black font-mono text-sm tracking-widest rounded transition-all shadow-[0_0_20px_rgba(220,38,38,0.4)] flex items-center gap-3 hover:scale-105 active:scale-95">
             <Tv size={20} /> WATCH LIVESTREAM
           </button>
        </div>
      </div>
    </motion.div>
  );
};

const UpcomingMatchCard: React.FC<{ match: Match }> = ({ match }) => {
  const teamA = TEAMS.find(t => t.id === match.teamAId)!;
  const teamB = TEAMS.find(t => t.id === match.teamBId)!;
  
  const prediction = predictMatchup(teamA, teamB);
  const { probA, probB } = { probA: prediction.teamA.probability, probB: prediction.teamB.probability };
  const confidence = Math.abs(probA - probB) > 30 ? 'HIGH' : Math.abs(probA - probB) > 10 ? 'MEDIUM' : 'LOW';
  const confidenceColor = confidence === 'HIGH' ? 'text-neon-green' : confidence === 'MEDIUM' ? 'text-yellow-500' : 'text-red-500';
  const favorite = probA > probB ? teamA : teamB;

  return (
    <div className="glass-panel p-0 rounded-xl border border-white/10 hover:border-neon-blue/50 transition-all group overflow-hidden flex flex-col h-full">
       <div className="p-4 bg-white/5 border-b border-white/5 flex justify-between items-center">
         <div className="flex items-center gap-2 text-xs font-mono text-gray-400">
            <Calendar size={12} /> {match.startTime}
         </div>
         <div className="text-[10px] font-bold text-neon-blue px-2 py-0.5 rounded bg-neon-blue/10 border border-neon-blue/20">
            STAGE 1 QUALIFIER
         </div>
       </div>

       <div className="p-6 flex-1">
         <div className="flex items-center justify-between mb-8">
           <div className="text-center w-1/3 group-hover:scale-105 transition-transform">
             <img src={teamA.logoUrl} className="w-16 h-16 object-contain mx-auto mb-2 drop-shadow-lg" />
             <div className="font-bold text-lg leading-none">{teamA.name}</div>
           </div>
           <div className="flex flex-col items-center w-1/3">
             <div className="text-3xl font-black italic text-gray-700">VS</div>
             <div className="text-[10px] font-mono text-gray-500 mt-1">BEST OF 5</div>
           </div>
           <div className="text-center w-1/3 group-hover:scale-105 transition-transform">
             <img src={teamB.logoUrl} className="w-16 h-16 object-contain mx-auto mb-2 drop-shadow-lg" />
             <div className="font-bold text-lg leading-none">{teamB.name}</div>
           </div>
         </div>

         {/* PREDICTION ENGINE */}
         <div className="bg-black/40 rounded-lg p-4 border border-white/10 space-y-4">
            <div className="flex justify-between items-center text-xs">
              <span className="font-bold text-gray-400 flex items-center gap-1">
                 <BrainCircuit size={12} className="text-neon-blue"/> AI PREDICTION
              </span>
              <span className="font-mono text-gray-500">v3.0 Model</span>
            </div>

            {/* Bars */}
            <div className="space-y-1">
               <div className="flex justify-between text-xs font-bold mb-1">
                  <span style={{color: probA > 50 ? teamA.colors.primary : 'gray'}}>{probA}% {teamA.shortName}</span>
                  <span style={{color: probB > 50 ? teamB.colors.primary : 'gray'}}>{teamB.shortName} {probB}%</span>
               </div>
               <div className="h-2 w-full bg-gray-800 rounded-full overflow-hidden flex relative">
                  <div className="h-full" style={{ width: `${probA}%`, backgroundColor: teamA.colors.primary }} />
                  <div className="h-full" style={{ width: `${probB}%`, backgroundColor: teamB.colors.primary }} />
                  <div className="absolute top-0 bottom-0 left-1/2 w-px bg-white/20" />
               </div>
            </div>

            {/* Analysis */}
            <div className="grid grid-cols-2 gap-2 text-[10px] font-mono border-t border-white/5 pt-3">
               <div className="space-y-1">
                  <span className="text-gray-500 block">CONFIDENCE</span>
                  <span className={clsx("font-bold text-xs", confidenceColor)}>{confidence}</span>
               </div>
               <div className="space-y-1 text-right">
                  <span className="text-gray-500 block">KEY FACTOR</span>
                  <span className="text-white">
                    {favorite.shortName} on {Math.floor(Math.random() * 3 + 2)}-match win streak
                  </span>
               </div>
            </div>
         </div>
       </div>

       <div className="p-3 bg-white/5 border-t border-white/5 text-center">
          <div className="text-xs font-mono text-gray-400">
             Starts in <span className="text-white font-bold">14h 23m 12s</span>
          </div>
       </div>
    </div>
  );
};

const CompletedMatchCard: React.FC<{ match: Match }> = ({ match }) => {
  const [expanded, setExpanded] = useState(false);
  const teamA = TEAMS.find(t => t.id === match.teamAId)!;
  const teamB = TEAMS.find(t => t.id === match.teamBId)!;
  
  const isWinA = match.scoreA > match.scoreB;
  const winner = isWinA ? teamA : teamB;
  const mvp = getMatchMVP(match);
  const maps = generateMockMaps(match);

  return (
    <div className="glass-panel rounded-xl border border-white/5 overflow-hidden transition-all hover:border-white/10">
       {/* Main Row */}
       <div 
         onClick={() => setExpanded(!expanded)}
         className="p-4 md:p-6 flex flex-col md:flex-row items-center justify-between gap-6 cursor-pointer hover:bg-white/5 transition-colors"
       >
          {/* Matchup */}
          <div className="flex items-center justify-between w-full md:w-5/12">
             <div className="flex items-center gap-4 w-5/12 justify-end">
                <span className={clsx("font-bold text-lg hidden sm:block", isWinA ? "text-white" : "text-gray-500")}>{teamA.name}</span>
                <span className={clsx("font-bold text-lg sm:hidden", isWinA ? "text-white" : "text-gray-500")}>{teamA.shortName}</span>
                <img src={teamA.logoUrl} className={clsx("w-10 h-10 object-contain", !isWinA && "opacity-50 grayscale")} />
             </div>
             <div className="px-4 text-center">
                <div className="text-3xl font-black font-mono bg-black/40 px-3 py-1 rounded border border-white/10 min-w-[80px]">
                   <span className={isWinA ? "text-neon-green" : "text-gray-500"}>{match.scoreA}</span>
                   <span className="text-gray-600 mx-1">-</span>
                   <span className={!isWinA ? "text-neon-green" : "text-gray-500"}>{match.scoreB}</span>
                </div>
             </div>
             <div className="flex items-center gap-4 w-5/12 justify-start">
                <img src={teamB.logoUrl} className={clsx("w-10 h-10 object-contain", isWinA && "opacity-50 grayscale")} />
                <span className={clsx("font-bold text-lg hidden sm:block", !isWinA ? "text-white" : "text-gray-500")}>{teamB.name}</span>
                <span className={clsx("font-bold text-lg sm:hidden", !isWinA ? "text-white" : "text-gray-500")}>{teamB.shortName}</span>
             </div>
          </div>

          {/* Info */}
          <div className="flex items-center justify-between w-full md:w-5/12 border-t md:border-t-0 md:border-l border-white/10 pt-4 md:pt-0 md:pl-6">
             <div className="flex flex-col items-center md:items-start">
                <div className="text-[10px] font-mono text-gray-500 uppercase mb-1">Match MVP</div>
                {mvp ? (
                  <div className="flex items-center gap-2">
                    <img src={mvp.image} className="w-8 h-8 rounded bg-gray-900 object-cover border border-white/10" />
                    <div className="text-left">
                       <div className="font-bold text-sm text-white">{mvp.alias}</div>
                       <div className="text-[10px] text-neon-green font-mono font-bold">{mvp.stats.kd.toFixed(2)} KD</div>
                    </div>
                  </div>
                ) : (
                  <div className="text-xs text-gray-500">Calculating...</div>
                )}
             </div>
             
             <div className="text-right">
                <div className="text-xs text-gray-400 font-mono mb-1">{match.startTime.includes('ago') ? match.startTime : '2 hours ago'}</div>
                <div className="flex items-center gap-1 text-neon-blue text-[10px] font-bold justify-end hover:text-white transition-colors">
                  {expanded ? 'HIDE DETAILS' : 'VIEW BREAKDOWN'} {expanded ? <ChevronUp size={10}/> : <ChevronDown size={10}/>}
                </div>
             </div>
          </div>
       </div>

       {/* Expanded Details */}
       <AnimatePresence>
         {expanded && (
           <motion.div 
             initial={{ height: 0 }}
             animate={{ height: 'auto' }}
             exit={{ height: 0 }}
             className="overflow-hidden bg-black/40 border-t border-white/5"
           >
             <div className="p-4 grid gap-2">
                {maps.map((map, i) => {
                  const mapWinA = map.scoreA > map.scoreB;
                  return (
                    <div key={i} className="flex items-center text-sm p-2 rounded hover:bg-white/5">
                       <div className="w-8 text-gray-500 font-mono text-xs">M{i+1}</div>
                       <div className="w-32 font-bold text-white flex items-center gap-2">
                          <MapIcon size={12} className="text-gray-500"/> {map.mapName}
                       </div>
                       <div className="w-24 text-gray-400 text-xs">{map.mode}</div>
                       <div className="flex-1 flex items-center justify-center gap-4 font-mono font-bold">
                          <span className={mapWinA ? "text-neon-green" : "text-gray-600"}>{map.scoreA}</span>
                          <span className="text-gray-700">-</span>
                          <span className={!mapWinA ? "text-neon-green" : "text-gray-600"}>{map.scoreB}</span>
                       </div>
                       <div className="w-24 text-right text-xs font-mono text-gray-500">
                          {map.duration || '10:00'}
                       </div>
                    </div>
                  );
                })}
             </div>
           </motion.div>
         )}
       </AnimatePresence>
    </div>
  );
};

// --- MAIN PAGE ---

const Matches: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'LIVE' | 'UPCOMING' | 'COMPLETED'>('LIVE');
  
  const liveMatches = MOCK_MATCHES.filter(m => m.status === 'LIVE');
  const upcomingMatches = MOCK_MATCHES.filter(m => m.status === 'UPCOMING');
  const completedMatches = MOCK_MATCHES.filter(m => m.status === 'COMPLETED');

  return (
    <div className="min-h-screen space-y-8 animate-fade-in">
      
      {/* PAGE HEADER */}
      <div className="border-b border-white/10 pb-6">
        <h1 className="text-4xl font-sans font-black uppercase tracking-tighter mb-2">
          MATCHES <span className="text-neon-green">DATABASE</span>
        </h1>
        <p className="text-gray-400 font-mono flex items-center gap-2">
          Track every series, map, and moment <Activity size={14} className="text-neon-blue"/>
        </p>
      </div>

      {/* TABS */}
      <div className="flex gap-2 p-1 bg-black/40 border border-white/10 rounded-lg w-full md:w-fit backdrop-blur-md sticky top-20 z-40">
        {[
          { id: 'LIVE', label: 'LIVE', icon: Radio, count: liveMatches.length, activeClass: 'bg-red-600 text-white' },
          { id: 'UPCOMING', label: 'UPCOMING', icon: Clock, count: upcomingMatches.length, activeClass: 'bg-neon-blue text-black' },
          { id: 'COMPLETED', label: 'COMPLETED', icon: CheckCircle, count: completedMatches.length, activeClass: 'bg-neon-green text-black' },
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={clsx(
              "flex-1 md:flex-none px-6 py-2.5 rounded-md text-sm font-bold font-mono transition-all flex items-center justify-center gap-2",
              activeTab === tab.id 
                ? `${tab.activeClass} shadow-lg` 
                : "text-gray-500 hover:text-white hover:bg-white/5"
            )}
          >
            {tab.id === 'LIVE' && activeTab === 'LIVE' && (
              <span className="w-2 h-2 rounded-full bg-white animate-pulse" />
            )}
            {tab.label}
            {tab.count > 0 && (
              <span className={clsx(
                "ml-1 text-[10px] px-1.5 py-0.5 rounded-full",
                activeTab === tab.id ? "bg-black/20" : "bg-white/10"
              )}>
                {tab.count}
              </span>
            )}
          </button>
        ))}
      </div>

      {/* CONTENT */}
      <AnimatePresence mode='wait'>
        <motion.div 
           key={activeTab}
           initial={{ opacity: 0, y: 10 }}
           animate={{ opacity: 1, y: 0 }}
           exit={{ opacity: 0, y: -10 }}
           transition={{ duration: 0.2 }}
        >
          {activeTab === 'LIVE' && (
             <div className="max-w-5xl mx-auto">
                {liveMatches.length > 0 ? (
                  liveMatches.map(match => <LiveMatchCard key={match.id} match={match} />)
                ) : (
                  <div className="text-center py-20 glass-panel border border-white/5 rounded-xl flex flex-col items-center justify-center gap-4">
                    <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center">
                      <Radio size={32} className="text-gray-600" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-white mb-1">NO MATCHES LIVE</h3>
                      <p className="text-sm text-gray-500 font-mono">Check upcoming schedule for next broadcast.</p>
                    </div>
                  </div>
                )}
             </div>
          )}

          {activeTab === 'UPCOMING' && (
             <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {upcomingMatches.map(match => <UpcomingMatchCard key={match.id} match={match} />)}
             </div>
          )}

          {activeTab === 'COMPLETED' && (
             <div className="space-y-4 max-w-5xl mx-auto">
                {completedMatches.map(match => <CompletedMatchCard key={match.id} match={match} />)}
             </div>
          )}

        </motion.div>
      </AnimatePresence>
    </div>
  );
};

export default Matches;