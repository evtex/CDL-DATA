import React, { useState } from 'react';
import { useParams, Link, useNavigate, useLocation } from 'react-router-dom';
import { TEAMS, PLAYERS } from '../constants';
import { 
  Trophy, MapPin, Twitter, Instagram, Youtube, User, 
  ChevronRight, ArrowLeft, Star, Activity, BarChart2,
  CheckCircle, Zap, Shield, Target, TrendingUp, TrendingDown, Minus
} from 'lucide-react';
import { motion } from 'framer-motion';
import clsx from 'clsx';

// --- HELPERS ---

const getWinRate = (wins: number, losses: number) => {
  const total = wins + losses;
  return total === 0 ? 0 : Math.round((wins / total) * 100);
};

const getTrendIcon = (value: number) => {
  if (value >= 60) return <TrendingUp size={14} className="text-neon-green" />;
  if (value >= 50) return <Minus size={14} className="text-yellow-500" />;
  return <TrendingDown size={14} className="text-red-500" />;
};

const getFormDots = (seed: string) => {
  const hash = seed.split('').reduce((a,b) => a + b.charCodeAt(0), 0);
  const results = [];
  for(let i=0; i<5; i++) {
    results.push((hash + i) % 3 === 0 ? 'L' : 'W');
  }
  return results;
};

// --- COMPONENTS ---

const MetricCard: React.FC<{ label: string; value: number; trend: React.ReactNode; color: string }> = ({ label, value, trend, color }) => (
  <motion.div 
    initial={{ opacity: 0, y: 10 }}
    animate={{ opacity: 1, y: 0 }}
    className="glass-panel p-4 rounded-xl border border-white/5 hover:border-white/20 transition-all group"
  >
    <div className="flex justify-between items-start mb-2">
      <div className="text-[10px] font-mono text-gray-400 uppercase tracking-widest">{label}</div>
      <div className="p-1 rounded bg-white/5">{trend}</div>
    </div>
    <div className="text-3xl font-black font-sans" style={{ color }}>{value}%</div>
  </motion.div>
);

const RosterCard: React.FC<{ player: any }> = ({ player }) => (
  <Link to={`/players/${player.id}`} className="glass-panel p-0 rounded-xl border border-white/5 overflow-hidden group hover:border-white/20 transition-all flex flex-col h-full">
    <div className="h-32 bg-gradient-to-b from-gray-800 to-black relative">
      <img src={player.image} className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500" alt={player.alias} />
      <div className="absolute top-2 right-2 px-2 py-0.5 bg-black/60 backdrop-blur rounded text-[9px] font-bold border border-white/10 text-white uppercase">
        {player.role.split(' ')[0]}
      </div>
    </div>
    <div className="p-4 bg-black/40 flex-1 border-t border-white/5">
      <h4 className="font-black text-xl italic uppercase text-white mb-1 group-hover:text-neon-green transition-colors">{player.alias}</h4>
      <div className="grid grid-cols-2 gap-2 text-xs font-mono mt-3">
        <div>
          <div className="text-gray-500 text-[9px] uppercase">K/D RATIO</div>
          <div className={clsx("font-bold", player.stats.kd >= 1.0 ? "text-white" : "text-red-500")}>{player.stats.kd.toFixed(2)}</div>
        </div>
        <div className="text-right">
          <div className="text-gray-500 text-[9px] uppercase">SLAYER</div>
          <div className="font-bold text-accent-gold">{Math.round(player.stats.slayerRating)}</div>
        </div>
      </div>
    </div>
  </Link>
);

const SimpleBar: React.FC<{ label: string; value: number }> = ({ label, value }) => {
  let color = 'bg-red-500';
  if (value >= 65) color = 'bg-neon-green';
  else if (value >= 55) color = 'bg-yellow-500';

  return (
    <div className="space-y-1">
      <div className="flex justify-between text-xs font-bold font-mono">
        <span className="text-gray-400">{label}</span>
        <span className="text-white">{value}%</span>
      </div>
      <div className="w-full bg-gray-800 h-2 rounded-full overflow-hidden">
        <div className={`h-full ${color} rounded-full`} style={{ width: `${value}%` }} />
      </div>
    </div>
  );
};

// --- MAIN PAGE ---

const TeamDetail: React.FC = () => {
  const { teamId } = useParams<{ teamId: string }>();
  const navigate = useNavigate();
  const location = useLocation();
  const [isFollowing, setIsFollowing] = useState(false);

  // Use state if available, otherwise find by ID
  const team = location.state?.team || TEAMS.find(t => t.id === teamId);
  const roster = PLAYERS.filter(p => p.teamId === teamId);

  if (!team) {
    return (
      <div className="pt-24 text-center">
        <h2 className="text-red-500 font-mono text-xl">TEAM NOT FOUND</h2>
        <button onClick={() => navigate('/teams')} className="mt-4 text-gray-400 hover:text-white underline">Return to Teams</button>
      </div>
    );
  }

  // Derived Stats
  const winRate = getWinRate(team.record.overall.wins, team.record.overall.losses);
  const hpWinRate = getWinRate(team.record.hardpoint.wins, team.record.hardpoint.losses);
  const sndWinRate = getWinRate(team.record.snd.wins, team.record.snd.losses);
  const ovlWinRate = getWinRate(team.record.overload.wins, team.record.overload.losses);
  const mapWinRate = 62; // Mock value for "Map Win %"
  const rank = TEAMS.sort((a,b) => b.cdlPoints - a.cdlPoints).findIndex(t => t.id === team.id) + 1;
  const form = getFormDots(team.id);

  return (
    <div className="animate-fade-in pb-12 space-y-8">
      
      {/* HEADER SECTION */}
      <div className="space-y-4">
        {/* Breadcrumbs */}
        <div className="flex items-center justify-between text-xs font-mono text-gray-500">
          <div className="flex items-center gap-2">
            <Link to="/" className="hover:text-neon-green transition-colors">CDL DATA</Link>
            <ChevronRight size={12} />
            <Link to="/teams" className="hover:text-neon-green transition-colors">TEAMS</Link>
            <ChevronRight size={12} />
            <span className="text-white font-bold">{team.name.toUpperCase()}</span>
          </div>
          <button 
            onClick={() => navigate(-1)} 
            className="flex items-center gap-1 hover:text-white transition-colors"
          >
            <ArrowLeft size={14} /> BACK
          </button>
        </div>

        {/* Banner */}
        <div className="relative rounded-2xl overflow-hidden min-h-[250px] flex items-center border border-white/10">
          <div className="absolute inset-0 bg-black z-0" />
          <div 
            className="absolute inset-0 opacity-40 z-0 bg-cover bg-center"
            style={{ 
               backgroundImage: `radial-gradient(circle at 80% 50%, ${team.colors.primary}, transparent 70%), url('https://www.transparenttextures.com/patterns/carbon-fibre.png')` 
            }} 
          />
          
          <div className="relative z-10 w-full px-8 md:px-12 flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="flex items-center gap-6">
              <div className="w-24 h-24 md:w-32 md:h-32 relative flex-shrink-0">
                 <div className="absolute inset-0 blur-2xl opacity-50 rounded-full" style={{ backgroundColor: team.colors.primary }} />
                 <img src={team.logoUrl} className="w-full h-full object-contain relative z-10 drop-shadow-2xl" alt={team.name} />
              </div>
              <div>
                <h1 className="text-4xl md:text-6xl font-black italic tracking-tighter uppercase leading-none text-white mb-2">{team.name}</h1>
                <div className="flex flex-wrap items-center gap-4 text-sm font-mono text-gray-300">
                   <div className="px-3 py-1 bg-white/10 rounded border border-white/10">
                     <span className="text-accent-gold font-bold">#{rank}</span> RANK
                   </div>
                   <div className="w-px h-4 bg-white/20" />
                   <div>
                     <span className="font-bold text-white">{team.cdlPoints}</span> CDL POINTS
                   </div>
                   <div className="w-px h-4 bg-white/20" />
                   <div>
                     <span className="font-bold text-white">{team.record.overall.wins}-{team.record.overall.losses}</span> RECORD ({winRate}%)
                   </div>
                </div>
              </div>
            </div>

            <button 
               onClick={() => setIsFollowing(!isFollowing)}
               className={clsx(
                 "px-6 py-3 font-bold font-mono text-xs tracking-widest rounded transition-all flex items-center gap-2 border",
                 isFollowing 
                    ? "bg-white text-black border-white hover:bg-gray-200" 
                    : "bg-black/50 text-white border-white/30 hover:border-neon-green hover:text-neon-green hover:bg-black/80"
               )}
            >
               {isFollowing ? <CheckCircle size={14} /> : <Star size={14} />} 
               {isFollowing ? "FOLLOWING" : "FOLLOW TEAM"}
            </button>
          </div>
        </div>
      </div>

      {/* KEY METRICS GRID */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-4">
        <MetricCard label="OVERALL WIN%" value={winRate} trend={getTrendIcon(winRate)} color={team.colors.primary} />
        <MetricCard label="HARDPOINT WIN%" value={hpWinRate} trend={getTrendIcon(hpWinRate)} color="#3b82f6" />
        <MetricCard label="SND WIN%" value={sndWinRate} trend={getTrendIcon(sndWinRate)} color="#ec4899" />
        <MetricCard label="OVERLOAD WIN%" value={ovlWinRate} trend={getTrendIcon(ovlWinRate)} color="#00FF41" />
        <MetricCard label="MAP WIN%" value={mapWinRate} trend={getTrendIcon(mapWinRate)} color="#ffffff" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* LEFT COLUMN: Roster & Analysis */}
        <div className="lg:col-span-2 space-y-8">
          
          {/* ROSTER SECTION */}
          <section>
            <div className="flex items-center gap-2 mb-4 border-b border-white/10 pb-2">
              <h3 className="font-bold text-white text-lg">ACTIVE ROSTER</h3>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {roster.map(player => (
                <RosterCard key={player.id} player={player} />
              ))}
            </div>
          </section>

          {/* PERFORMANCE STATS */}
          <section className="glass-panel p-6 rounded-xl border border-white/5">
            <h3 className="font-bold text-white mb-6 flex items-center gap-2">
              <BarChart2 size={18} className="text-neon-green" /> MODE PERFORMANCE
            </h3>
            <div className="space-y-6">
              <SimpleBar label="Hardpoint Win Rate" value={hpWinRate} />
              <SimpleBar label="Search & Destroy Win Rate" value={sndWinRate} />
              <SimpleBar label="Overload Win Rate" value={ovlWinRate} />
            </div>
          </section>

        </div>

        {/* RIGHT COLUMN: Sidebar Info */}
        <div className="space-y-6">
          
          {/* RECENT FORM */}
          <div className="glass-panel p-6 rounded-xl border border-white/5">
            <h3 className="font-bold text-white mb-4 flex items-center gap-2">
              <Activity size={18} className="text-accent-gold" /> RECENT FORM
            </h3>
            <div className="flex justify-between items-center mb-6 px-2">
              {form.map((res, i) => (
                <div key={i} className="flex flex-col items-center gap-2">
                  <div className={clsx(
                    "w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs border shadow-lg",
                    res === 'W' ? "bg-neon-green text-black border-neon-green shadow-neon-green/20" : "bg-red-500 text-white border-red-500 shadow-red-500/20"
                  )}>
                    {res}
                  </div>
                  <div className="text-[9px] text-gray-500 font-mono">VS OPT</div>
                </div>
              ))}
            </div>
            <div className="text-center text-xs font-mono text-gray-400 border-t border-white/5 pt-4">
              Currently on a <span className={clsx("font-bold", form[4] === 'W' ? "text-neon-green" : "text-red-500")}>{form[4] === 'W' ? 'WIN' : 'LOSS'}</span> streak
            </div>
          </div>

          {/* TEAM INSIGHTS */}
          <div className="glass-panel p-6 rounded-xl border border-white/5 relative overflow-hidden bg-gradient-to-br from-gray-900 to-black">
             <div className="absolute top-0 right-0 p-3 opacity-10"><Zap size={48} /></div>
             <h3 className="font-bold text-white mb-4 flex items-center gap-2 text-sm">
               <Zap size={16} className="text-neon-blue" /> TEAM INSIGHTS
             </h3>
             <ul className="space-y-3">
               <li className="flex gap-3 text-xs text-gray-300 leading-relaxed">
                 <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-neon-blue flex-shrink-0" />
                 {team.name} dominates Hardpoint with a <span className="text-neon-green font-bold">{hpWinRate}% win rate</span>.
               </li>
               <li className="flex gap-3 text-xs text-gray-300 leading-relaxed">
                 <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-neon-blue flex-shrink-0" />
                 Strong on {hpWinRate > sndWinRate ? 'Respawn Modes' : 'Search & Destroy'}.
               </li>
               <li className="flex gap-3 text-xs text-gray-300 leading-relaxed">
                 <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-neon-blue flex-shrink-0" />
                 Ranked <span className="text-white font-bold">#{rank}</span> in CDL standings.
               </li>
               <li className="flex gap-3 text-xs text-gray-300 leading-relaxed">
                 <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-neon-blue flex-shrink-0" />
                 Consistency Rating: <span className="text-accent-gold font-bold">A-Tier</span>
               </li>
             </ul>
          </div>

        </div>
      </div>
    </div>
  );
};

export default TeamDetail;