import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
  LineChart, Line, AreaChart, Area, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar
} from 'recharts';
import { 
  Crosshair, Map as MapIcon, Shield, TrendingUp, AlertTriangle, ChevronRight, 
  Layers, Target, Zap, Swords, Box, Flame, BarChart2, Clock, Users
} from 'lucide-react';
import clsx from 'clsx';
import { PLAYERS } from '../constants';

// --- MOCK DATA (BO7 EARLY META) ---

const WEAPON_USAGE = [
  { name: 'Jackal PDW', value: 48, color: '#00FF41' },
  { name: 'AMES 85', value: 35, color: '#00D9FF' },
  { name: 'LR 7.62', value: 8, color: '#FF006E' },
  { name: 'XM4-S', value: 5, color: '#FFD700' },
  { name: 'Others', value: 4, color: '#888888' },
];

const WEAPON_STATS = [
  { name: 'Jackal PDW', type: 'SMG', pickRate: 48.2, winRate: 51.5, kd: 1.08, topUser: 'Shotzzy' },
  { name: 'AMES 85', type: 'AR', pickRate: 35.1, winRate: 49.8, kd: 1.10, topUser: 'Scrap' },
  { name: 'LR 7.62', type: 'SNIPER', pickRate: 8.5, winRate: 52.2, kd: 1.25, topUser: 'Dashy' },
  { name: 'XM4-S', type: 'AR', pickRate: 5.2, winRate: 47.5, kd: 0.98, topUser: 'Cellium' },
  { name: 'Marine SP', type: 'PISTOL', pickRate: 90.0, winRate: 50.0, kd: 0.88, topUser: 'Pred' },
  { name: 'C9', type: 'SMG', pickRate: 2.1, winRate: 44.5, kd: 0.96, topUser: 'HyDra' },
];

const TIER_LIST = {
  S: ['Jackal PDW', 'AMES 85'],
  A: ['LR 7.62', 'Marine SP'],
  B: ['XM4-S', 'C9'],
  C: ['Tanto .22', 'AS Val'],
};

const MAP_STATS = [
  { name: 'Skyline', pickRate: 85, banRate: 10, offWin: 45, defWin: 55 },
  { name: 'Babylon', pickRate: 75, banRate: 20, offWin: 52, defWin: 48 },
  { name: 'Redcard', pickRate: 60, banRate: 35, offWin: 42, defWin: 58 },
  { name: 'Raid', pickRate: 55, banRate: 15, offWin: 50, defWin: 50 },
  { name: 'Pit', pickRate: 40, banRate: 55, offWin: 55, defWin: 45 },
];

const META_TIMELINE = [
  { week: 'W1', meta: 'Beta Meta', topGun: 'Jackal PDW', change: 'Launch' },
  { week: 'W2', meta: 'SMG Heavy', topGun: 'Jackal PDW', change: 'Movement Discovery' },
  { week: 'W3', meta: 'Balanced', topGun: 'AMES 85', change: 'Range Buff' },
  { week: 'W4', meta: 'Current', topGun: 'Jackal PDW', change: 'Spawn Update' },
];

const ROLE_COMPS = [
  { name: '2 AR / 2 SMG', value: 65, color: '#00FF41' },
  { name: '3 AR / 1 SMG', value: 20, color: '#00D9FF' },
  { name: '1 AR / 3 SMG', value: 15, color: '#FF006E' },
];

const LOADOUTS = [
  {
    title: "Dashy's AMES",
    user: "Dashy",
    weapon: "AMES 85",
    atts: ["Compensator", "Long Barrel", "Commando Grip", "Fast Mag", "Red Dot"]
  },
  {
    title: "Shotzzy's Jackal",
    user: "Shotzzy",
    weapon: "Jackal PDW",
    atts: ["Muzzle Brake", "Short Barrel", "No Stock", "Quickdraw", "Reflex"]
  }
];

// --- COMPONENTS ---

const TierListRow: React.FC<{ tier: string; items: string[]; color: string }> = ({ tier, items, color }) => (
  <div className="flex mb-2">
    <div className="w-16 h-16 flex items-center justify-center font-black text-2xl text-black rounded-l-lg shrink-0" style={{ backgroundColor: color }}>
      {tier}
    </div>
    <div className="flex-1 bg-white/5 border border-white/5 border-l-0 rounded-r-lg p-2 flex items-center gap-2 overflow-x-auto">
      {items.map(item => (
        <div key={item} className="px-3 py-1.5 bg-black/40 border border-white/10 rounded text-sm font-mono whitespace-nowrap hover:border-white/30 transition-colors cursor-grab active:cursor-grabbing">
          {item}
        </div>
      ))}
    </div>
  </div>
);

const TrendCard: React.FC<{ title: string; subtitle: string; icon: any; change: string; positive: boolean }> = ({ title, subtitle, icon: Icon, change, positive }) => (
  <div className="glass-panel p-4 rounded-xl border border-white/5">
    <div className="flex justify-between items-start mb-2">
      <div className="p-2 rounded bg-white/5 text-neon-blue">
        <Icon size={20} />
      </div>
      <div className={clsx("text-xs font-bold px-2 py-0.5 rounded", positive ? "bg-neon-green/10 text-neon-green" : "bg-red-500/10 text-red-500")}>
        {change}
      </div>
    </div>
    <h3 className="font-bold text-lg leading-tight mb-1">{title}</h3>
    <p className="text-xs text-gray-400 font-mono">{subtitle}</p>
  </div>
);

// --- MAIN PAGE ---

const Stats: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'WEAPONS' | 'MAPS' | 'STRATEGY'>('WEAPONS');
  const [activeTimeline, setActiveTimeline] = useState('W4');

  return (
    <div className="space-y-8 animate-fade-in pb-12">
      
      {/* HEADER */}
      <div className="flex flex-col md:flex-row justify-between items-end border-b border-white/10 pb-6">
        <div>
          <h1 className="text-4xl font-sans font-black uppercase tracking-tighter">
            Meta <span className="text-neon-green">Analysis</span>
          </h1>
          <p className="text-gray-400 font-mono mt-1">Deep Dive into Black Ops 7 Trends & Analytics</p>
        </div>
        
        <div className="flex bg-black/50 border border-white/10 rounded p-1 mt-4 md:mt-0">
          {[
            { id: 'WEAPONS', label: 'WEAPON META', icon: Crosshair },
            { id: 'MAPS', label: 'MAP POOL', icon: MapIcon },
            { id: 'STRATEGY', label: 'STRATEGY', icon: Layers },
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={clsx(
                "px-4 py-2 rounded flex items-center gap-2 text-sm font-bold font-mono transition-all",
                activeTab === tab.id 
                  ? "bg-white/10 text-white shadow-[0_0_10px_rgba(255,255,255,0.1)]" 
                  : "text-gray-500 hover:text-white"
              )}
            >
              <tab.icon size={14} />
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <AnimatePresence mode='wait'>
        <motion.div
           key={activeTab}
           initial={{ opacity: 0, y: 10 }}
           animate={{ opacity: 1, y: 0 }}
           exit={{ opacity: 0, y: -10 }}
        >
          {activeTab === 'WEAPONS' && (
            <div className="space-y-8">
              
              {/* TOP LEVEL STATS */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <TrendCard title="Jackal Dominance" subtitle="48% Overall Pick Rate" icon={Target} change="+5% vs W3" positive={true} />
                <TrendCard title="Omni-Movement" subtitle="SMG K/D rising to 1.08" icon={TrendingUp} change="+4% Win Rate" positive={true} />
                <TrendCard title="Sniper Presence" subtitle="Key on Skyline & Redcard" icon={Crosshair} change="Stable" positive={true} />
                <TrendCard title="Pistol Meta" subtitle="Marine SP reliability essential" icon={Zap} change="High Usage" positive={true} />
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* LEFT COL: Usage & Tier List */}
                <div className="lg:col-span-2 space-y-8">
                   
                   {/* TIER LIST */}
                   <div className="glass-panel p-6 rounded-xl border border-white/5">
                     <h3 className="font-bold text-white mb-4 flex items-center gap-2"><Layers size={18} className="text-neon-blue"/> OFFICIAL BO7 META TIER LIST</h3>
                     <div className="space-y-2">
                       <TierListRow tier="S" items={TIER_LIST.S} color="#00FF41" />
                       <TierListRow tier="A" items={TIER_LIST.A} color="#00D9FF" />
                       <TierListRow tier="B" items={TIER_LIST.B} color="#FFD700" />
                       <TierListRow tier="C" items={TIER_LIST.C} color="#FF006E" />
                     </div>
                   </div>

                   {/* WIN RATE TABLE */}
                   <div className="glass-panel p-6 rounded-xl border border-white/5 overflow-hidden">
                     <h3 className="font-bold text-white mb-4 flex items-center gap-2"><BarChart2 size={18} className="text-accent-gold"/> WEAPON PERFORMANCE</h3>
                     <div className="overflow-x-auto">
                       <table className="w-full text-sm text-left">
                         <thead className="bg-white/5 text-xs text-gray-400 font-mono uppercase">
                           <tr>
                             <th className="px-4 py-3">Weapon</th>
                             <th className="px-4 py-3 text-center">Type</th>
                             <th className="px-4 py-3 text-center">Pick %</th>
                             <th className="px-4 py-3 text-center">Win %</th>
                             <th className="px-4 py-3 text-center">K/D</th>
                             <th className="px-4 py-3 text-right">Top User</th>
                           </tr>
                         </thead>
                         <tbody className="divide-y divide-white/5">
                           {WEAPON_STATS.map((w, i) => (
                             <tr key={i} className="hover:bg-white/5 transition-colors">
                               <td className="px-4 py-3 font-bold">{w.name}</td>
                               <td className="px-4 py-3 text-center text-xs text-gray-500">{w.type}</td>
                               <td className="px-4 py-3 text-center font-mono">{w.pickRate}%</td>
                               <td className="px-4 py-3 text-center font-mono font-bold" style={{ color: w.winRate > 52 ? '#00FF41' : w.winRate < 48 ? '#FF006E' : '#FFD700' }}>{w.winRate}%</td>
                               <td className="px-4 py-3 text-center font-mono">{w.kd}</td>
                               <td className="px-4 py-3 text-right font-mono text-neon-blue">{w.topUser}</td>
                             </tr>
                           ))}
                         </tbody>
                       </table>
                     </div>
                   </div>
                </div>

                {/* RIGHT COL: Charts & Loadouts */}
                <div className="space-y-8">
                  
                  {/* PIE CHART */}
                  <div className="glass-panel p-6 rounded-xl border border-white/5 h-80 flex flex-col">
                    <h3 className="font-bold text-white mb-2 flex items-center gap-2"><Swords size={18} className="text-neon-green"/> PICK RATES</h3>
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={WEAPON_USAGE}
                          cx="50%"
                          cy="50%"
                          innerRadius={60}
                          outerRadius={80}
                          paddingAngle={5}
                          dataKey="value"
                        >
                          {WEAPON_USAGE.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.color} stroke="none" />
                          ))}
                        </Pie>
                        <Tooltip contentStyle={{ backgroundColor: '#000', borderColor: '#333' }} />
                        <Legend wrapperStyle={{ fontSize: '12px' }} />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>

                  {/* PRO LOADOUTS */}
                  <div className="glass-panel p-6 rounded-xl border border-white/5">
                    <h3 className="font-bold text-white mb-4 flex items-center gap-2"><Box size={18} className="text-accent-magenta"/> PRO LOADOUTS</h3>
                    <div className="space-y-4">
                      {LOADOUTS.map((loadout, i) => (
                        <div key={i} className="bg-white/5 border border-white/5 rounded-lg p-4 group hover:border-white/20 transition-all">
                          <div className="flex justify-between items-start mb-2">
                             <div>
                               <div className="text-xs text-neon-green font-mono mb-1">{loadout.user}'s</div>
                               <div className="font-bold">{loadout.title}</div>
                             </div>
                             <div className="text-xs text-gray-500 font-mono">{loadout.weapon}</div>
                          </div>
                          <div className="flex flex-wrap gap-1 mb-3">
                             {loadout.atts.map(att => (
                               <span key={att} className="text-[10px] bg-black/40 px-2 py-1 rounded text-gray-300 border border-white/5">{att}</span>
                             ))}
                          </div>
                          <button className="w-full py-1.5 text-xs font-mono bg-white/10 hover:bg-white/20 rounded transition-colors text-white">
                            COPY CLASS
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>

                </div>
              </div>
            </div>
          )}

          {activeTab === 'MAPS' && (
             <div className="space-y-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                   
                   {/* MAP POOL STATS */}
                   <div className="glass-panel p-6 rounded-xl border border-white/5 h-[400px]">
                      <h3 className="font-bold text-white mb-6 flex items-center gap-2"><MapIcon size={18} className="text-neon-blue"/> MAP PICK/BAN RATES</h3>
                      <ResponsiveContainer width="100%" height="90%">
                        <BarChart data={MAP_STATS} layout="vertical">
                          <CartesianGrid strokeDasharray="3 3" stroke="#333" horizontal={false} />
                          <XAxis type="number" stroke="#666" fontSize={10} domain={[0, 100]} />
                          <YAxis dataKey="name" type="category" stroke="#fff" fontSize={10} width={80} />
                          <Tooltip cursor={{fill: 'rgba(255,255,255,0.05)'}} contentStyle={{ backgroundColor: '#000', borderColor: '#333' }} />
                          <Legend wrapperStyle={{ fontSize: '10px' }} />
                          <Bar dataKey="pickRate" name="Pick %" fill="#00FF41" radius={[0, 4, 4, 0]} barSize={20} />
                          <Bar dataKey="banRate" name="Ban %" fill="#FF006E" radius={[0, 4, 4, 0]} barSize={20} />
                        </BarChart>
                      </ResponsiveContainer>
                   </div>

                   {/* SIDE WIN RATES */}
                   <div className="glass-panel p-6 rounded-xl border border-white/5 h-[400px]">
                      <h3 className="font-bold text-white mb-6 flex items-center gap-2"><Shield size={18} className="text-accent-gold"/> SIDE ADVANTAGE (OFF vs DEF)</h3>
                      <ResponsiveContainer width="100%" height="90%">
                        <BarChart data={MAP_STATS}>
                          <CartesianGrid strokeDasharray="3 3" stroke="#333" vertical={false} />
                          <XAxis dataKey="name" stroke="#666" fontSize={10} />
                          <YAxis stroke="#666" fontSize={10} domain={[0, 100]} />
                          <Tooltip cursor={{fill: 'rgba(255,255,255,0.05)'}} contentStyle={{ backgroundColor: '#000', borderColor: '#333' }} />
                          <Legend wrapperStyle={{ fontSize: '10px' }} />
                          <Bar dataKey="offWin" name="Offense Win %" fill="#00D9FF" />
                          <Bar dataKey="defWin" name="Defense Win %" fill="#FFD700" />
                        </BarChart>
                      </ResponsiveContainer>
                   </div>
                </div>

                {/* HOTSPOTS VISUALIZATION (Placeholder) */}
                <div className="glass-panel p-6 rounded-xl border border-white/5 relative overflow-hidden group">
                   <div className="absolute inset-0 bg-gradient-to-r from-black via-transparent to-black z-10" />
                   <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=2670')] bg-cover bg-center opacity-20 mix-blend-overlay" />
                   
                   <div className="relative z-20">
                     <div className="flex justify-between items-center mb-6">
                       <h3 className="font-bold text-white flex items-center gap-2"><Flame size={18} className="text-red-500"/> ENGAGEMENT HOTSPOTS: SKYLINE</h3>
                       <div className="flex gap-2">
                         <button className="px-3 py-1 bg-neon-green/20 text-neon-green text-xs rounded border border-neon-green/30">Hardpoint</button>
                         <button className="px-3 py-1 bg-white/5 text-gray-400 text-xs rounded border border-white/10 hover:text-white">SND</button>
                       </div>
                     </div>
                     
                     <div className="aspect-[21/9] bg-black/50 border border-white/10 rounded-lg relative overflow-hidden flex items-center justify-center">
                        <div className="text-gray-500 font-mono text-sm flex flex-col items-center">
                          <MapIcon size={48} className="mb-2 opacity-50" />
                          <span>INTERACTIVE MAP OVERLAY LOADING...</span>
                          <span className="text-xs opacity-50">Visualizing death coordinates and rotation paths</span>
                        </div>
                        
                        {/* Fake Hotspots */}
                        <div className="absolute top-[30%] left-[40%] w-24 h-24 bg-red-500/30 blur-xl rounded-full animate-pulse" />
                        <div className="absolute top-[60%] right-[30%] w-32 h-32 bg-red-500/20 blur-xl rounded-full animate-pulse delay-700" />
                        <div className="absolute bottom-[20%] left-[20%] w-16 h-16 bg-blue-500/20 blur-xl rounded-full" />
                     </div>
                   </div>
                </div>
             </div>
          )}

          {activeTab === 'STRATEGY' && (
             <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                
                {/* META TIMELINE */}
                <div className="glass-panel p-6 rounded-xl border border-white/5 lg:col-span-3">
                   <h3 className="font-bold text-white mb-6 flex items-center gap-2"><Clock size={18} className="text-neon-green"/> SEASON META EVOLUTION</h3>
                   <div className="relative">
                      <div className="absolute top-[22px] left-0 w-full h-0.5 bg-white/10 z-0" />
                      <div className="grid grid-cols-5 gap-4 relative z-10">
                         {META_TIMELINE.map((item, i) => {
                           const isActive = activeTimeline === item.week;
                           return (
                             <div 
                               key={i} 
                               className="flex flex-col items-center cursor-pointer group"
                               onClick={() => setActiveTimeline(item.week)}
                             >
                               <div className={clsx(
                                 "w-12 h-12 rounded-full border-2 flex items-center justify-center font-bold text-sm mb-3 transition-all",
                                 isActive ? "bg-neon-green border-neon-green text-black scale-110 shadow-[0_0_15px_#00FF41]" : "bg-black border-gray-600 text-gray-500 group-hover:border-white group-hover:text-white"
                               )}>
                                 {item.week}
                               </div>
                               <div className="text-center">
                                 <div className={clsx("font-bold text-sm", isActive ? "text-neon-green" : "text-gray-300")}>{item.meta}</div>
                                 <div className="text-[10px] text-gray-500 font-mono uppercase mt-1">{item.change}</div>
                               </div>
                             </div>
                           );
                         })}
                      </div>
                   </div>
                   
                   {/* Detail View for Timeline */}
                   <div className="mt-8 p-6 bg-white/5 rounded-xl border border-white/5 flex justify-between items-center">
                      <div>
                        <div className="text-xs text-gray-500 font-mono uppercase mb-1">Dominant Weapon</div>
                        <div className="text-2xl font-bold">{META_TIMELINE.find(t => t.week === activeTimeline)?.topGun}</div>
                      </div>
                      <div className="text-right">
                        <div className="text-xs text-gray-500 font-mono uppercase mb-1">Key Shift</div>
                        <div className="text-lg text-neon-blue font-bold">{META_TIMELINE.find(t => t.week === activeTimeline)?.change}</div>
                      </div>
                   </div>
                </div>

                {/* ROLE COMPOSITION */}
                <div className="glass-panel p-6 rounded-xl border border-white/5 h-[350px] flex flex-col">
                   <h3 className="font-bold text-white mb-2 flex items-center gap-2"><Users size={18} className="text-accent-magenta"/> ROLE COMPOSITION</h3>
                   <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={ROLE_COMPS}
                          cx="50%"
                          cy="50%"
                          innerRadius={50}
                          outerRadius={70}
                          paddingAngle={5}
                          dataKey="value"
                        >
                          {ROLE_COMPS.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.color} stroke="none" />
                          ))}
                        </Pie>
                        <Tooltip contentStyle={{ backgroundColor: '#000', borderColor: '#333' }} />
                        <Legend wrapperStyle={{ fontSize: '12px' }} />
                      </PieChart>
                   </ResponsiveContainer>
                </div>

                {/* INSIGHTS */}
                <div className="glass-panel p-6 rounded-xl border border-white/5 lg:col-span-2">
                   <h3 className="font-bold text-white mb-4 flex items-center gap-2"><Zap size={18} className="text-yellow-500"/> COMPETITIVE INSIGHTS</h3>
                   <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="bg-black/30 p-4 rounded border border-white/5 hover:border-neon-green/30 transition-colors">
                        <div className="flex items-center gap-2 text-neon-green mb-2 font-mono text-xs font-bold">
                           <TrendingUp size={14} /> RISING TREND
                        </div>
                        <p className="text-sm text-gray-300">
                           Teams running <span className="text-white font-bold">3 SMGs on Babylon Hardpoint</span> have a 65% win rate, utilizing Omni-Movement to break hills.
                        </p>
                      </div>
                      <div className="bg-black/30 p-4 rounded border border-white/5 hover:border-red-500/30 transition-colors">
                        <div className="flex items-center gap-2 text-red-500 mb-2 font-mono text-xs font-bold">
                           <AlertTriangle size={14} /> META SHIFT
                        </div>
                        <p className="text-sm text-gray-300">
                           Spawn adjustments on <span className="text-white font-bold">Redcard</span> have made Overload defense significantly harder.
                        </p>
                      </div>
                   </div>
                </div>

             </div>
          )}

        </motion.div>
      </AnimatePresence>
    </div>
  );
};

export default Stats;