import React, { useState, useMemo } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { PLAYERS, TEAMS } from '../constants';
import { calculateNexusRating } from '../utils/nexusAlgorithm';
import { 
  ArrowLeft, ChevronRight, Trophy, Target, Crosshair, 
  Shield, Zap, Activity, Clock, TrendingUp, BarChart2,
  MapPin, Flame
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import clsx from 'clsx';

const PlayerDetail: React.FC = () => {
  const { playerId } = useParams<{ playerId: string }>();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<'OVERALL' | 'HP' | 'SND' | 'OVL'>('OVERALL');

  const player = PLAYERS.find(p => p.id === playerId);
  const team = TEAMS.find(t => t.id === player?.teamId);
  const nexusData = useMemo(() => player ? calculateNexusRating(player) : null, [player]);

  if (!player || !team || !nexusData) {
    return (
      <div className="pt-24 text-center">
        <h2 className="text-red-500 font-mono text-xl">PLAYER NOT FOUND</h2>
        <button onClick={() => navigate('/players')} className="mt-4 text-gray-400 hover:text-white underline">Return to Database</button>
      </div>
    );
  }

  // Calculate Percentiles (Mock logic for visual bars)
  const getPercentile = (val: number, min: number, max: number) => {
    return Math.min(100, Math.max(0, ((val - min) / (max - min)) * 100));
  };

  return (
    <div className="animate-fade-in pb-12 space-y-6">
      {/* HEADER SECTION */}
      <div className="space-y-4">
        {/* Breadcrumbs & Back */}
        <div className="flex items-center justify-between text-xs font-mono text-gray-500">
          <div className="flex items-center gap-2">
            <Link to="/" className="hover:text-neon-green transition-colors">CDL DATA</Link>
            <ChevronRight size={12} />
            <Link to="/players" className="hover:text-neon-green transition-colors">PLAYERS</Link>
            <ChevronRight size={12} />
            <span className="text-white font-bold">{player.alias.toUpperCase()}</span>
          </div>
          <button 
            onClick={() => navigate(-1)} 
            className="flex items-center gap-1 hover:text-white transition-colors"
          >
            <ArrowLeft size={14} /> BACK
          </button>
        </div>

        {/* Profile Card */}
        <div className="glass-panel p-6 rounded-xl border border-white/10 flex flex-col md:flex-row items-center gap-8 bg-gradient-to-r from-black via-gray-900/50 to-black">
          <div className="relative group">
            <div className="absolute inset-0 bg-neon-green/20 blur-xl rounded-full opacity-0 group-hover:opacity-50 transition-opacity" />
            <img 
              src={player.image} 
              alt={player.alias} 
              className="w-32 h-32 md:w-40 md:h-40 object-cover rounded-xl border-2 border-white/10 shadow-2xl relative z-10 bg-gray-800"
            />
            <div className="absolute -bottom-3 -right-3 z-20 bg-black rounded-full p-1 border border-white/10">
               <img src={team.logoUrl} className="w-8 h-8 object-contain" />
            </div>
          </div>

          <div className="flex-1 text-center md:text-left space-y-2">
            <div>
              <h1 className="text-5xl md:text-6xl font-black italic tracking-tighter text-white leading-none uppercase">
                {player.alias}
              </h1>
              <p className="text-xl text-gray-400 font-mono">{player.name}</p>
            </div>
            
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-3 pt-2">
              <span 
                className="px-3 py-1 rounded text-xs font-bold uppercase tracking-wider border"
                style={{ borderColor: team.colors.primary, color: team.colors.primary, backgroundColor: `${team.colors.primary}10` }}
              >
                {team.name}
              </span>
              <span className="px-3 py-1 rounded bg-white/10 border border-white/10 text-white text-xs font-bold uppercase tracking-wider">
                {player.role}
              </span>
              <span className={clsx(
                "px-3 py-1 rounded text-xs font-black uppercase tracking-wider border",
                nexusData.tier === 'S' ? "bg-neon-green/20 text-neon-green border-neon-green" :
                nexusData.tier === 'A' ? "bg-neon-blue/20 text-neon-blue border-neon-blue" :
                "bg-gray-800 text-gray-400 border-gray-700"
              )}>
                {nexusData.tier}-TIER
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* QUICK STATS DASHBOARD */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {[
          { label: 'OVERALL K/D', value: player.stats.kd.toFixed(2), sub: 'Trend', subIcon: TrendingUp, color: 'text-white' },
          { label: 'SLAYER RATING', value: Math.round(player.stats.slayerRating), sub: `Top ${100 - nexusData.percentile}%`, color: 'text-accent-gold' },
          { label: 'CDL RATING', value: nexusData.total.toFixed(0), sub: '/ 100', color: 'text-neon-green' },
          { label: 'AVG DMG/10M', value: Math.round(player.stats.dmgPer10min), sub: 'Output', color: 'text-white' },
          { label: 'HILL TIME', value: Math.round(player.stats.hillTimeAvg), sub: 'Seconds Avg', color: 'text-neon-blue' },
          { label: 'CLUTCH %', value: `${Math.round(player.stats.clutchPct)}%`, sub: 'Win Rate', color: 'text-accent-magenta' },
        ].map((stat, i) => (
          <div key={i} className="glass-panel p-4 rounded-xl border border-white/5 flex flex-col justify-between hover:border-white/20 transition-colors group">
            <div className="text-[10px] font-mono text-gray-500 uppercase tracking-widest mb-1">{stat.label}</div>
            <div>
              <div className={clsx("text-2xl font-black font-mono", stat.color)}>{stat.value}</div>
              <div className="text-[10px] text-gray-400 flex items-center gap-1">
                {stat.subIcon && <stat.subIcon size={10} className="text-neon-green" />} {stat.sub}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* DETAILED STATS TABS */}
      <div className="glass-panel rounded-xl border border-white/10 overflow-hidden min-h-[400px]">
        {/* Tabs Header */}
        <div className="flex border-b border-white/10 overflow-x-auto bg-black/40">
          {[
            { id: 'OVERALL', label: 'OVERALL', icon: Activity },
            { id: 'HP', label: 'HARDPOINT', icon: Target },
            { id: 'SND', label: 'SEARCH & DESTROY', icon: Crosshair },
            { id: 'OVL', label: 'OVERLOAD', icon: Zap },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={clsx(
                "flex-1 py-4 px-6 text-xs font-bold font-mono tracking-widest flex items-center justify-center gap-2 transition-all border-b-2",
                activeTab === tab.id 
                  ? "bg-white/5 text-neon-green border-neon-green" 
                  : "text-gray-500 hover:text-white hover:bg-white/5 border-transparent"
              )}
            >
              <tab.icon size={14} /> {tab.label}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <div className="p-6 md:p-8">
          <AnimatePresence mode='wait'>
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              {activeTab === 'OVERALL' && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                  <div className="space-y-8">
                    <div>
                      <div className="text-sm font-mono text-gray-500 uppercase mb-2">Overall K/D Ratio</div>
                      <div className="text-6xl font-black text-white font-mono tracking-tighter">
                        {player.stats.kd.toFixed(2)}
                      </div>
                      <div className="mt-4 w-full bg-gray-800 h-2 rounded-full overflow-hidden">
                        <div className="h-full bg-neon-green" style={{ width: `${getPercentile(player.stats.kd, 0.8, 1.4)}%` }} />
                      </div>
                      <div className="flex justify-between text-[10px] text-gray-500 mt-1 font-mono">
                        <span>League Avg: 1.00</span>
                        <span>Top 10%</span>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-6">
                      <div>
                        <div className="text-xs font-mono text-gray-500 uppercase mb-1">Slayer Rating</div>
                        <div className="text-3xl font-bold text-accent-gold">{Math.round(player.stats.slayerRating)}</div>
                      </div>
                      <div>
                        <div className="text-xs font-mono text-gray-500 uppercase mb-1">DMG / 10M</div>
                        <div className="text-3xl font-bold text-white">{Math.round(player.stats.dmgPer10min)}</div>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-6">
                    <h3 className="text-sm font-bold text-white flex items-center gap-2 border-b border-white/10 pb-2">
                      <BarChart2 size={16} className="text-neon-blue" /> PERFORMANCE METRICS
                    </h3>
                    {['Kills Per Round', 'Survival Time', 'Assists'].map((metric, i) => (
                      <div key={metric} className="space-y-1">
                        <div className="flex justify-between text-xs text-gray-400 font-mono">
                          <span>{metric}</span>
                          <span className="text-white">{(80 + Math.random() * 15).toFixed(0)}</span>
                        </div>
                        <div className="w-full bg-gray-800 h-1.5 rounded-full overflow-hidden">
                          <div 
                            className="h-full bg-white/50" 
                            style={{ width: `${60 + Math.random() * 30}%` }} 
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === 'HP' && (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="glass-panel bg-black/40 border border-white/5 p-6 rounded-xl flex flex-col items-center justify-center text-center">
                    <div className="text-xs font-mono text-gray-500 uppercase mb-2">Hardpoint K/D</div>
                    <div className="text-5xl font-black text-neon-blue font-mono">{player.stats.hpKd.toFixed(2)}</div>
                  </div>
                  <div className="glass-panel bg-black/40 border border-white/5 p-6 rounded-xl flex flex-col items-center justify-center text-center">
                    <div className="text-xs font-mono text-gray-500 uppercase mb-2">Avg Hill Time</div>
                    <div className="text-5xl font-black text-white font-mono">{Math.round(player.stats.hillTimeAvg)}<span className="text-lg text-gray-500 font-bold ml-1">s</span></div>
                  </div>
                  <div className="glass-panel bg-black/40 border border-white/5 p-6 rounded-xl flex flex-col items-center justify-center text-center">
                    <div className="text-xs font-mono text-gray-500 uppercase mb-2">HP DMG/10M</div>
                    <div className="text-5xl font-black text-white font-mono">{Math.round(player.stats.hpDmg10m)}</div>
                  </div>
                  <div className="md:col-span-3 bg-neon-blue/5 border border-neon-blue/20 p-4 rounded-lg flex items-center justify-center gap-2 text-neon-blue font-mono text-sm">
                    <MapPin size={16} /> Excels in HP on Terminal & Rio
                  </div>
                </div>
              )}

              {activeTab === 'SND' && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-6">
                    <div>
                      <div className="text-xs font-mono text-gray-500 uppercase mb-1">SnD K/D Ratio</div>
                      <div className="text-5xl font-black text-accent-magenta font-mono">{player.stats.sndKd.toFixed(2)}</div>
                    </div>
                    <div>
                      <div className="text-xs font-mono text-gray-500 uppercase mb-1">Clutch Success Rate</div>
                      <div className="text-4xl font-bold text-white font-mono">{Math.round(player.stats.clutchPct)}%</div>
                      <div className="text-[10px] text-gray-500 mt-1">1v1, 1v2, 1v3 situations</div>
                    </div>
                  </div>
                  <div className="flex flex-col justify-center gap-4">
                    <div className="bg-accent-magenta/5 border border-accent-magenta/20 p-4 rounded-lg">
                      <div className="flex items-center gap-2 text-accent-magenta font-bold mb-1">
                        <Flame size={16} /> Strong in SnD
                      </div>
                      <p className="text-xs text-gray-400">Maintains a 1.2+ K/D on 6 Star and Highrise.</p>
                    </div>
                    <div className="bg-white/5 border border-white/10 p-4 rounded-lg flex justify-between items-center">
                      <span className="text-xs text-gray-400 font-mono uppercase">First Blood %</span>
                      <span className="text-xl font-bold text-white">{player.stats.firstBloodPct.toFixed(1)}%</span>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'OVL' && (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="glass-panel bg-black/40 border border-white/5 p-6 rounded-xl text-center">
                    <div className="text-xs font-mono text-gray-500 uppercase mb-2">Overload K/D</div>
                    <div className="text-4xl font-black text-neon-green font-mono">{player.stats.ovlKd.toFixed(2)}</div>
                  </div>
                  <div className="glass-panel bg-black/40 border border-white/5 p-6 rounded-xl text-center">
                    <div className="text-xs font-mono text-gray-500 uppercase mb-2">Objective Tier</div>
                    <div className="text-4xl font-black text-white font-mono">{player.stats.ovlObjectiveTier}</div>
                  </div>
                  <div className="glass-panel bg-black/40 border border-white/5 p-6 rounded-xl text-center">
                    <div className="text-xs font-mono text-gray-500 uppercase mb-2">Trade Efficiency</div>
                    <div className="text-4xl font-black text-white font-mono">78%</div>
                  </div>
                  <div className="md:col-span-3 bg-neon-green/5 border border-neon-green/20 p-4 rounded-lg flex items-center justify-center gap-2 text-neon-green font-mono text-sm">
                    <Shield size={16} /> High impact on rotation efficiency
                  </div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

export default PlayerDetail;