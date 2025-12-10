import React, { useState, useMemo, useRef, useEffect } from 'react';
import { 
  BarChart, Bar, LineChart, Line, ScatterChart, Scatter, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, AreaChart, Area, ComposedChart
} from 'recharts';
import { 
  Settings, TrendingUp, Map as MapIcon, BrainCircuit, Users, Download, 
  Filter, Plus, Search, ChevronDown, Activity, Target, Zap, 
  Crosshair, Shield, DollarSign, Upload, AlertCircle, Loader2, ImageIcon, Film, Cpu, Table, FileJson, Trophy
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import clsx from 'clsx';
import { PLAYERS, TEAMS } from '../constants';
import { analyzeScreenshot, analyzeGameplayClip } from '../services/geminiService';

// --- MOCK DATA GENERATORS ---

const generateTimeSeries = (metric: string, count: number) => {
  return Array.from({ length: count }, (_, i) => ({
    name: `Match ${i + 1}`,
    value: 1 + Math.random() * 0.5 - 0.25, // Random around 1.0
    avg: 1.0,
  }));
};

const FANTASY_PLAYERS = PLAYERS.map(p => ({
  ...p,
  price: Math.floor(Math.random() * 10) + 5, // $5M - $15M
  projPoints: Math.floor(p.stats.kd * 20 + Math.random() * 10),
  trend: Math.random() > 0.5 ? 'up' : 'down'
})).sort((a, b) => b.price - a.price);

// --- SUB-COMPONENTS ---

// 1. QUERY BUILDER
const QueryBuilder = () => {
  const [metric, setMetric] = useState('KD');
  const [dimension, setDimension] = useState('Player');
  const [chartType, setChartType] = useState('Bar');
  const [generatedData, setGeneratedData] = useState<any[]>([]);

  const handleGenerate = () => {
    // Mock data generation based on selection
    const data = Array.from({ length: 10 }, (_, i) => {
      const name = dimension === 'Player' ? PLAYERS[i % PLAYERS.length].alias : TEAMS[i % TEAMS.length].shortName;
      let val = 0;
      if (metric === 'KD') val = 0.8 + Math.random() * 0.6;
      if (metric === 'KPR') val = 0.6 + Math.random() * 0.4;
      if (metric === 'DMG') val = 3000 + Math.random() * 3000;
      return { name, value: Number(val.toFixed(2)) };
    });
    setGeneratedData(data);
  };

  useEffect(() => {
    handleGenerate();
  }, []);

  const downloadCSV = () => {
     // Mock download
     alert("Downloading dataset_export_v1.csv...");
  };

  return (
    <div className="space-y-6">
      <div className="glass-panel p-6 rounded-xl border border-white/5">
        <div className="flex items-center justify-between mb-6">
          <h3 className="font-bold flex items-center gap-2"><Settings className="text-neon-green" /> CUSTOM QUERY BUILDER</h3>
          <div className="flex gap-2">
            <button onClick={downloadCSV} className="p-2 hover:bg-white/10 rounded text-gray-400 hover:text-white" title="Export CSV"><Table size={18}/></button>
            <button className="p-2 hover:bg-white/10 rounded text-gray-400 hover:text-white" title="Export JSON"><FileJson size={18}/></button>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
          <div className="space-y-2">
            <label className="text-xs font-mono text-gray-400 uppercase">Metric</label>
            <select value={metric} onChange={e => setMetric(e.target.value)} className="w-full bg-black/50 border border-white/10 rounded p-2 text-sm outline-none focus:border-neon-green cyber-input">
              <option value="KD">K/D Ratio</option>
              <option value="KPR">Kills Per Round</option>
              <option value="DMG">Damage / 10m</option>
              <option value="OBJ">Objective Time</option>
            </select>
          </div>
          <div className="space-y-2">
            <label className="text-xs font-mono text-gray-400 uppercase">Dimension</label>
            <select value={dimension} onChange={e => setDimension(e.target.value)} className="w-full bg-black/50 border border-white/10 rounded p-2 text-sm outline-none focus:border-neon-green cyber-input">
              <option value="Player">Player</option>
              <option value="Team">Team</option>
              <option value="Role">Role</option>
              <option value="Map">Map</option>
            </select>
          </div>
          <div className="space-y-2">
            <label className="text-xs font-mono text-gray-400 uppercase">Chart Type</label>
            <select value={chartType} onChange={e => setChartType(e.target.value)} className="w-full bg-black/50 border border-white/10 rounded p-2 text-sm outline-none focus:border-neon-green cyber-input">
              <option value="Bar">Bar Chart</option>
              <option value="Line">Line Chart</option>
              <option value="Area">Area Chart</option>
              <option value="Scatter">Scatter Plot</option>
            </select>
          </div>
          <button 
            onClick={handleGenerate}
            className="w-full py-2 bg-neon-green text-black font-bold rounded hover:bg-white transition-colors flex items-center justify-center gap-2 font-mono"
          >
            <Activity size={16} /> GENERATE
          </button>
        </div>
      </div>

      <div className="glass-panel p-6 rounded-xl border border-white/5 h-[400px]">
         <ResponsiveContainer width="100%" height="100%">
           {chartType === 'Bar' ? (
             <BarChart data={generatedData}>
               <CartesianGrid strokeDasharray="3 3" stroke="#333" vertical={false} />
               <XAxis dataKey="name" stroke="#666" fontSize={10} tick={{fontFamily: 'JetBrains Mono'}} />
               <YAxis stroke="#666" fontSize={10} tick={{fontFamily: 'JetBrains Mono'}} />
               <Tooltip cursor={{fill: 'rgba(255,255,255,0.05)'}} contentStyle={{ backgroundColor: '#000', borderColor: '#333', fontFamily: 'JetBrains Mono' }} />
               <Bar dataKey="value" fill="#00FF41" radius={[4, 4, 0, 0]} />
             </BarChart>
           ) : chartType === 'Line' ? (
             <LineChart data={generatedData}>
               <CartesianGrid strokeDasharray="3 3" stroke="#333" />
               <XAxis dataKey="name" stroke="#666" fontSize={10} tick={{fontFamily: 'JetBrains Mono'}} />
               <YAxis stroke="#666" fontSize={10} tick={{fontFamily: 'JetBrains Mono'}} />
               <Tooltip contentStyle={{ backgroundColor: '#000', borderColor: '#333', fontFamily: 'JetBrains Mono' }} />
               <Line type="monotone" dataKey="value" stroke="#00D9FF" strokeWidth={3} dot={{r: 4, fill:'#000', stroke:'#00D9FF'}} />
             </LineChart>
           ) : chartType === 'Area' ? (
             <AreaChart data={generatedData}>
               <CartesianGrid strokeDasharray="3 3" stroke="#333" />
               <XAxis dataKey="name" stroke="#666" fontSize={10} tick={{fontFamily: 'JetBrains Mono'}} />
               <YAxis stroke="#666" fontSize={10} tick={{fontFamily: 'JetBrains Mono'}} />
               <Tooltip contentStyle={{ backgroundColor: '#000', borderColor: '#333', fontFamily: 'JetBrains Mono' }} />
               <Area type="monotone" dataKey="value" stroke="#FF006E" fill="#FF006E" fillOpacity={0.2} />
             </AreaChart>
           ) : (
             <ScatterChart>
               <CartesianGrid strokeDasharray="3 3" stroke="#333" />
               <XAxis dataKey="name" type="category" stroke="#666" fontSize={10} tick={{fontFamily: 'JetBrains Mono'}} />
               <YAxis dataKey="value" stroke="#666" fontSize={10} tick={{fontFamily: 'JetBrains Mono'}} />
               <Tooltip cursor={{strokeDasharray: '3 3'}} contentStyle={{ backgroundColor: '#000', borderColor: '#333', fontFamily: 'JetBrains Mono' }} />
               <Scatter name="Data" data={generatedData} fill="#FFD700" />
             </ScatterChart>
           )}
         </ResponsiveContainer>
      </div>
    </div>
  );
};

// 2. ADVANCED METRICS
const AdvancedMetrics = () => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      
      {/* PLUS/MINUS */}
      <div className="glass-panel p-6 rounded-xl border border-white/5">
         <h3 className="font-bold mb-4 flex items-center gap-2"><TrendingUp size={18} className="text-neon-blue"/> PLUS/MINUS RATING</h3>
         <div className="space-y-3">
           {PLAYERS.slice(0, 5).map((p, i) => (
             <div key={p.id} className="flex items-center justify-between p-2 rounded bg-white/5 hover:bg-white/10 transition-colors">
               <div className="flex items-center gap-3">
                 <span className="text-xs font-mono text-gray-500 w-4">{i + 1}</span>
                 <img src={p.image} className="w-8 h-8 rounded bg-gray-900 object-cover" />
                 <span className="font-bold text-sm">{p.alias}</span>
               </div>
               <div className="font-mono font-bold text-neon-green">+{((Math.random() * 10) + 5).toFixed(1)}%</div>
             </div>
           ))}
         </div>
         <p className="text-[10px] text-gray-500 mt-4 font-mono">
           *Impact on round win % when player is alive vs dead.
         </p>
      </div>

      {/* CLUTCH FACTOR */}
      <div className="glass-panel p-6 rounded-xl border border-white/5">
         <h3 className="font-bold mb-4 flex items-center gap-2"><Target size={18} className="text-red-500"/> CLUTCH FACTOR</h3>
         <div className="overflow-x-auto">
           <table className="w-full text-sm">
             <thead className="bg-white/5 text-gray-400 font-mono text-xs uppercase">
               <tr>
                 <th className="p-2 text-left">Player</th>
                 <th className="p-2 text-center">1v1 %</th>
                 <th className="p-2 text-center">1v2 %</th>
                 <th className="p-2 text-center">1v3+</th>
               </tr>
             </thead>
             <tbody>
               {PLAYERS.slice(5, 10).map(p => (
                 <tr key={p.id} className="border-b border-white/5 last:border-0 hover:bg-white/5">
                   <td className="p-2 font-bold flex items-center gap-2">
                     <div className="w-2 h-2 rounded-full bg-neon-green" /> {p.alias}
                   </td>
                   <td className="p-2 text-center font-mono">{(Math.random() * 40 + 40).toFixed(1)}%</td>
                   <td className="p-2 text-center font-mono">{(Math.random() * 20 + 10).toFixed(1)}%</td>
                   <td className="p-2 text-center font-mono text-accent-gold">{Math.floor(Math.random() * 3)}</td>
                 </tr>
               ))}
             </tbody>
           </table>
         </div>
      </div>

      {/* TRADE EFFICIENCY */}
      <div className="glass-panel p-6 rounded-xl border border-white/5">
         <h3 className="font-bold mb-4 flex items-center gap-2"><Crosshair size={18} className="text-accent-magenta"/> TRADE EFFICIENCY</h3>
         <div className="h-48">
           <ResponsiveContainer width="100%" height="100%">
             <BarChart data={TEAMS.slice(0, 6).map(t => ({ name: t.shortName, value: Math.floor(Math.random() * 20 + 80) }))}>
               <CartesianGrid strokeDasharray="3 3" stroke="#333" vertical={false} />
               <XAxis dataKey="name" stroke="#666" fontSize={10} tick={{fontFamily: 'JetBrains Mono'}} />
               <Tooltip cursor={{fill: 'rgba(255,255,255,0.05)'}} contentStyle={{ backgroundColor: '#000', borderColor: '#333', fontFamily: 'JetBrains Mono' }} />
               <Bar dataKey="value" fill="#FF006E" radius={[4, 4, 0, 0]} name="Trade %" />
             </BarChart>
           </ResponsiveContainer>
         </div>
      </div>

      {/* OBJ CONVERSION */}
      <div className="glass-panel p-6 rounded-xl border border-white/5">
         <h3 className="font-bold mb-4 flex items-center gap-2"><Shield size={18} className="text-accent-gold"/> OBJECTIVE CONVERSION</h3>
         <div className="space-y-4">
           {['Hardpoint', 'Overload', 'Search'].map(mode => (
             <div key={mode} className="space-y-1">
               <div className="flex justify-between text-xs">
                 <span>{mode} Efficiency</span>
                 <span className="font-mono text-gray-400">{Math.floor(Math.random() * 30 + 50)}%</span>
               </div>
               <div className="h-1.5 w-full bg-gray-800 rounded-full overflow-hidden">
                 <div 
                   className="h-full rounded-full" 
                   style={{ 
                     width: `${Math.random() * 40 + 40}%`, 
                     backgroundColor: mode === 'Hardpoint' ? '#3b82f6' : mode === 'Overload' ? '#00FF41' : '#ec4899' 
                   }} 
                 />
               </div>
             </div>
           ))}
         </div>
      </div>
    </div>
  );
};

// 3. HEATMAPS
const Heatmaps = () => {
  const [map, setMap] = useState('Rio');
  // Generate random dots
  const dots = useMemo(() => Array.from({ length: 50 }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    type: Math.random() > 0.4 ? 'kill' : 'death'
  })), [map]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div className="glass-panel p-6 rounded-xl border border-white/5">
        <h3 className="font-bold mb-4 flex items-center gap-2"><MapIcon size={18} className="text-neon-blue"/> MAP SELECTOR</h3>
        <div className="space-y-2">
          {['Rio', 'Karachi', '6 Star', 'Vista', 'Sub Base', 'Invasion'].map(m => (
            <button
              key={m}
              onClick={() => setMap(m)}
              className={clsx(
                "w-full text-left px-4 py-3 rounded border transition-all flex justify-between items-center",
                map === m ? "bg-neon-blue/20 border-neon-blue text-white" : "bg-black/40 border-white/5 text-gray-400 hover:text-white hover:bg-white/5"
              )}
            >
              {m}
              {map === m && <div className="w-2 h-2 rounded-full bg-neon-blue animate-pulse" />}
            </button>
          ))}
        </div>
        
        <div className="mt-8 pt-6 border-t border-white/10">
          <div className="text-xs font-mono text-gray-400 uppercase mb-2">Legend</div>
          <div className="flex gap-4">
            <div className="flex items-center gap-2 text-sm"><div className="w-3 h-3 rounded-full bg-neon-green/80" /> Kills</div>
            <div className="flex items-center gap-2 text-sm"><div className="w-3 h-3 rounded-full bg-red-500/80" /> Deaths</div>
          </div>
        </div>
      </div>

      <div className="lg:col-span-2 glass-panel p-6 rounded-xl border border-white/5 flex flex-col">
        <div className="flex justify-between items-center mb-4">
           <h3 className="font-bold">{map} - Engagement Zones</h3>
           <div className="text-xs font-mono text-gray-400">Data Source: Last 5 Matches</div>
        </div>
        
        <div className="relative flex-1 bg-black/50 border border-white/10 rounded-lg overflow-hidden group">
           {/* Mock Map Image Background */}
           <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=2670')] bg-cover bg-center opacity-30 grayscale" />
           <div className="absolute inset-0 bg-[radial-gradient(circle,transparent_20%,#000_100%)]" />
           
           {/* Dots */}
           {dots.map(dot => (
             <motion.div
               key={dot.id}
               initial={{ scale: 0, opacity: 0 }}
               animate={{ scale: 1, opacity: 0.8 }}
               transition={{ delay: Math.random() * 0.5 }}
               className={clsx(
                 "absolute w-3 h-3 rounded-full blur-[1px]",
                 dot.type === 'kill' ? "bg-neon-green shadow-[0_0_10px_#00FF41]" : "bg-red-500 shadow-[0_0_10px_red]"
               )}
               style={{ left: `${dot.x}%`, top: `${dot.y}%` }}
             />
           ))}
           
           {/* Hover Effect Scanner */}
           <div className="absolute inset-0 bg-neon-green/5 translate-y-full group-hover:animate-scanline pointer-events-none" />
        </div>
      </div>
    </div>
  );
};

// 4. PREDICTIONS
const Predictions = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div className="glass-panel p-6 rounded-xl border border-white/5">
         <h3 className="font-bold mb-4 flex items-center gap-2"><BrainCircuit size={18} className="text-accent-magenta"/> PLAYER TRAJECTORY</h3>
         <div className="h-64">
           <ResponsiveContainer width="100%" height="100%">
             <ComposedChart data={generateTimeSeries('KD', 10)}>
               <CartesianGrid strokeDasharray="3 3" stroke="#333" />
               <XAxis dataKey="name" stroke="#666" fontSize={10} hide />
               <YAxis stroke="#666" domain={[0.5, 2]} fontSize={10} tick={{fontFamily: 'JetBrains Mono'}} />
               <Tooltip contentStyle={{ backgroundColor: '#000', borderColor: '#333', fontFamily: 'JetBrains Mono' }} />
               <Legend />
               <Area type="monotone" dataKey="value" fill="#8884d8" stroke="#8884d8" fillOpacity={0.1} name="Actual" />
               <Line type="monotone" dataKey="avg" stroke="#ff7300" strokeDasharray="5 5" name="Projected" />
             </ComposedChart>
           </ResponsiveContainer>
         </div>
         <p className="text-sm text-gray-400 mt-2">
           <span className="text-neon-green font-bold">Simp</span> is projected to break the K/D record if current form holds.
         </p>
      </div>

      <div className="glass-panel p-6 rounded-xl border border-white/5">
         <h3 className="font-bold mb-4 flex items-center gap-2"><Trophy size={18} className="text-accent-gold"/> CHAMPIONSHIP ODDS</h3>
         <div className="space-y-3">
           {TEAMS.slice(0, 5).map((t, i) => (
             <div key={t.id} className="space-y-1">
               <div className="flex justify-between text-xs">
                 <span className="font-bold">{t.name}</span>
                 <span className="font-mono text-accent-gold">{(30 - i * 5)}%</span>
               </div>
               <div className="h-2 w-full bg-gray-800 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${30 - i * 5}%` }}
                    className="h-full rounded-full"
                    style={{ backgroundColor: t.colors.primary }}
                  />
               </div>
             </div>
           ))}
         </div>
      </div>
    </div>
  );
};

// 5. FANTASY
const Fantasy = () => {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="glass-panel p-6 rounded-xl border border-white/5 bg-gradient-to-br from-neon-green/10 to-transparent">
          <h4 className="text-xs font-mono text-gray-400 uppercase">Your Budget</h4>
          <div className="text-3xl font-bold font-mono text-neon-green">$25.0M</div>
        </div>
        <div className="glass-panel p-6 rounded-xl border border-white/5">
          <h4 className="text-xs font-mono text-gray-400 uppercase">Proj. Points</h4>
          <div className="text-3xl font-bold font-mono text-white">458.2</div>
        </div>
        <div className="glass-panel p-6 rounded-xl border border-white/5">
          <h4 className="text-xs font-mono text-gray-400 uppercase">League Rank</h4>
          <div className="text-3xl font-bold font-mono text-accent-gold">#142</div>
        </div>
      </div>

      <div className="glass-panel border border-white/10 rounded-xl overflow-hidden">
        <div className="p-4 bg-black/40 border-b border-white/10 flex justify-between items-center">
          <h3 className="font-bold flex items-center gap-2"><DollarSign size={18} /> PLAYER MARKET</h3>
          <div className="flex gap-2 text-xs">
             <button className="px-3 py-1 bg-white/10 rounded hover:bg-white/20">ALL</button>
             <button className="px-3 py-1 bg-transparent text-gray-500 hover:text-white">AR</button>
             <button className="px-3 py-1 bg-transparent text-gray-500 hover:text-white">SMG</button>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-white/5 text-gray-400 font-mono text-xs uppercase">
              <tr>
                <th className="p-4">Player</th>
                <th className="p-4 text-center">Price</th>
                <th className="p-4 text-center">Proj. Pts</th>
                <th className="p-4 text-center">Value</th>
                <th className="p-4 text-center">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {FANTASY_PLAYERS.slice(0, 8).map(p => (
                <tr key={p.id} className="hover:bg-white/5 transition-colors">
                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      <img src={p.image} className="w-10 h-10 rounded object-cover bg-gray-800" />
                      <div>
                        <div className="font-bold">{p.alias}</div>
                        <div className="text-xs text-gray-500">{p.role}</div>
                      </div>
                    </div>
                  </td>
                  <td className="p-4 text-center font-mono font-bold text-neon-green">${p.price}M</td>
                  <td className="p-4 text-center font-mono">{p.projPoints}</td>
                  <td className="p-4 text-center font-mono text-gray-400">{(p.projPoints / p.price).toFixed(1)}x</td>
                  <td className="p-4 text-center">
                    <button className="px-3 py-1 bg-white/10 hover:bg-neon-green hover:text-black rounded text-xs font-bold transition-colors font-mono">
                      DRAFT
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

// 6. VISION (Legacy Analysis)
const VisionTab = () => {
  const [activeTab, setActiveTab] = useState<'image' | 'video'>('image');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<string | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setLoading(true);
    setResult(null);

    // Create preview
    const reader = new FileReader();
    reader.onloadend = async () => {
      const base64String = reader.result as string;
      setPreview(base64String);
      
      const base64Data = base64String.split(',')[1];
      const mimeType = file.type;

      try {
        let analysisText = "";
        if (activeTab === 'image') {
          analysisText = await analyzeScreenshot(base64Data, "Analyze this COD tactical situation. Identify visible enemies, cover usage, and minimap info.");
        } else {
          analysisText = await analyzeGameplayClip(base64Data, mimeType);
        }
        setResult(analysisText);
      } catch (error) {
        console.error(error);
        setResult("Mission Failed. Unable to analyze data stream. Please try a smaller file or valid format.");
      } finally {
        setLoading(false);
      }
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="text-center space-y-2 mb-8">
        <h2 className="text-2xl font-bold font-sans">GEMINI 3.0 PRO VISION</h2>
        <p className="text-gray-400 font-mono text-sm">Upload gameplay for instant tactical breakdown.</p>
      </div>

      <div className="glass-panel p-2 rounded-lg flex justify-center gap-4 max-w-md mx-auto mb-8">
        <button 
          onClick={() => { setActiveTab('image'); setResult(null); setPreview(null); }}
          className={`flex-1 py-2 rounded flex items-center justify-center gap-2 font-mono text-sm transition-all ${activeTab === 'image' ? 'bg-neon-green text-black font-bold shadow-[0_0_10px_#00FF41]' : 'text-gray-400 hover:text-white'}`}
        >
          <ImageIcon className="w-4 h-4" /> SCREENSHOT
        </button>
        <button 
          onClick={() => { setActiveTab('video'); setResult(null); setPreview(null); }}
          className={`flex-1 py-2 rounded flex items-center justify-center gap-2 font-mono text-sm transition-all ${activeTab === 'video' ? 'bg-neon-blue text-black font-bold shadow-[0_0_10px_#00D9FF]' : 'text-gray-400 hover:text-white'}`}
        >
          <Film className="w-4 h-4" /> CLIPS
        </button>
      </div>

      <div className="glass-panel p-8 rounded-xl border border-white/5 min-h-[400px] flex flex-col items-center justify-center relative overflow-hidden">
        {loading && (
          <div className="absolute inset-0 z-0 bg-neon-green/5 animate-pulse">
            <div className="absolute top-0 left-0 w-full h-1 bg-neon-green/50 animate-scanline box-shadow-[0_0_15px_#00FF41]" />
          </div>
        )}

        {!preview ? (
          <div className="text-center z-10">
            <div 
              onClick={() => fileInputRef.current?.click()}
              className="w-32 h-32 rounded-full border-2 border-dashed border-gray-600 flex items-center justify-center mx-auto mb-6 cursor-pointer hover:border-neon-green hover:bg-white/5 transition-all group"
            >
              <Upload className="w-10 h-10 text-gray-500 group-hover:text-neon-green" />
            </div>
            <h3 className="text-xl font-bold mb-2">Upload {activeTab === 'image' ? 'Image' : 'Video Clip'}</h3>
            <p className="text-gray-500 text-sm max-w-xs mx-auto mb-4 font-mono">
              Supported formats: {activeTab === 'image' ? 'JPG, PNG' : 'MP4, WEBM (Max 10MB)'}
            </p>
            <button 
              onClick={() => fileInputRef.current?.click()}
              className="px-6 py-2 border border-neon-green text-neon-green font-mono text-sm hover:bg-neon-green hover:text-black transition-colors"
            >
              SELECT FILE
            </button>
          </div>
        ) : (
          <div className="w-full flex flex-col gap-6 z-10">
             <div className="relative w-full max-w-2xl mx-auto rounded-lg overflow-hidden border border-white/20">
                {activeTab === 'image' ? (
                  <img src={preview} className="w-full object-contain max-h-[400px]" alt="Analysis Target" />
                ) : (
                  <video src={preview} controls className="w-full max-h-[400px]" />
                )}
                <button 
                  onClick={() => { setPreview(null); setResult(null); }}
                  className="absolute top-2 right-2 bg-black/80 p-2 rounded-full text-white hover:text-red-500"
                >
                  <AlertCircle className="w-5 h-5" />
                </button>
             </div>

             <AnimatePresence>
               {result && (
                 <motion.div 
                   initial={{ opacity: 0, y: 20 }}
                   animate={{ opacity: 1, y: 0 }}
                   className="bg-black/80 border border-neon-blue/30 p-6 rounded-lg max-w-2xl mx-auto w-full"
                 >
                   <div className="flex items-center gap-2 mb-4 text-neon-blue border-b border-white/10 pb-2">
                     <Cpu className="w-5 h-5" />
                     <h3 className="font-bold font-mono">GEMINI TACTICAL ANALYSIS</h3>
                   </div>
                   <div className="prose prose-invert prose-sm max-w-none font-mono text-gray-300">
                     {result.split('\n').map((line, i) => (
                       <p key={i} className="mb-2">{line}</p>
                     ))}
                   </div>
                 </motion.div>
               )}
             </AnimatePresence>
             
             {loading && (
               <div className="flex items-center justify-center gap-3 text-neon-green font-mono">
                 <Loader2 className="w-5 h-5 animate-spin" />
                 PROCESSING INTELLIGENCE...
               </div>
             )}
          </div>
        )}

        <input 
          type="file" 
          ref={fileInputRef} 
          className="hidden" 
          accept={activeTab === 'image' ? "image/*" : "video/*"}
          onChange={handleFileChange}
        />
      </div>
    </div>
  );
};

// --- MAIN PAGE ---

const Analysis: React.FC = () => {
  const [view, setView] = useState<'BUILDER' | 'ADVANCED' | 'HEATMAPS' | 'PREDICTIONS' | 'FANTASY' | 'VISION'>('BUILDER');

  return (
    <div className="min-h-screen space-y-8 animate-fade-in pb-12">
      
      {/* HEADER */}
      <div className="flex flex-col md:flex-row justify-between items-end border-b border-white/10 pb-6">
        <div>
          <h1 className="text-4xl font-sans font-black uppercase tracking-tighter">
            CDL DATA <span className="text-neon-green">ANALYTICS</span>
          </h1>
          <p className="text-gray-400 font-mono mt-1">Advanced Statistical Models & Query Engine</p>
        </div>
      </div>

      {/* NAVIGATION TABS */}
      <div className="flex overflow-x-auto pb-2 gap-2">
        {[
          { id: 'BUILDER', icon: Settings, label: 'BUILDER' },
          { id: 'ADVANCED', icon: Activity, label: 'ADVANCED' },
          { id: 'HEATMAPS', icon: MapIcon, label: 'HEATMAPS' },
          { id: 'PREDICTIONS', icon: BrainCircuit, label: 'PREDICTIONS' },
          { id: 'FANTASY', icon: DollarSign, label: 'FANTASY' },
          { id: 'VISION', icon: Crosshair, label: 'AI VISION', special: true },
        ].map(tab => (
           <button
             key={tab.id}
             onClick={() => setView(tab.id as any)}
             className={clsx(
               "px-4 py-3 rounded-lg flex items-center gap-2 font-mono text-sm font-bold transition-all whitespace-nowrap",
               view === tab.id 
                 ? (tab.special ? "bg-neon-blue text-black shadow-[0_0_15px_rgba(0,217,255,0.4)]" : "bg-white/10 text-white border border-white/20") 
                 : "bg-black/40 text-gray-500 hover:text-white hover:bg-white/5 border border-transparent"
             )}
           >
             <tab.icon size={16} /> {tab.label}
           </button>
        ))}
      </div>

      {/* CONTENT AREA */}
      <AnimatePresence mode='wait'>
        <motion.div
           key={view}
           initial={{ opacity: 0, y: 10 }}
           animate={{ opacity: 1, y: 0 }}
           exit={{ opacity: 0, y: -10 }}
        >
          {view === 'BUILDER' && <QueryBuilder />}
          {view === 'ADVANCED' && <AdvancedMetrics />}
          {view === 'HEATMAPS' && <Heatmaps />}
          {view === 'PREDICTIONS' && <Predictions />}
          {view === 'FANTASY' && <Fantasy />}
          {view === 'VISION' && <VisionTab />}
        </motion.div>
      </AnimatePresence>
    </div>
  );
};

export default Analysis;