import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { TEAMS, PLAYERS } from '../constants';
import { Team, Player } from '../types';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Trophy, Search, Filter, ArrowUpDown, ChevronDown, 
  LayoutGrid, List, Users, Swords, X, BarChart2, TrendingUp, TrendingDown, Minus
} from 'lucide-react';
import { 
  ResponsiveContainer, RadarChart, PolarGrid, 
  PolarAngleAxis, PolarRadiusAxis, Radar, Tooltip as RechartsTooltip, Legend,
  BarChart, Bar, XAxis, YAxis, Cell, CartesianGrid, Tooltip
} from 'recharts';
import clsx from 'clsx';

// --- UTILS ---

const getWinRate = (wins: number, losses: number) => {
  const total = wins + losses;
  return total === 0 ? 0 : Math.round((wins / total) * 100);
};

const getTeamBestPlayer = (teamId: string): Player | undefined => {
  const teamPlayers = PLAYERS.filter(p => p.teamId === teamId);
  return teamPlayers.sort((a, b) => b.stats.kd - a.stats.kd)[0];
};

const getFormDots = (seed: string) => {
  // Deterministic mock form based on ID
  const hash = seed.split('').reduce((a,b) => a + b.charCodeAt(0), 0);
  const results = [];
  for(let i=0; i<5; i++) {
    results.push((hash + i) % 3 === 0 ? 'L' : 'W');
  }
  return results; // e.g. ['W', 'W', 'L', 'W', 'W']
};

const getTrend = (form: string[]) => {
  const last = form[4]; // Last match
  const prev = form[3];
  if (last === 'W' && prev === 'W') return 'heating';
  if (last === 'L' && prev === 'L') return 'cooling';
  return 'neutral';
};

// --- COMPONENTS ---

// 1. STANDINGS VISUALIZATION
const StandingsChart: React.FC = () => {
  const data = [...TEAMS]
    .sort((a, b) => b.cdlPoints - a.cdlPoints)
    .map(t => ({
      name: t.shortName,
      points: t.cdlPoints,
      color: t.colors.primary,
      fullTeam: t
    }));

  const navigate = useNavigate();

  return (
    <div className="glass-panel p-6 rounded-xl border border-white/5 mb-8">
      <h3 className="font-bold flex items-center gap-2 mb-4 text-sm tracking-widest text-gray-400">
        <BarChart2 size={16} className="text-neon-green" /> LIVE CDL POINTS STANDINGS
      </h3>
      <div className="h-64 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 20, right: 30, left: 0, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#333" vertical={false} />
            <XAxis dataKey="name" stroke="#666" fontSize={10} tick={{ fontFamily: 'JetBrains Mono', fontWeight: 'bold' }} interval={0} />
            <YAxis stroke="#666" fontSize={10} tick={{ fontFamily: 'JetBrains Mono' }} />
            <Tooltip 
              cursor={{ fill: 'rgba(255,255,255,0.05)' }}
              content={({ active, payload }) => {
                if (active && payload && payload.length) {
                  const d = payload[0].payload;
                  return (
                    <div className="bg-black border border-white/20 p-3 rounded shadow-xl">
                      <div className="flex items-center gap-2 mb-1">
                        <img src={d.fullTeam.logoUrl} className="w-4 h-4 object-contain" />
                        <span className="font-bold text-white">{d.fullTeam.name}</span>
                      </div>
                      <div className="text-neon-green font-mono font-bold text-lg">{d.points} PTS</div>
                    </div>
                  );
                }
                return null;
              }}
            />
            <Bar dataKey="points" radius={[4, 4, 0, 0]} onClick={(data) => navigate(`/teams/${data.fullTeam.id}`, { state: { team: data.fullTeam } })} cursor="pointer">
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

// 2. TEAM CARD (GRID VIEW)
const TeamCard: React.FC<{ 
  team: Team; 
  rank: number; 
  isSelected: boolean;
  onSelect: (id: string) => void;
}> = ({ team, rank, isSelected, onSelect }) => {
  const [isFlipped, setIsFlipped] = useState(false);
  const navigate = useNavigate();
  const form = getFormDots(team.id);

  const winRateHP = getWinRate(team.record.hardpoint.wins, team.record.hardpoint.losses);
  const winRateSND = getWinRate(team.record.snd.wins, team.record.snd.losses);
  const winRateOVL = getWinRate(team.record.overload.wins, team.record.overload.losses);
  const winRateTotal = getWinRate(team.record.overall.wins, team.record.overall.losses);

  return (
    <div 
      className="relative w-full h-[380px] [perspective:1000px] group"
      onMouseEnter={() => setIsFlipped(true)}
      onMouseLeave={() => setIsFlipped(false)}
      onClick={() => navigate(`/teams/${team.id}`, { state: { team } })}
    >
      <motion.div 
        className="w-full h-full relative transition-all duration-500 [transform-style:preserve-3d]"
        animate={{ rotateY: isFlipped ? 180 : 0 }}
      >
        {/* FRONT FACE */}
        <div className="absolute inset-0 [backface-visibility:hidden]">
          <div className={clsx(
            "h-full glass-panel rounded-xl overflow-hidden border transition-all duration-300 flex flex-col relative",
            isSelected ? "border-neon-green shadow-[0_0_20px_rgba(0,255,65,0.4)]" : "border-white/10 hover:border-white/30"
          )}>
            {/* Rank Badge */}
            <div className="absolute top-4 left-4 z-20">
              <div className={clsx(
                "w-8 h-8 flex items-center justify-center font-black text-sm rounded border",
                rank <= 8 ? "bg-neon-green text-black border-neon-green" : "bg-black/50 text-gray-500 border-white/10"
              )}>
                #{rank}
              </div>
            </div>

            {/* Selection Checkbox */}
            <button 
               onClick={(e) => { e.stopPropagation(); onSelect(team.id); }}
               className={clsx(
                 "absolute top-4 right-4 p-2 rounded-full z-20 transition-colors border",
                 isSelected 
                    ? "bg-neon-green text-black border-neon-green" 
                    : "bg-black/30 text-gray-400 border-white/10 hover:bg-white/10 hover:text-white"
               )}
            >
              <Swords size={14} />
            </button>

            {/* Content */}
            <div className="flex-1 flex flex-col items-center justify-center p-6 space-y-4 bg-gradient-to-b from-white/5 to-transparent">
              <div className="relative group-hover:scale-110 transition-transform duration-500">
                <div className="absolute inset-0 blur-2xl opacity-20" style={{ backgroundColor: team.colors.primary }} />
                <img src={team.logoUrl} alt={team.name} className="w-28 h-28 object-contain relative z-10 drop-shadow-lg" />
              </div>
              
              <div className="text-center space-y-1">
                <h3 className="text-xl font-black font-sans uppercase tracking-tight leading-none" style={{ color: team.colors.primary }}>{team.name}</h3>
                <div className="flex items-center justify-center gap-2 text-sm font-mono text-white">
                   <span className="font-bold">{team.record.overall.wins}-{team.record.overall.losses}</span>
                   <span className="text-gray-500">|</span>
                   <span className={clsx(winRateTotal >= 50 ? "text-neon-green" : "text-red-500")}>{winRateTotal}% WR</span>
                </div>
              </div>

              {/* CDL Points */}
              <div className="bg-black/40 px-4 py-2 rounded border border-white/5 flex flex-col items-center min-w-[120px]">
                 <span className="text-2xl font-bold font-mono text-white leading-none">{team.cdlPoints}</span>
                 <span className="text-[10px] text-gray-500 uppercase tracking-widest">CDL Points</span>
              </div>
            </div>

            {/* Footer / Form */}
            <div className="p-4 border-t border-white/5 bg-black/40 flex justify-between items-center">
              <span className="text-[10px] text-gray-500 uppercase tracking-wider">Recent Form</span>
              <div className="flex gap-1.5">
                {form.map((res, i) => (
                  <div 
                    key={i} 
                    className={clsx("w-2.5 h-2.5 rounded-full border border-black/50", res === 'W' ? "bg-neon-green" : "bg-red-500")}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* BACK FACE */}
        <div className="absolute inset-0 [transform:rotateY(180deg)] [backface-visibility:hidden]">
           <div className="h-full glass-panel rounded-xl overflow-hidden border border-white/10 p-6 flex flex-col bg-black/90 backdrop-blur-xl">
             
             <div className="flex items-center justify-center mb-6">
                <img src={team.logoUrl} className="w-12 h-12 object-contain opacity-50 grayscale" />
             </div>

             <div className="space-y-4 flex-1">
               <div className="space-y-1">
                  <div className="flex justify-between text-xs font-bold uppercase text-gray-400">
                    <span>Hardpoint</span>
                    <span className="text-white">{winRateHP}%</span>
                  </div>
                  <div className="h-1.5 bg-gray-800 rounded-full overflow-hidden">
                    <div className="h-full bg-blue-500" style={{width: `${winRateHP}%`}} />
                  </div>
               </div>
               
               <div className="space-y-1">
                  <div className="flex justify-between text-xs font-bold uppercase text-gray-400">
                    <span>Search & Destroy</span>
                    <span className="text-white">{winRateSND}%</span>
                  </div>
                  <div className="h-1.5 bg-gray-800 rounded-full overflow-hidden">
                    <div className="h-full bg-accent-magenta" style={{width: `${winRateSND}%`}} />
                  </div>
               </div>

               <div className="space-y-1">
                  <div className="flex justify-between text-xs font-bold uppercase text-gray-400">
                    <span>Overload</span>
                    <span className="text-white">{winRateOVL}%</span>
                  </div>
                  <div className="h-1.5 bg-gray-800 rounded-full overflow-hidden">
                    <div className="h-full bg-neon-green" style={{width: `${winRateOVL}%`}} />
                  </div>
               </div>
             </div>

             <div className="mt-auto">
               <div className="text-[10px] text-gray-500 uppercase tracking-widest mb-2 text-center">Starting Roster</div>
               <div className="flex justify-between px-2">
                 {PLAYERS.filter(p => p.teamId === team.id).slice(0,4).map(p => (
                   <div key={p.id} className="relative group/player cursor-help">
                     <img src={p.image} className="w-9 h-9 rounded-full border border-gray-800 bg-gray-900 object-cover" />
                     <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2 py-1 bg-black border border-white/20 text-[10px] rounded opacity-0 group-hover/player:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
                       {p.alias}
                     </div>
                   </div>
                 ))}
               </div>
             </div>

             <button className="w-full mt-4 py-2 bg-white/10 hover:bg-white/20 text-white text-xs font-bold font-mono rounded transition-colors flex items-center justify-center gap-2">
               VIEW FULL DATA <Users size={12}/>
             </button>
           </div>
        </div>
      </motion.div>
    </div>
  );
};

// 3. COMPARISON MODAL
const ComparisonModal: React.FC<{ 
  selectedIds: string[]; 
  onClose: () => void;
  onRemove: (id: string) => void;
}> = ({ selectedIds, onClose, onRemove }) => {
  const selectedTeams = TEAMS.filter(t => selectedIds.includes(t.id));
  
  const chartData = [
    { metric: 'Overall Win%', fullMark: 100 },
    { metric: 'HP Win%', fullMark: 100 },
    { metric: 'SND Win%', fullMark: 100 },
    { metric: 'OVL Win%', fullMark: 100 },
    { metric: 'Team K/D', fullMark: 100 }, 
  ];

  const data = chartData.map(item => {
    const obj: any = { metric: item.metric };
    selectedTeams.forEach(t => {
      let val = 0;
      if (item.metric === 'Overall Win%') val = getWinRate(t.record.overall.wins, t.record.overall.losses);
      if (item.metric === 'HP Win%') val = getWinRate(t.record.hardpoint.wins, t.record.hardpoint.losses);
      if (item.metric === 'SND Win%') val = getWinRate(t.record.snd.wins, t.record.snd.losses);
      if (item.metric === 'OVL Win%') val = getWinRate(t.record.overload.wins, t.record.overload.losses);
      if (item.metric === 'Team K/D') {
          const players = PLAYERS.filter(p => p.teamId === t.id);
          const avgKd = players.reduce((sum, p) => sum + p.stats.kd, 0) / (players.length || 1);
          val = Math.min(100, Math.max(0, (avgKd - 0.8) * 200)); // Normalize 0.8-1.3 to 0-100 scale roughly
      }
      obj[t.shortName] = val;
    });
    return obj;
  });

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md">
      <motion.div 
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="bg-dark-card border border-white/10 rounded-xl w-full max-w-5xl max-h-[90vh] overflow-y-auto flex flex-col shadow-2xl"
      >
        <div className="p-6 border-b border-white/10 flex justify-between items-center bg-black/50">
          <div>
            <h2 className="text-xl font-bold flex items-center gap-2">
              <Swords className="text-neon-green" /> TEAM COMPARISON ENGINE
            </h2>
            <p className="text-xs text-gray-500 font-mono mt-1">Analyzing tactical matchup variables</p>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-white/10 rounded-full transition-colors">
            <X size={20} />
          </button>
        </div>

        <div className="p-6 grid grid-cols-1 lg:grid-cols-3 gap-8">
           {/* Sidebar Controls */}
           <div className="space-y-6">
             <div className="space-y-2">
                {selectedTeams.map(team => (
                  <div key={team.id} className="flex items-center justify-between p-3 rounded bg-white/5 border border-white/5 hover:border-white/20 transition-colors">
                    <div className="flex items-center gap-3">
                      <div className="w-3 h-3 rounded-full shadow-[0_0_8px]" style={{ backgroundColor: team.colors.primary, boxShadow: `0 0 10px ${team.colors.primary}` }} />
                      <span className="font-bold text-lg">{team.shortName}</span>
                    </div>
                    <button onClick={() => onRemove(team.id)} className="text-gray-500 hover:text-white">
                      <X size={16} />
                    </button>
                  </div>
                ))}
             </div>
             
             {selectedTeams.length < 2 && (
               <div className="p-4 bg-yellow-500/10 border border-yellow-500/20 text-yellow-500 text-xs rounded flex items-center gap-2">
                 <Minus size={14} /> Select at least 2 teams to compare
               </div>
             )}
           </div>

           {/* Radar Chart */}
           <div className="lg:col-span-2 h-[350px] relative">
             <ResponsiveContainer width="100%" height="100%">
               <RadarChart cx="50%" cy="50%" outerRadius="70%" data={data}>
                 <PolarGrid stroke="#333" />
                 <PolarAngleAxis dataKey="metric" tick={{ fill: '#9ca3af', fontSize: 11, fontWeight: 'bold' }} />
                 <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
                 {selectedTeams.map((team, idx) => (
                   <Radar
                     key={team.id}
                     name={team.name}
                     dataKey={team.shortName}
                     stroke={team.colors.primary}
                     fill={team.colors.primary}
                     fillOpacity={0.15}
                     strokeWidth={2}
                   />
                 ))}
                 <Legend wrapperStyle={{ color: '#fff', fontSize: '12px' }} />
                 <RechartsTooltip contentStyle={{ backgroundColor: '#000', borderColor: '#333' }} itemStyle={{ color: '#fff' }} />
               </RadarChart>
             </ResponsiveContainer>
           </div>
        </div>

        {/* Comparison Table */}
        <div className="p-6 bg-black/20 border-t border-white/10">
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-center">
              <thead>
                <tr className="text-gray-500 font-mono text-xs uppercase border-b border-white/10">
                   <th className="p-3 text-left w-1/4">Metric</th>
                   {selectedTeams.map(t => (
                     <th key={t.id} className="p-3" style={{color: t.colors.primary}}>{t.name}</th>
                   ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {[
                  { label: 'CDL Points', key: 'cdlPoints' },
                  { label: 'Overall Wins', key: 'record.overall.wins' },
                  { label: 'Map W-L', val: (t: Team) => `${t.record.overall.wins * 3 + 5}-${t.record.overall.losses * 3 + 2}` }, // Mock map count
                  { label: 'Hardpoint Win %', val: (t: Team) => getWinRate(t.record.hardpoint.wins, t.record.hardpoint.losses) + '%' },
                  { label: 'SnD Win %', val: (t: Team) => getWinRate(t.record.snd.wins, t.record.snd.losses) + '%' },
                  { label: 'Overload Win %', val: (t: Team) => getWinRate(t.record.overload.wins, t.record.overload.losses) + '%' },
                ].map((row, idx) => (
                  <tr key={idx} className="hover:bg-white/5">
                    <td className="p-3 text-left font-mono text-gray-400 font-bold">{row.label}</td>
                    {selectedTeams.map(t => (
                      <td key={t.id} className="p-3 font-bold">
                        {/* @ts-ignore */}
                        {row.val ? row.val(t) : (row.key.includes('.') ? row.key.split('.').reduce((o,i)=>o[i], t) : t[row.key])}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

// --- MAIN PAGE ---

const Teams: React.FC = () => {
  const navigate = useNavigate();
  const [view, setView] = useState<'grid' | 'table'>('grid');
  const [search, setSearch] = useState('');
  const [filterType, setFilterType] = useState<'ALL' | 'TOP8' | 'BOTTOM4'>('ALL');
  const [sortBy, setSortBy] = useState<'points' | 'winrate' | 'name'>('points');
  const [selectedTeams, setSelectedTeams] = useState<string[]>([]);
  const [showComparison, setShowComparison] = useState(false);

  // Sorting and Filtering
  const processedTeams = useMemo(() => {
    let result = [...TEAMS];
    
    // Sort first to establish rank
    result.sort((a, b) => b.cdlPoints - a.cdlPoints);

    // Apply Filter Type
    if (filterType === 'TOP8') result = result.slice(0, 8);
    if (filterType === 'BOTTOM4') result = result.slice(8);

    // Search
    if (search) {
      result = result.filter(t => 
        t.name.toLowerCase().includes(search.toLowerCase()) || 
        t.shortName.toLowerCase().includes(search.toLowerCase())
      );
    }

    // Custom Sort (if different from points)
    if (sortBy === 'winrate') {
      result.sort((a, b) => {
        const rateA = getWinRate(a.record.overall.wins, a.record.overall.losses);
        const rateB = getWinRate(b.record.overall.wins, b.record.overall.losses);
        return rateB - rateA;
      });
    } else if (sortBy === 'name') {
      result.sort((a, b) => a.name.localeCompare(b.name));
    }

    return result;
  }, [search, sortBy, filterType]);

  const toggleSelect = (id: string) => {
    if (selectedTeams.includes(id)) {
      setSelectedTeams(prev => prev.filter(tid => tid !== id));
    } else {
      if (selectedTeams.length < 4) {
        setSelectedTeams(prev => [...prev, id]);
      }
    }
  };

  return (
    <div className="min-h-screen space-y-8 animate-fade-in pb-12">
      
      {/* 1. HEADER */}
      <div className="flex flex-col md:flex-row justify-between items-end border-b border-white/10 pb-6">
        <div>
          <h1 className="text-4xl font-sans font-black uppercase tracking-tighter">
            TEAMS <span className="text-neon-green">DATABASE</span>
          </h1>
          <p className="text-gray-400 font-mono mt-1">All 12 franchises competing in CDL 2026</p>
        </div>
        
        <div className="flex gap-4 items-center">
          {selectedTeams.length > 0 && (
            <button 
              onClick={() => setShowComparison(true)}
              className="px-4 py-2 bg-neon-green hover:bg-white text-black font-bold rounded flex items-center gap-2 animate-pulse transition-colors"
            >
              <Swords size={16} /> COMPARE ({selectedTeams.length})
            </button>
          )}
        </div>
      </div>

      {/* 2. STANDINGS CHART */}
      <StandingsChart />

      {/* 3. CONTROLS */}
      <div className="glass-panel p-4 rounded-xl border border-white/5 flex flex-col md:flex-row gap-4 justify-between items-center sticky top-20 z-30 backdrop-blur-md bg-black/80">
         
         <div className="flex items-center gap-4 w-full md:w-auto">
           {/* Search */}
           <div className="relative group flex-1 md:flex-none">
             <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 w-4 h-4 group-focus-within:text-neon-green" />
             <input 
               type="text" 
               placeholder="Search Franchise..." 
               value={search}
               onChange={(e) => setSearch(e.target.value)}
               className="bg-black/50 border border-white/10 rounded pl-10 pr-4 py-2 text-sm font-mono focus:border-neon-green outline-none w-full md:w-64 transition-all"
             />
           </div>

           {/* Quick Filters */}
           <div className="flex bg-black/50 border border-white/10 rounded p-1 hidden sm:flex">
             {[
               { id: 'ALL', label: 'ALL TEAMS' },
               { id: 'TOP8', label: 'TOP 8' },
               { id: 'BOTTOM4', label: 'BOTTOM 4' }
             ].map(f => (
               <button
                 key={f.id}
                 onClick={() => setFilterType(f.id as any)}
                 className={clsx(
                   "px-3 py-1.5 rounded text-xs font-bold transition-colors",
                   filterType === f.id ? "bg-white/10 text-white" : "text-gray-500 hover:text-white"
                 )}
               >
                 {f.label}
               </button>
             ))}
           </div>
         </div>

         <div className="flex items-center gap-4 w-full md:w-auto">
            {/* Sort */}
            <div className="relative flex-1 md:flex-none">
              <select 
                value={sortBy} 
                onChange={(e) => setSortBy(e.target.value as any)}
                className="w-full md:w-40 bg-black/50 border border-white/10 rounded pl-3 pr-8 py-2 text-sm font-mono appearance-none focus:border-neon-green outline-none cursor-pointer"
              >
                <option value="points">CDL POINTS</option>
                <option value="winrate">WIN RATE</option>
                <option value="name">ALPHABETICAL</option>
              </select>
              <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500 pointer-events-none" />
            </div>

            {/* View Toggle */}
            <div className="flex bg-black/50 border border-white/10 rounded p-1">
               <button 
                 onClick={() => setView('grid')}
                 className={clsx("p-2 rounded transition-colors", view === 'grid' ? "bg-neon-green text-black" : "text-gray-500 hover:text-white")}
               >
                 <LayoutGrid size={16} />
               </button>
               <button 
                 onClick={() => setView('table')}
                 className={clsx("p-2 rounded transition-colors", view === 'table' ? "bg-neon-green text-black" : "text-gray-500 hover:text-white")}
               >
                 <List size={16} />
               </button>
            </div>
         </div>
      </div>

      {/* 4. CONTENT GRID/TABLE */}
      <AnimatePresence mode='wait'>
        {view === 'grid' ? (
          <motion.div 
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
          >
            {processedTeams.map((team) => {
              // Calculate rank from global list to maintain correct rank even when filtered
              const rank = TEAMS.sort((a,b) => b.cdlPoints - a.cdlPoints).findIndex(t => t.id === team.id) + 1;
              
              return (
                <TeamCard 
                  key={team.id} 
                  team={team} 
                  rank={rank}
                  isSelected={selectedTeams.includes(team.id)}
                  onSelect={toggleSelect}
                />
              );
            })}
          </motion.div>
        ) : (
          <motion.div 
             initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
             className="glass-panel border border-white/10 rounded-xl overflow-hidden"
          >
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-white/5 text-gray-400 font-mono text-xs uppercase sticky top-0 z-10 backdrop-blur-md">
                  <tr>
                    <th className="px-6 py-4 text-left cursor-pointer hover:text-white" onClick={() => setSortBy('points')}>Rank</th>
                    <th className="px-6 py-4 text-left cursor-pointer hover:text-white" onClick={() => setSortBy('name')}>Team</th>
                    <th className="px-6 py-4 text-center">W</th>
                    <th className="px-6 py-4 text-center">L</th>
                    <th className="px-6 py-4 text-center cursor-pointer hover:text-white" onClick={() => setSortBy('winrate')}>Win %</th>
                    <th className="px-6 py-4 text-left w-32 cursor-pointer hover:text-white" onClick={() => setSortBy('points')}>Points</th>
                    <th className="px-6 py-4 text-center">Map Win%</th>
                    <th className="px-6 py-4 text-center">Form</th>
                    <th className="px-6 py-4 text-center">Trend</th>
                    <th className="px-6 py-4 text-center">Compare</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {processedTeams.map((team) => {
                     const rank = TEAMS.sort((a,b) => b.cdlPoints - a.cdlPoints).findIndex(t => t.id === team.id) + 1;
                     const winRate = getWinRate(team.record.overall.wins, team.record.overall.losses);
                     const form = getFormDots(team.id);
                     const trend = getTrend(form);
                     const isQualified = rank <= 8;

                     return (
                       <tr 
                         key={team.id} 
                         onClick={() => navigate(`/teams/${team.id}`, { state: { team } })}
                         className={clsx(
                           "hover:bg-white/5 transition-colors group cursor-pointer border-l-4",
                           isQualified ? "border-l-neon-green" : "border-l-transparent"
                         )}
                       >
                         <td className="px-6 py-4 font-mono text-gray-500">#{rank}</td>
                         <td className="px-6 py-4 flex items-center gap-3">
                           <img src={team.logoUrl} className="w-8 h-8 object-contain" />
                           <span className="font-bold">{team.name}</span>
                         </td>
                         <td className="px-6 py-4 text-center font-mono">{team.record.overall.wins}</td>
                         <td className="px-6 py-4 text-center font-mono">{team.record.overall.losses}</td>
                         <td className="px-6 py-4 text-center font-bold" style={{ color: winRate > 50 ? '#00FF41' : '#FF0000' }}>{winRate}%</td>
                         <td className="px-6 py-4">
                           <div className="flex items-center gap-3">
                             <span className="font-mono w-8 font-bold text-white">{team.cdlPoints}</span>
                             <div className="flex-1 h-1.5 bg-gray-800 rounded-full overflow-hidden w-24">
                               <div 
                                 className="h-full rounded-full" 
                                 style={{ width: `${(team.cdlPoints / 150) * 100}%`, backgroundColor: team.colors.primary }} 
                               />
                             </div>
                           </div>
                         </td>
                         <td className="px-6 py-4 text-center font-mono text-gray-400">
                           {/* Mock map win rate derived roughly from series win rate for demo */}
                           {Math.min(100, Math.max(20, winRate + (Math.random() * 10 - 5))).toFixed(0)}%
                         </td>
                         <td className="px-6 py-4">
                           <div className="flex justify-center gap-1">
                             {form.map((r,i) => (
                               <div key={i} className={clsx("w-2 h-2 rounded-full", r === 'W' ? "bg-neon-green shadow-[0_0_5px_#00FF41]" : "bg-red-500 opacity-40")} />
                             ))}
                           </div>
                         </td>
                         <td className="px-6 py-4 text-center">
                           {trend === 'heating' && <TrendingUp size={16} className="text-neon-green mx-auto" />}
                           {trend === 'cooling' && <TrendingDown size={16} className="text-red-500 mx-auto" />}
                           {trend === 'neutral' && <Minus size={16} className="text-gray-600 mx-auto" />}
                         </td>
                         <td className="px-6 py-4 text-center">
                            <button 
                              onClick={(e) => { e.stopPropagation(); toggleSelect(team.id); }}
                              className={clsx(
                                "p-2 rounded border transition-colors",
                                selectedTeams.includes(team.id) 
                                  ? "bg-neon-green border-neon-green text-black" 
                                  : "border-white/20 text-gray-500 hover:border-white hover:text-white"
                              )}
                            >
                              <Swords size={14} />
                            </button>
                         </td>
                       </tr>
                     );
                  })}
                </tbody>
              </table>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 5. COMPARISON MODAL */}
      {showComparison && (
        <ComparisonModal 
          selectedIds={selectedTeams} 
          onClose={() => setShowComparison(false)} 
          onRemove={toggleSelect}
        />
      )}
    </div>
  );
};

export default Teams;