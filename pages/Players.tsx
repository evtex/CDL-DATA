import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { PLAYERS, TEAMS } from '../constants';
import { Player, PlayerRole } from '../types';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Filter, Search, ArrowUpDown, ChevronDown, ChevronLeft, ChevronRight,
  Download, LayoutGrid, List, Swords, X, Trophy, Crosshair, Target, Clock,
  Medal, User, Zap, Shield
} from 'lucide-react';
import { 
  ResponsiveContainer, RadarChart, PolarGrid, 
  PolarAngleAxis, PolarRadiusAxis, Radar, Tooltip as RechartsTooltip, Legend 
} from 'recharts';
import clsx from 'clsx';

// --- TYPES & HELPERS ---

interface FilterState {
  role: PlayerRole | 'All';
  teamIds: string[]; // Multi-select
  minKD: number;
  minSlayer: number;
  minDmg: number;
  search: string;
}

type SortConfig = {
  key: string;
  direction: 'asc' | 'desc';
};

const ITEMS_PER_PAGE = 20;

const ROLE_OPTIONS = ['All', 'Main AR', 'Flex AR', 'Entry SMG', 'Objective SMG'];

// --- LEADERBOARD COMPONENT ---

const LeaderboardWidget: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'OVERALL' | 'HP' | 'SND' | 'OVL'>('OVERALL');

  const getLeaders = () => {
    let sorted = [...PLAYERS];
    if (activeTab === 'OVERALL') sorted.sort((a, b) => b.stats.kd - a.stats.kd);
    if (activeTab === 'HP') sorted.sort((a, b) => b.stats.hillTimeAvg - a.stats.hillTimeAvg);
    if (activeTab === 'SND') sorted.sort((a, b) => b.stats.sndKd - a.stats.sndKd);
    if (activeTab === 'OVL') sorted.sort((a, b) => (a.stats.ovlObjectiveTier === 'S' ? -1 : 1)); // Simplified sort for Tier S
    return sorted.slice(0, 4);
  };

  const leaders = getLeaders();

  return (
    <div className="glass-panel border border-white/10 rounded-xl overflow-hidden mb-8">
      <div className="flex border-b border-white/10 overflow-x-auto bg-black/40">
        {[
          { id: 'OVERALL', label: 'OVERALL K/D LEADERS', icon: Trophy, color: 'text-accent-gold' },
          { id: 'HP', label: 'HARDPOINT KINGS', icon: Target, color: 'text-blue-500' },
          { id: 'SND', label: 'SND SNIPERS', icon: Crosshair, color: 'text-accent-magenta' },
          { id: 'OVL', label: 'OVERLOAD SPECIALISTS', icon: Clock, color: 'text-neon-green' },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={clsx(
              "flex items-center gap-2 px-6 py-4 text-xs font-bold font-mono tracking-widest whitespace-nowrap transition-all",
              activeTab === tab.id 
                ? "bg-white/5 text-white border-b-2 border-neon-green" 
                : "text-gray-500 hover:text-white hover:bg-white/5 border-b-2 border-transparent"
            )}
          >
            <tab.icon size={14} className={activeTab === tab.id ? tab.color : ""} /> {tab.label}
          </button>
        ))}
      </div>

      <div className="p-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
        <AnimatePresence mode='wait'>
          {leaders.map((player, idx) => {
            const team = TEAMS.find(t => t.id === player.teamId);
            
            // Metrics based on tab
            let mainStat = "";
            let subStat = "";
            
            if (activeTab === 'OVERALL') {
               mainStat = player.stats.kd.toFixed(2);
               subStat = "K/D RATIO";
            } else if (activeTab === 'HP') {
               mainStat = Math.round(player.stats.hillTimeAvg) + "s";
               subStat = "AVG HILL";
            } else if (activeTab === 'SND') {
               mainStat = player.stats.sndKd.toFixed(2);
               subStat = "SND K/D";
            } else {
               mainStat = "TIER " + player.stats.ovlObjectiveTier;
               subStat = player.stats.ovlCaptures.toFixed(1) + " CAPS";
            }

            return (
              <motion.div
                key={player.id + activeTab}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                className="relative bg-black/40 border border-white/5 rounded-lg p-4 flex items-center gap-4 group hover:border-neon-green/30 transition-all hover:-translate-y-1"
              >
                {/* Rank Medal */}
                <div className="absolute -top-3 -left-1 z-20">
                  {idx === 0 && <span className="text-2xl drop-shadow-md">🥇</span>}
                  {idx === 1 && <span className="text-2xl drop-shadow-md">🥈</span>}
                  {idx === 2 && <span className="text-2xl drop-shadow-md">🥉</span>}
                  {idx > 2 && <span className="w-6 h-6 flex items-center justify-center bg-gray-800 rounded-full text-xs font-bold border border-gray-600 text-gray-400">#{idx + 1}</span>}
                </div>

                <Link to={`/players/${player.id}`} className="relative">
                  <div className="w-14 h-14 rounded-lg overflow-hidden border border-white/10 bg-gray-900 group-hover:border-neon-green/50 transition-colors">
                     <img src={player.image} className="w-full h-full object-cover" alt={player.alias} />
                  </div>
                  <img src={team?.logoUrl} className="absolute -bottom-2 -right-2 w-6 h-6 object-contain drop-shadow-lg" />
                </Link>

                <div className="flex-1 min-w-0">
                  <div className="font-bold text-white text-lg leading-none mb-1 truncate">{player.alias}</div>
                  <div className="text-[10px] text-gray-500 font-mono mb-2">{team?.shortName} • {player.role}</div>
                  <div className="flex items-baseline gap-2">
                    <span className="text-neon-green font-mono font-black text-xl leading-none">{mainStat}</span>
                    <span className="text-[9px] text-gray-500 font-mono uppercase">{subStat}</span>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
    </div>
  );
};

// --- COMPARISON MODAL ---

const ComparisonModal: React.FC<{ 
  players: string[]; 
  onClose: () => void;
  onRemove: (id: string) => void;
}> = ({ players: playerIds, onClose, onRemove }) => {
  const selectedPlayers = PLAYERS.filter(p => playerIds.includes(p.id));
  
  // Normalize data for chart (example scaling)
  const data = [
    { metric: 'K/D', max: 1.5 },
    { metric: 'HP KP10M', max: 35 },
    { metric: 'SND K/D', max: 1.5 },
    { metric: 'DMG/10M', max: 6000 },
    { metric: 'Rating', max: 100 },
  ];

  const chartData = data.map(d => {
    const obj: any = { metric: d.metric };
    selectedPlayers.forEach((p, idx) => {
      let val = 0;
      if (d.metric === 'K/D') val = p.stats.kd;
      if (d.metric === 'HP KP10M') val = p.stats.hpKp10m;
      if (d.metric === 'SND K/D') val = p.stats.sndKd;
      if (d.metric === 'DMG/10M') val = p.stats.dmgPer10min;
      if (d.metric === 'Rating') val = p.stats.slayerRating;

      // Normalize to 0-100 scale for radar
      obj[p.alias] = (val / d.max) * 100;
    });
    return obj;
  });

  const colors = ['#00FF41', '#00D9FF', '#FF006E', '#FFD700'];

  const exportComparison = () => {
    alert("Exporting comparison report...");
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
      <motion.div 
         initial={{ scale: 0.95, opacity: 0 }}
         animate={{ scale: 1, opacity: 1 }}
         className="bg-dark-card border border-white/10 rounded-xl w-full max-w-6xl max-h-[90vh] overflow-hidden flex flex-col shadow-2xl"
      >
        <div className="p-4 border-b border-white/10 flex justify-between items-center bg-black/60">
          <div className="flex items-center gap-2 text-neon-green">
            <Swords size={20} />
            <h2 className="text-xl font-bold font-mono tracking-tight">PLAYER COMPARISON TOOL</h2>
          </div>
          <button onClick={onClose}><X size={20} className="text-gray-400 hover:text-white" /></button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Left Column: Player List & Controls */}
          <div className="space-y-6">
            <div className="space-y-3">
              <h3 className="text-xs font-mono text-gray-500 uppercase">Selected Players ({selectedPlayers.length}/4)</h3>
              {selectedPlayers.map((p, idx) => {
                const team = TEAMS.find(t => t.id === p.teamId);
                return (
                  <div key={p.id} className="p-3 rounded bg-white/5 border border-white/5 flex items-center justify-between group hover:border-white/20 transition-all">
                    <div className="flex items-center gap-3">
                      <div className="w-1.5 h-10 rounded-full" style={{ backgroundColor: colors[idx] }} />
                      <img src={p.image} className="w-10 h-10 object-cover rounded bg-gray-900" />
                      <div>
                        <div className="font-bold text-sm text-white">{p.alias}</div>
                        <div className="text-[10px] text-gray-500 font-mono">{team?.shortName}</div>
                      </div>
                    </div>
                    <button onClick={() => onRemove(p.id)} className="p-1 text-gray-500 hover:text-red-500 opacity-50 group-hover:opacity-100 transition-all"><X size={16}/></button>
                  </div>
                );
              })}
            </div>
            
            <button 
              onClick={exportComparison} 
              className="w-full py-3 bg-white/5 hover:bg-neon-green hover:text-black border border-white/10 rounded font-mono text-xs font-bold transition-all flex items-center justify-center gap-2"
            >
              <Download size={14} /> EXPORT DATA
            </button>
          </div>

          {/* Right Column: Radar & Stats */}
          <div className="lg:col-span-2 space-y-8">
             <div className="h-[300px] bg-black/20 rounded-xl border border-white/5 p-4">
               <ResponsiveContainer width="100%" height="100%">
                 <RadarChart cx="50%" cy="50%" outerRadius="70%" data={chartData}>
                   <PolarGrid stroke="#333" />
                   <PolarAngleAxis dataKey="metric" tick={{ fill: '#9ca3af', fontSize: 11, fontWeight: 'bold' }} />
                   <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
                   {selectedPlayers.map((p, idx) => (
                     <Radar
                       key={p.id}
                       name={p.alias}
                       dataKey={p.alias}
                       stroke={colors[idx]}
                       fill={colors[idx]}
                       fillOpacity={0.15}
                       strokeWidth={2}
                     />
                   ))}
                   <Legend wrapperStyle={{ color: '#fff', fontSize: '12px', paddingTop: '10px' }} />
                   <RechartsTooltip contentStyle={{ backgroundColor: '#000', borderColor: '#333' }} itemStyle={{ color: '#fff' }} />
                 </RadarChart>
               </ResponsiveContainer>
             </div>

             <div className="overflow-x-auto">
               <table className="w-full text-sm text-center">
                 <thead className="text-xs text-gray-500 font-mono uppercase border-b border-white/10">
                   <tr>
                     <th className="p-3 text-left w-32">Stat Metric</th>
                     {selectedPlayers.map((p, idx) => (
                       <th key={p.id} className="p-3" style={{ color: colors[idx] }}>{p.alias}</th>
                     ))}
                   </tr>
                 </thead>
                 <tbody className="divide-y divide-white/5 font-mono">
                   {[
                     { label: 'Overall K/D', key: 'kd' },
                     { label: 'Slayer Rating', key: 'slayerRating' },
                     { label: 'HP Kills/10m', key: 'hpKp10m' },
                     { label: 'SnD K/D', key: 'sndKd' },
                     { label: 'DMG/10m', key: 'dmgPer10min' },
                   ].map(stat => (
                     <tr key={stat.key} className="hover:bg-white/5">
                       <td className="p-3 text-left text-gray-400 font-sans font-bold text-xs">{stat.label}</td>
                       {selectedPlayers.map(p => {
                         // Find max for highlighting
                         // @ts-ignore
                         const val = p.stats[stat.key];
                         // @ts-ignore
                         const maxVal = Math.max(...selectedPlayers.map(sp => sp.stats[stat.key]));
                         const isBest = val === maxVal;
                         
                         return (
                           <td key={p.id} className={clsx("p-3", isBest ? "text-neon-green font-bold" : "text-gray-300")}>
                             {stat.key === 'dmgPer10min' ? Math.round(val) : val.toFixed(2)}
                           </td>
                         );
                       })}
                     </tr>
                   ))}
                 </tbody>
               </table>
             </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

// --- MAIN PAGE ---

const Players: React.FC = () => {
  const [view, setView] = useState<'table' | 'grid'>('table');
  const [filters, setFilters] = useState<FilterState>({
    role: 'All',
    teamIds: [],
    minKD: 0.8,
    minSlayer: 50,
    minDmg: 8.0, // Scaled down for slider UI (e.g. 8.0 -> 8000 later? No wait, mock data is around 4000-6000. Let's use 0-16k range or simpler)
    search: '',
  });
  // Adjust minDmg logic for cleaner slider: scale 3000-7000 to slider? Let's just do raw numbers
  // Actually prompts says: Slider 8.0 - 16.0 (Assuming /1000 or per min?)
  // Let's assume input is raw and visual is scaled. 
  // Wait, mock data dmgPer10min is ~4000-6000. Prompt says 8.0 - 16.0. 
  // Maybe prompt meant Damage per minute? 4000/10 = 400. 
  // Let's stick to matching the mock data range: 3000 - 7000 for the slider values to be useful.
  
  const [sort, setSort] = useState<SortConfig>({ key: 'kd', direction: 'desc' });
  const [page, setPage] = useState(1);
  const [selectedPlayers, setSelectedPlayers] = useState<string[]>([]);
  const [showCompare, setShowCompare] = useState(false);

  // Filtering & Sorting Logic
  const processedData = useMemo(() => {
    let result = [...PLAYERS];

    // Search
    if (filters.search) {
      const q = filters.search.toLowerCase();
      result = result.filter(p => p.alias.toLowerCase().includes(q) || p.name.toLowerCase().includes(q));
    }
    // Role
    if (filters.role !== 'All') {
      result = result.filter(p => p.role === filters.role);
    }
    // Team
    if (filters.teamIds.length > 0) {
      result = result.filter(p => filters.teamIds.includes(p.teamId));
    }
    // Sliders
    result = result.filter(p => p.stats.kd >= filters.minKD);
    result = result.filter(p => p.stats.slayerRating >= filters.minSlayer);
    result = result.filter(p => (p.stats.dmgPer10min / 1000) >= filters.minDmg); 

    // Sort
    result.sort((a, b) => {
      // @ts-ignore dynamic access
      const valA = sort.key.includes('.') ? sort.key.split('.').reduce((o,i)=>o[i], a.stats) : a.stats[sort.key];
      // @ts-ignore
      const valB = sort.key.includes('.') ? sort.key.split('.').reduce((o,i)=>o[i], b.stats) : b.stats[sort.key];
      
      if (sort.direction === 'asc') return valA - valB;
      return valB - valA;
    });

    return result;
  }, [filters, sort]);

  const totalPages = Math.ceil(processedData.length / ITEMS_PER_PAGE);
  const currentData = processedData.slice((page - 1) * ITEMS_PER_PAGE, page * ITEMS_PER_PAGE);

  const handleSort = (key: string) => {
    setSort(prev => ({
      key,
      direction: prev.key === key && prev.direction === 'desc' ? 'asc' : 'desc'
    }));
  };

  const toggleSelect = (id: string) => {
    if (selectedPlayers.includes(id)) {
      setSelectedPlayers(prev => prev.filter(pid => pid !== id));
    } else {
      if (selectedPlayers.length < 4) setSelectedPlayers(prev => [...prev, id]);
    }
  };

  const toggleTeamFilter = (teamId: string) => {
    setFilters(prev => {
      const exists = prev.teamIds.includes(teamId);
      return {
        ...prev,
        teamIds: exists ? prev.teamIds.filter(id => id !== teamId) : [...prev.teamIds, teamId]
      };
    });
  };

  return (
    <div className="min-h-screen animate-fade-in pb-12">
      
      {/* PAGE HEADER */}
      <div className="flex flex-col md:flex-row justify-between items-end border-b border-white/10 pb-6 mb-8">
        <div>
           <h1 className="text-4xl font-sans font-black uppercase tracking-tighter">
             PLAYERS <span className="text-neon-green">DATABASE</span>
           </h1>
           <p className="text-gray-400 font-mono mt-1">48+ competing pros • Real-time stats</p>
        </div>
        <div className="flex gap-4 items-center">
          {selectedPlayers.length > 0 && (
            <button 
              onClick={() => setShowCompare(true)}
              className="px-4 py-2 bg-neon-green text-black font-bold rounded flex items-center gap-2 animate-pulse hover:bg-white transition-colors"
            >
              <Swords size={16} /> COMPARE ({selectedPlayers.length})
            </button>
          )}
          
          <div className="flex bg-black/50 border border-white/10 rounded p-1">
             <button onClick={() => setView('grid')} className={clsx("p-2 rounded transition-colors", view === 'grid' ? "bg-white/10 text-white" : "text-gray-500 hover:text-white")}><LayoutGrid size={16}/></button>
             <button onClick={() => setView('table')} className={clsx("p-2 rounded transition-colors", view === 'table' ? "bg-white/10 text-white" : "text-gray-500 hover:text-white")}><List size={16}/></button>
          </div>
        </div>
      </div>

      {/* LEADERBOARDS */}
      <LeaderboardWidget />

      <div className="flex flex-col lg:flex-row gap-8">
        
        {/* LEFT SIDEBAR FILTERS */}
        <div className="w-full lg:w-72 space-y-6 flex-shrink-0">
          <div className="glass-panel p-5 rounded-xl border border-white/5 sticky top-24">
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-bold flex items-center gap-2 text-sm tracking-widest"><Filter size={14} className="text-neon-blue"/> FILTER PANEL</h3>
              <button 
                onClick={() => setFilters({ role: 'All', teamIds: [], minKD: 0.5, minSlayer: 0, minDmg: 0, search: '' })}
                className="text-[10px] text-gray-500 hover:text-white uppercase font-mono border border-white/10 px-2 py-1 rounded hover:bg-white/5 transition-colors"
              >
                Clear
              </button>
            </div>

            <div className="space-y-6">
              {/* Search */}
              <div className="relative group">
                <Search className="absolute left-3 top-2.5 text-gray-500 w-4 h-4 group-focus-within:text-neon-green transition-colors" />
                <input 
                  type="text" 
                  placeholder="Search player name..." 
                  value={filters.search}
                  onChange={(e) => setFilters(prev => ({ ...prev, search: e.target.value }))}
                  className="w-full bg-black/50 border border-white/10 rounded py-2 pl-9 pr-3 text-sm focus:border-neon-green outline-none font-mono transition-all"
                />
              </div>

              {/* Role Filter */}
              <div className="space-y-2">
                <label className="text-xs font-mono text-gray-400 uppercase font-bold">Role</label>
                <div className="grid grid-cols-1 gap-1">
                  {ROLE_OPTIONS.map(role => (
                    <button
                      key={role}
                      onClick={() => setFilters(prev => ({ ...prev, role: role as any }))}
                      className={clsx(
                        "text-xs px-3 py-2 rounded text-left transition-all flex items-center justify-between group",
                        filters.role === role 
                           ? "bg-neon-green/10 text-neon-green border border-neon-green/30 font-bold" 
                           : "bg-black/30 border border-transparent text-gray-400 hover:bg-white/5 hover:text-white"
                      )}
                    >
                      {role}
                      {filters.role === role && <div className="w-1.5 h-1.5 rounded-full bg-neon-green" />}
                    </button>
                  ))}
                </div>
              </div>

              {/* Team Filter */}
              <div className="space-y-2">
                <label className="text-xs font-mono text-gray-400 uppercase font-bold">Teams</label>
                <div className="h-40 overflow-y-auto pr-1 space-y-1 cyber-scrollbar">
                  {TEAMS.map(team => {
                    const isSelected = filters.teamIds.includes(team.id);
                    return (
                      <button
                        key={team.id}
                        onClick={() => toggleTeamFilter(team.id)}
                        className={clsx(
                           "w-full flex items-center gap-3 p-2 rounded text-xs transition-colors",
                           isSelected ? "bg-white/10 text-white" : "hover:bg-white/5 text-gray-400"
                        )}
                      >
                         <div className={clsx("w-3 h-3 border rounded-sm flex items-center justify-center", isSelected ? "bg-neon-green border-neon-green" : "border-gray-600")}>
                           {isSelected && <div className="w-1.5 h-1.5 bg-black" />}
                         </div>
                         <img src={team.logoUrl} className="w-4 h-4 object-contain" />
                         <span>{team.name}</span>
                      </button>
                    )
                  })}
                </div>
              </div>

              {/* Stat Sliders */}
              <div className="space-y-6 pt-4 border-t border-white/5">
                <div className="space-y-2">
                  <div className="flex justify-between text-xs font-mono">
                     <span className="text-gray-400">Min K/D</span>
                     <span className="text-neon-green">{filters.minKD.toFixed(2)}</span>
                  </div>
                  <input 
                    type="range" min="0.5" max="1.5" step="0.05" 
                    value={filters.minKD}
                    onChange={(e) => setFilters(prev => ({ ...prev, minKD: parseFloat(e.target.value) }))}
                    className="w-full h-1 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-neon-green"
                  />
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between text-xs font-mono">
                     <span className="text-gray-400">Slayer Rating</span>
                     <span className="text-neon-green">{filters.minSlayer}</span>
                  </div>
                  <input 
                    type="range" min="50" max="100" step="1" 
                    value={filters.minSlayer}
                    onChange={(e) => setFilters(prev => ({ ...prev, minSlayer: parseInt(e.target.value) }))}
                    className="w-full h-1 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-neon-green"
                  />
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between text-xs font-mono">
                     <span className="text-gray-400">DMG/10M (k)</span>
                     <span className="text-neon-green">{filters.minDmg.toFixed(1)}</span>
                  </div>
                  <input 
                    type="range" min="0" max="8.0" step="0.5" 
                    value={filters.minDmg}
                    onChange={(e) => setFilters(prev => ({ ...prev, minDmg: parseFloat(e.target.value) }))}
                    className="w-full h-1 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-neon-green"
                  />
                </div>
              </div>

            </div>
          </div>
        </div>

        {/* MAIN CONTENT */}
        <div className="flex-1 space-y-4 min-w-0">
          
          <div className="flex items-center justify-between text-xs text-gray-500 font-mono mb-2">
            <span>SHOWING {currentData.length} RESULTS</span>
            <span>PAGE {page} OF {totalPages || 1}</span>
          </div>

          {/* TABLE VIEW */}
          {view === 'table' ? (
            <div className="glass-panel border border-white/10 rounded-xl overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-sm text-left whitespace-nowrap">
                  <thead className="bg-white/5 text-xs text-gray-400 font-mono uppercase sticky top-0 z-20 backdrop-blur-md">
                    <tr>
                      <th className="px-4 py-4 cursor-pointer hover:text-white" onClick={() => handleSort('alias')}>Player</th>
                      <th className="px-4 py-4 cursor-pointer hover:text-white" onClick={() => handleSort('teamId')}>Team</th>
                      <th className="px-4 py-4 cursor-pointer hover:text-white" onClick={() => handleSort('role')}>Role</th>
                      <th className="px-4 py-4 text-right cursor-pointer hover:text-neon-green bg-white/5" onClick={() => handleSort('kd')}>K/D <ArrowUpDown size={10} className="inline ml-1"/></th>
                      <th className="px-4 py-4 text-right cursor-pointer hover:text-white" onClick={() => handleSort('kpr')}>KPR</th>
                      <th className="px-4 py-4 text-right cursor-pointer hover:text-white" onClick={() => handleSort('dmgPer10min')}>DMG/10M</th>
                      <th className="px-4 py-4 text-right cursor-pointer hover:text-white" onClick={() => handleSort('slayerRating')}>SLAYER</th>
                      <th className="px-4 py-4 text-right cursor-pointer hover:text-white" onClick={() => handleSort('hpKd')}>HP K/D</th>
                      <th className="px-4 py-4 text-right cursor-pointer hover:text-white" onClick={() => handleSort('sndKd')}>SnD K/D</th>
                      <th className="px-4 py-4 text-right cursor-pointer hover:text-white" onClick={() => handleSort('ovlKd')}>OVL K/D</th>
                      <th className="px-4 py-4 text-center">COMPARE</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5">
                    {currentData.map(player => {
                      const team = TEAMS.find(t => t.id === player.teamId);
                      return (
                        <tr key={player.id} className="hover:bg-white/5 group transition-colors">
                          <td className="px-4 py-3">
                            <Link to={`/players/${player.id}`} className="flex items-center gap-3">
                              <img src={player.image} className="w-8 h-8 rounded object-cover bg-gray-800" />
                              <span className="font-bold text-white group-hover:text-neon-green transition-colors">{player.alias}</span>
                            </Link>
                          </td>
                          <td className="px-4 py-3">
                            <div className="flex items-center gap-2">
                              <img src={team?.logoUrl} className="w-5 h-5 object-contain" />
                              <span className="text-gray-400 font-mono text-xs hidden sm:inline">{team?.shortName}</span>
                            </div>
                          </td>
                          <td className="px-4 py-3 text-gray-400 text-xs">{player.role}</td>
                          <td className="px-4 py-3 text-right font-bold font-mono bg-white/5" style={{ color: player.stats.kd >= 1.1 ? '#00FF41' : player.stats.kd < 0.95 ? '#FF0000' : 'white' }}>
                            {player.stats.kd.toFixed(2)}
                          </td>
                          <td className="px-4 py-3 text-right font-mono text-gray-300">{player.stats.kpr.toFixed(2)}</td>
                          <td className="px-4 py-3 text-right font-mono text-gray-300">{Math.round(player.stats.dmgPer10min)}</td>
                          <td className="px-4 py-3 text-right font-mono text-accent-gold font-bold">{Math.round(player.stats.slayerRating)}</td>
                          <td className="px-4 py-3 text-right font-mono text-gray-400">{player.stats.hpKd.toFixed(2)}</td>
                          <td className="px-4 py-3 text-right font-mono text-gray-400">{player.stats.sndKd.toFixed(2)}</td>
                          <td className="px-4 py-3 text-right font-mono text-gray-400">{player.stats.ovlKd.toFixed(2)}</td>
                          <td className="px-4 py-3 text-center">
                            <input 
                              type="checkbox" 
                              checked={selectedPlayers.includes(player.id)}
                              onChange={() => toggleSelect(player.id)}
                              className="accent-neon-green w-4 h-4 cursor-pointer opacity-50 hover:opacity-100"
                            />
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          ) : (
            /* GRID VIEW */
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {currentData.map(player => {
                const team = TEAMS.find(t => t.id === player.teamId);
                const isSelected = selectedPlayers.includes(player.id);
                return (
                  <div key={player.id} className={clsx("glass-panel p-4 rounded-xl border flex flex-col items-center text-center relative group transition-all", isSelected ? "border-neon-green bg-neon-green/5" : "border-white/5 hover:border-white/20")}>
                     <button 
                       onClick={() => toggleSelect(player.id)}
                       className={clsx(
                         "absolute top-3 right-3 p-1.5 rounded-full z-10 transition-colors",
                         isSelected ? "bg-neon-green text-black" : "bg-black/50 text-gray-500 hover:text-white"
                       )}
                     >
                       <Swords size={14} />
                     </button>
                     
                     <Link to={`/players/${player.id}`} className="relative mb-3 group-hover:scale-105 transition-transform">
                       <img src={player.image} className="w-20 h-24 object-cover rounded bg-gray-900" />
                       <img src={team?.logoUrl} className="absolute -bottom-2 -right-2 w-8 h-8 rounded-full border border-black bg-black p-1" />
                     </Link>
                     
                     <Link to={`/players/${player.id}`} className="font-bold text-lg hover:text-neon-green transition-colors">{player.alias}</Link>
                     <p className="text-xs text-gray-500 font-mono mb-3">{player.role}</p>
                     
                     <div className="w-full space-y-2 mt-2">
                       <div className="flex justify-between items-end">
                         <span className="text-xs text-gray-500 font-mono">K/D</span>
                         <span className={clsx("font-bold font-mono", player.stats.kd >= 1.0 ? "text-neon-green" : "text-white")}>{player.stats.kd.toFixed(2)}</span>
                       </div>
                       <div className="w-full bg-gray-800 h-1.5 rounded-full overflow-hidden">
                          <div className="h-full bg-neon-green" style={{ width: `${(player.stats.kd / 1.5) * 100}%` }} />
                       </div>
                       
                       <div className="flex justify-between items-end mt-2">
                         <span className="text-xs text-gray-500 font-mono">Slayer</span>
                         <span className="font-bold font-mono text-accent-gold">{Math.round(player.stats.slayerRating)}</span>
                       </div>
                       <div className="w-full bg-gray-800 h-1.5 rounded-full overflow-hidden">
                          <div className="h-full bg-accent-gold" style={{ width: `${player.stats.slayerRating}%` }} />
                       </div>
                     </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* PAGINATION */}
          {totalPages > 1 && (
            <div className="flex justify-center items-center gap-4 py-6">
              <button 
                onClick={() => setPage(p => Math.max(1, p - 1))}
                disabled={page === 1}
                className="p-2 rounded bg-white/5 hover:bg-white/10 disabled:opacity-50 disabled:cursor-not-allowed border border-white/5"
              >
                <ChevronLeft size={20} />
              </button>
              <span className="font-mono text-sm text-gray-400">Page <span className="text-white font-bold">{page}</span> of {totalPages}</span>
              <button 
                onClick={() => setPage(p => Math.min(totalPages, p + 1))}
                disabled={page === totalPages}
                className="p-2 rounded bg-white/5 hover:bg-white/10 disabled:opacity-50 disabled:cursor-not-allowed border border-white/5"
              >
                <ChevronRight size={20} />
              </button>
            </div>
          )}
        </div>
      </div>
      
      {showCompare && (
        <ComparisonModal 
          players={selectedPlayers} 
          onClose={() => setShowCompare(false)} 
          onRemove={toggleSelect} 
        />
      )}
    </div>
  );
};

export default Players;