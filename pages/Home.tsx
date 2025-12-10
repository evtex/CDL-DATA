import React, { useState, useEffect } from 'react';
import { MOCK_MATCHES, TEAMS, PLAYERS, META_WEAPONS, EVENTS } from '../constants';
import { 
  Calendar, Trophy, Zap, Activity, Clock, Target, 
  Flame, ChevronUp, Radio, ArrowRight,
  PlayCircle, MapPin, Database, Binary, Swords, Crosshair, Shield, Users
} from 'lucide-react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import clsx from 'clsx';

// --- UTILITY COMPONENTS ---

const GlitchText: React.FC<{ text: string; className?: string }> = ({ text, className }) => {
  return (
    <div className={clsx("relative inline-block group", className)}>
      <span className="relative z-10">{text}</span>
      <span className="absolute top-0 left-0 -z-10 w-full h-full text-neon-green opacity-0 group-hover:opacity-70 animate-pulse translate-x-[2px]">
        {text}
      </span>
      <span className="absolute top-0 left-0 -z-10 w-full h-full text-neon-blue opacity-0 group-hover:opacity-70 animate-pulse -translate-x-[2px] translate-y-[2px]">
        {text}
      </span>
    </div>
  );
};

// --- SECTIONS ---

const LiveTicker: React.FC = () => {
  const liveMatches = MOCK_MATCHES.filter(m => m.status === 'LIVE');
  if (liveMatches.length === 0) return null;

  return (
    <div className="w-full bg-accent-red/10 border-y border-accent-red/30 overflow-hidden py-2 backdrop-blur-md sticky top-16 z-40">
      <div className="flex items-center gap-4 px-4 max-w-7xl mx-auto">
        <span className="flex items-center gap-2 px-3 py-1 bg-accent-red text-white text-[10px] font-bold rounded animate-pulse whitespace-nowrap">
          <Radio size={12} /> LIVE STREAM
        </span>
        <div className="flex-1 overflow-hidden relative">
          <div className="flex whitespace-nowrap animate-marquee">
            {[...liveMatches, ...liveMatches, ...liveMatches].map((match, i) => {
              const teamA = TEAMS.find(t => t.id === match.teamAId);
              const teamB = TEAMS.find(t => t.id === match.teamBId);
              return (
                <div key={`${match.id}-${i}`} className="inline-flex items-center mx-8 space-x-4 cursor-pointer hover:bg-white/5 px-2 rounded transition-colors">
                  <div className="flex items-center gap-2">
                    <img src={teamA?.logoUrl} className="w-6 h-6 object-contain" alt={teamA?.name} />
                    <span className="font-bold text-sm font-mono text-white">{teamA?.shortName}</span>
                    <span className={clsx("font-mono font-bold text-lg", match.scoreA > match.scoreB ? "text-neon-green" : "text-white")}>{match.scoreA}</span>
                    <span className="text-gray-500 font-mono">-</span>
                    <span className={clsx("font-mono font-bold text-lg", match.scoreB > match.scoreA ? "text-neon-green" : "text-white")}>{match.scoreB}</span>
                    <span className="font-bold text-sm font-mono text-white">{teamB?.shortName}</span>
                    <img src={teamB?.logoUrl} className="w-6 h-6 object-contain" alt={teamB?.name} />
                  </div>
                  <span className="text-xs text-gray-400 font-mono border-l border-gray-700 pl-4 flex items-center gap-2">
                    <MapPin size={10} className="text-neon-blue" />
                    {match.details?.maps[match.details.maps.length - 1]?.mapName || 'Veto'}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

const HeroSection: React.FC = () => {
  return (
    <section className="relative h-[500px] flex items-center justify-center overflow-hidden border-b border-white/10 group bg-dark-surface">
      {/* Dynamic Backgrounds */}
      <div className="absolute inset-0 bg-black z-0" />
      <div className="absolute inset-0 bg-[linear-gradient(rgba(0,255,65,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(0,255,65,0.05)_1px,transparent_1px)] bg-[size:30px_30px] z-0 opacity-20" />
      <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent z-10" />
      
      {/* Animated Particles (Simplified CSS) */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-30">
         {[...Array(20)].map((_, i) => (
           <div 
             key={i}
             className="absolute bg-neon-green/20 w-[1px] h-[100px]"
             style={{
               left: `${Math.random() * 100}%`,
               top: `-${Math.random() * 100}%`,
               animation: `rain ${2 + Math.random() * 3}s linear infinite`
             }}
           />
         ))}
      </div>

      {/* Content */}
      <div className="relative z-20 text-center max-w-5xl px-4 space-y-6">
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-2 px-3 py-1 rounded bg-neon-green/10 border border-neon-green/30 text-neon-green text-xs font-mono tracking-widest mb-2"
        >
          <Binary size={12} />
          2026 SEASON • BLACK OPS 7
        </motion.div>

        <motion.h1 
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="text-7xl md:text-9xl font-sans font-black tracking-tighter text-white leading-none mb-0"
        >
          <GlitchText text="CDL DATA" />
        </motion.h1>

        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="text-xl md:text-2xl text-gray-400 font-mono tracking-tight max-w-2xl mx-auto"
        >
          Pure Stats. Pure Data. <span className="text-white font-bold">Pure Dominance.</span>
        </motion.p>

        {/* System Info Ticker */}
        <div className="flex justify-center gap-8 text-[10px] font-mono text-gray-500 uppercase tracking-widest mt-8 border-t border-white/10 pt-4">
           <span><span className="text-neon-blue">{TEAMS.length}</span> TEAMS</span>
           <span>•</span>
           <span><span className="text-neon-green">{PLAYERS.length}+</span> PLAYERS</span>
           <span>•</span>
           <span><span className="text-accent-gold">{MOCK_MATCHES.length}</span> MATCHES</span>
        </div>

        {/* Quick Access */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto mt-8"
        >
          {[
            { label: 'TEAMS', path: '/teams', icon: Users, color: 'hover:text-neon-green' },
            { label: 'PLAYERS', path: '/players', icon: Swords, color: 'hover:text-neon-blue' },
            { label: 'MATCHES', path: '/matches', icon: Calendar, color: 'hover:text-accent-gold' },
            { label: 'STATS', path: '/stats', icon: Activity, color: 'hover:text-accent-magenta' },
          ].map((item) => (
            <Link 
              key={item.label}
              to={item.path} 
              className={`flex flex-col items-center justify-center gap-2 py-4 border border-white/10 bg-black/50 hover:bg-white/5 transition-all group ${item.color}`}
            >
              <item.icon className="w-5 h-5 group-hover:scale-110 transition-transform" />
              <span className="text-xs font-bold font-mono tracking-widest text-white">{item.label}</span>
            </Link>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

const ChampsStandings: React.FC = () => {
  const sortedTeams = [...TEAMS].sort((a, b) => b.cdlPoints - a.cdlPoints).slice(0, 8);
  
  return (
    <div className="glass-panel p-6 rounded-xl border border-white/5 h-full">
      <div className="flex items-center justify-between mb-6">
        <h3 className="font-bold flex items-center gap-2 text-white">
          <Trophy className="text-accent-gold" size={18} /> CHAMPS QUALIFICATION
        </h3>
        <span className="text-[10px] font-mono text-neon-green border border-neon-green/30 px-2 py-0.5 rounded bg-neon-green/10">TOP 8 QUALIFY</span>
      </div>
      
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-4 gap-4">
        {sortedTeams.map((team, index) => (
          <motion.div 
            key={team.id}
            whileHover={{ y: -5 }}
            className="bg-black/40 p-4 rounded-lg border border-white/5 relative group hover:border-neon-green/30 transition-all cursor-pointer"
          >
            <div className="absolute top-2 right-2 text-3xl font-black text-white/5 group-hover:text-white/10 select-none">
              #{index + 1}
            </div>
            
            <div className="flex flex-col items-center text-center space-y-3 relative z-10">
              <img 
                src={team.logoUrl} 
                alt={team.name} 
                className="w-12 h-12 object-contain"
              />
              <div>
                <div className="font-bold text-sm leading-tight mb-1">{team.name}</div>
                <div className="text-[10px] text-gray-500 font-mono">{team.record.overall.wins}W - {team.record.overall.losses}L</div>
              </div>
              <div className="w-full bg-gray-800 h-1 rounded-full overflow-hidden mt-2">
                <div className="h-full bg-neon-green" style={{ width: `${(team.cdlPoints / 150) * 100}%` }} />
              </div>
              <div className="text-lg font-mono font-bold text-white">{team.cdlPoints} <span className="text-[10px] text-gray-500 font-sans font-normal">PTS</span></div>
            </div>
          </motion.div>
        ))}
      </div>
      
      <div className="mt-4 text-center">
        <Link to="/teams" className="text-xs font-mono text-gray-500 hover:text-white flex items-center justify-center gap-1">
          VIEW FULL STANDINGS <ChevronUp className="rotate-90" size={12} />
        </Link>
      </div>
    </div>
  );
};

const StatLeaders: React.FC = () => {
  // Compute leaders
  const kdLeader = [...PLAYERS].sort((a, b) => b.stats.kd - a.stats.kd)[0];
  const dmgLeader = [...PLAYERS].sort((a, b) => b.stats.dmgPer10min - a.stats.dmgPer10min)[0];
  const hillLeader = [...PLAYERS].sort((a, b) => b.stats.hillTimeAvg - a.stats.hillTimeAvg)[0];
  const clutchLeader = [...PLAYERS].sort((a, b) => b.stats.clutchPct - a.stats.clutchPct)[0];

  const leaders = [
    { title: "K/D LEADER", player: kdLeader, value: kdLeader.stats.kd.toFixed(2), label: "K/D", color: "text-neon-blue" },
    { title: "DAMAGE KING", player: dmgLeader, value: Math.round(dmgLeader.stats.dmgPer10min), label: "DMG/10M", color: "text-accent-red" },
    { title: "HILL TIME GOD", player: hillLeader, value: `${Math.round(hillLeader.stats.hillTimeAvg)}s`, label: "AVG TIME", color: "text-neon-green" },
    { title: "CLUTCH MASTER", player: clutchLeader, value: `${Math.round(clutchLeader.stats.clutchPct)}%`, label: "WIN RATE", color: "text-accent-gold" },
  ];

  return (
    <div className="grid grid-cols-2 gap-4">
      {leaders.map((item, i) => {
        const team = TEAMS.find(t => t.id === item.player.teamId);
        return (
          <Link to={`/players/${item.player.id}`} key={i} className="glass-panel p-4 rounded-xl border border-white/5 hover:border-white/20 transition-all group relative overflow-hidden">
            <div className="absolute top-0 right-0 p-2 opacity-10 font-black text-4xl italic z-0">{item.value}</div>
            <div className="relative z-10 flex flex-col h-full justify-between">
              <div className="text-[10px] font-mono text-gray-500 uppercase tracking-wider mb-2">{item.title}</div>
              
              <div className="flex items-center gap-3">
                <img src={item.player.image} className="w-10 h-12 object-cover rounded bg-gray-900 border border-white/10" />
                <div>
                  <div className="font-bold text-sm text-white group-hover:text-neon-green transition-colors">{item.player.alias}</div>
                  <div className="flex items-center gap-1 text-[10px] text-gray-400">
                    <img src={team?.logoUrl} className="w-3 h-3 object-contain" /> {team?.shortName}
                  </div>
                </div>
              </div>
              
              <div className="mt-3 pt-2 border-t border-white/5 flex justify-between items-end">
                <div className={`text-xl font-mono font-bold ${item.color}`}>{item.value}</div>
                <div className="text-[9px] text-gray-500">{item.label}</div>
              </div>
            </div>
          </Link>
        )
      })}
    </div>
  );
};

const RecentMatches: React.FC = () => {
  const recentMatches = MOCK_MATCHES.filter(m => m.status === 'COMPLETED').slice(0, 5);

  return (
    <div className="glass-panel p-6 rounded-xl border border-white/5">
      <h3 className="font-bold text-white mb-4 flex items-center gap-2">
        <Activity size={18} className="text-neon-green" /> RECENT RESULTS
      </h3>
      <div className="space-y-2">
        {recentMatches.map(match => {
          const teamA = TEAMS.find(t => t.id === match.teamAId);
          const teamB = TEAMS.find(t => t.id === match.teamBId);
          const isClose = Math.abs(match.scoreA - match.scoreB) === 1;

          return (
            <div key={match.id} className="flex items-center justify-between p-3 rounded bg-white/5 border border-white/5 hover:bg-white/10 transition-colors cursor-pointer group">
              <div className="flex items-center gap-3 w-5/12">
                <span className={clsx("font-bold text-sm text-right flex-1", match.scoreA > match.scoreB ? "text-white" : "text-gray-500")}>{teamA?.shortName}</span>
                <img src={teamA?.logoUrl} className="w-6 h-6 object-contain" />
              </div>
              
              <div className={clsx("px-3 py-1 rounded text-sm font-mono font-bold border", isClose ? "bg-accent-orange/10 border-accent-orange/30 text-accent-orange" : "bg-black/50 border-white/10 text-white")}>
                {match.scoreA}-{match.scoreB}
              </div>

              <div className="flex items-center gap-3 w-5/12">
                <img src={teamB?.logoUrl} className="w-6 h-6 object-contain" />
                <span className={clsx("font-bold text-sm text-left flex-1", match.scoreB > match.scoreA ? "text-white" : "text-gray-500")}>{teamB?.shortName}</span>
              </div>
            </div>
          );
        })}
      </div>
      <Link to="/matches" className="block text-center mt-4 text-xs font-mono text-gray-500 hover:text-white">
        VIEW ALL MATCHES
      </Link>
    </div>
  );
};

const UpcomingEvent: React.FC = () => {
  const nextEvent = EVENTS.find(e => e.status === 'UPCOMING');
  if (!nextEvent) return null;

  return (
    <div className="relative glass-panel p-6 rounded-xl border border-white/5 overflow-hidden group">
      <div className="absolute inset-0 bg-gradient-to-r from-blue-900/20 to-black z-0" />
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=2670')] bg-cover bg-center opacity-10 mix-blend-luminosity" />
      
      <div className="relative z-10">
        <div className="flex justify-between items-start mb-6">
          <div className="px-2 py-1 bg-neon-blue/20 text-neon-blue border border-neon-blue/30 text-[10px] font-bold rounded">
            NEXT EVENT
          </div>
          <Clock size={16} className="text-neon-blue animate-pulse" />
        </div>
        
        <h3 className="text-2xl font-black italic uppercase mb-1">{nextEvent.name}</h3>
        <div className="text-sm font-mono text-gray-400 mb-6 flex items-center gap-2">
          <MapPin size={12} /> {nextEvent.location}
        </div>
        
        <div className="flex items-center justify-between bg-black/40 p-4 rounded-lg border border-white/10 mb-6">
           <div className="text-center">
             <div className="text-2xl font-mono font-bold text-white">15</div>
             <div className="text-[9px] text-gray-500">DAYS</div>
           </div>
           <div className="text-xl font-mono text-gray-600">:</div>
           <div className="text-center">
             <div className="text-2xl font-mono font-bold text-white">08</div>
             <div className="text-[9px] text-gray-500">HRS</div>
           </div>
           <div className="text-xl font-mono text-gray-600">:</div>
           <div className="text-center">
             <div className="text-2xl font-mono font-bold text-white">42</div>
             <div className="text-[9px] text-gray-500">MIN</div>
           </div>
        </div>

        <button className="w-full py-3 bg-neon-blue hover:bg-white text-black font-bold font-mono text-sm tracking-widest rounded transition-colors flex items-center justify-center gap-2">
          VIEW SCHEDULE <ArrowRight size={14} />
        </button>
      </div>
    </div>
  );
};

const MetaSnapshot: React.FC = () => {
  const topWeapons = META_WEAPONS.sort((a,b) => b.pickRate - a.pickRate).slice(0, 3);

  return (
    <div className="glass-panel p-6 rounded-xl border border-white/5">
      <div className="flex items-center justify-between mb-6">
        <h3 className="font-bold text-white flex items-center gap-2">
          <Crosshair size={18} className="text-accent-magenta" /> CURRENT META
        </h3>
        <Link to="/stats" className="text-[10px] font-mono text-gray-500 hover:text-white flex items-center gap-1">
          FULL ANALYSIS <ChevronUp className="rotate-90" size={10} />
        </Link>
      </div>

      <div className="space-y-4">
        {topWeapons.map((weapon, i) => (
          <div key={weapon.id} className="group">
            <div className="flex justify-between text-xs mb-1">
              <span className="font-bold text-gray-300 group-hover:text-white transition-colors">{weapon.name}</span>
              <span className="font-mono text-neon-green">{weapon.pickRate}%</span>
            </div>
            <div className="w-full h-1.5 bg-gray-800 rounded-full overflow-hidden">
              <div 
                className={clsx("h-full rounded-full transition-all duration-1000", i === 0 ? "bg-neon-green" : i === 1 ? "bg-neon-blue" : "bg-accent-magenta")}
                style={{ width: `${weapon.pickRate}%` }} 
              />
            </div>
          </div>
        ))}
      </div>
      
      <div className="mt-6 pt-4 border-t border-white/5 grid grid-cols-2 gap-2 text-center">
         <div className="p-2 bg-white/5 rounded border border-white/5">
           <div className="text-[9px] text-gray-500 uppercase">Top AR</div>
           <div className="text-xs font-bold text-white">AMES 85</div>
         </div>
         <div className="p-2 bg-white/5 rounded border border-white/5">
           <div className="text-[9px] text-gray-500 uppercase">Top SMG</div>
           <div className="text-xs font-bold text-white">Jackal PDW</div>
         </div>
      </div>
    </div>
  );
};

// --- MAIN PAGE COMPONENT ---

const Home: React.FC = () => {
  return (
    <div className="space-y-0 pb-12">
      
      {/* 1. HERO & TICKER */}
      <LiveTicker />
      <HeroSection />

      {/* 2. MAIN DASHBOARD */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-10 relative z-30">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* LEFT COLUMN (Large) */}
          <div className="lg:col-span-2 space-y-6">
            <ChampsStandings />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
               <UpcomingEvent />
               {/* Quick Leaderboard or Map Stats could go here, putting Match Results here for balance */}
               <RecentMatches />
            </div>
          </div>

          {/* RIGHT COLUMN (Sidebar) */}
          <div className="space-y-6">
            <StatLeaders />
            <MetaSnapshot />
            
            {/* Promo Card */}
            <div className="glass-panel p-6 rounded-xl border border-neon-green/30 bg-gradient-to-b from-neon-green/5 to-black text-center">
               <Zap size={32} className="text-neon-green mx-auto mb-3 animate-pulse" />
               <h3 className="font-bold text-white mb-2">GEMINI AI ANALYSIS</h3>
               <p className="text-xs text-gray-400 mb-4">Get instant tactical breakdowns and strategy predictions powered by Gemini 3.0 Pro.</p>
               <Link to="/chat" className="block w-full py-2 bg-neon-green hover:bg-white text-black font-bold font-mono text-xs rounded transition-colors">
                 LAUNCH TACON
               </Link>
            </div>
          </div>

        </div>
      </div>

      <style>{`
        .animate-marquee {
          animation: marquee 40s linear infinite;
        }
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        @keyframes rain {
          0% { transform: translateY(-100%); opacity: 0; }
          50% { opacity: 1; }
          100% { transform: translateY(100vh); opacity: 0; }
        }
      `}</style>
    </div>
  );
};

export default Home;