import React, { useState, useEffect, useRef } from 'react';
import { Send, Globe, BrainCircuit, Bot, User, Loader2 } from 'lucide-react';
import { searchCDLInfo, getTacticalStrategy } from '../services/geminiService';
import { ChatMessage } from '../types';
import clsx from 'clsx';
import { motion } from 'framer-motion';

const MetaChat: React.FC = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      role: 'model',
      content: "TACON Online. I am connected to the CDL DATA database. Ask me about live match stats, roster changes, or request deep tactical analysis using Thinking Mode.",
      timestamp: new Date()
    }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [mode, setMode] = useState<'search' | 'thinking'>('search');
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || loading) return;

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      content: input,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setLoading(true);

    try {
      let responseText = "";
      
      if (mode === 'search') {
        const result = await searchCDLInfo(userMsg.content);
        responseText = result.text;
        // Append source links if available (simplified for demo)
        if (result.groundingChunks && result.groundingChunks.length > 0) {
            responseText += "\n\nSources verified via Google Search.";
        }
      } else {
        // Thinking mode
        responseText = await getTacticalStrategy(userMsg.content);
      }

      const botMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: 'model',
        content: responseText,
        timestamp: new Date(),
        isThinking: mode === 'thinking'
      };

      setMessages(prev => [...prev, botMsg]);
    } catch (error) {
      setMessages(prev => [...prev, {
        id: Date.now().toString(),
        role: 'model',
        content: "Connection interrupted. Unable to retrieve tactical data.",
        timestamp: new Date()
      }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="h-[calc(100vh-100px)] flex flex-col max-w-5xl mx-auto glass-panel rounded-xl overflow-hidden border border-neon-blue/20">
      {/* Header */}
      <div className="p-4 border-b border-white/10 bg-black/40 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-3 h-3 rounded-full bg-neon-green animate-pulse" />
          <h2 className="font-bold font-mono tracking-wider">TACTICAL CONNECTION <span className="text-gray-500 text-sm">// v3.0</span></h2>
        </div>
        
        <div className="flex bg-black/50 p-1 rounded-lg border border-white/10">
          <button 
            onClick={() => setMode('search')}
            className={clsx(
              "px-4 py-1.5 rounded text-xs font-mono flex items-center gap-2 transition-all",
              mode === 'search' ? "bg-neon-blue text-black font-bold" : "text-gray-400 hover:text-white"
            )}
          >
            <Globe className="w-3 h-3" /> LIVE INTEL
          </button>
          <button 
            onClick={() => setMode('thinking')}
            className={clsx(
              "px-4 py-1.5 rounded text-xs font-mono flex items-center gap-2 transition-all",
              mode === 'thinking' ? "bg-accent-magenta text-white font-bold" : "text-gray-400 hover:text-white"
            )}
          >
            <BrainCircuit className="w-3 h-3" /> DEEP STRATEGY
          </button>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] bg-fixed" ref={scrollRef}>
        {messages.map((msg) => (
          <motion.div 
            key={msg.id}
            initial={{ opacity: 0, x: msg.role === 'user' ? 20 : -20 }}
            animate={{ opacity: 1, x: 0 }}
            className={clsx(
              "flex gap-4 max-w-[85%]",
              msg.role === 'user' ? "ml-auto flex-row-reverse" : "mr-auto"
            )}
          >
            <div className={clsx(
              "w-10 h-10 rounded-full flex items-center justify-center border",
              msg.role === 'user' ? "bg-gray-800 border-gray-600" : "bg-black border-neon-green"
            )}>
              {msg.role === 'user' ? <User className="w-5 h-5 text-gray-300" /> : <Bot className="w-5 h-5 text-neon-green" />}
            </div>
            
            <div className={clsx(
              "p-4 rounded-lg font-mono text-sm leading-relaxed",
              msg.role === 'user' 
                ? "bg-gray-800 text-white border border-gray-700" 
                : "bg-black/60 text-neon-green border border-neon-green/30 backdrop-blur-sm"
            )}>
              {msg.isThinking && (
                <div className="text-xs text-accent-magenta mb-2 font-bold flex items-center gap-1">
                  <BrainCircuit className="w-3 h-3" /> TACTICAL REASONING ACTIVE (BUDGET: 32K)
                </div>
              )}
              <div className="whitespace-pre-wrap">{msg.content}</div>
              <div className="text-[10px] opacity-50 mt-2 text-right">
                {msg.timestamp.toLocaleTimeString()}
              </div>
            </div>
          </motion.div>
        ))}
        
        {loading && (
          <div className="flex gap-4 mr-auto max-w-[80%]">
             <div className="w-10 h-10 rounded-full bg-black border border-neon-green flex items-center justify-center">
                <Loader2 className="w-5 h-5 text-neon-green animate-spin" />
             </div>
             <div className="p-4 bg-black/60 border border-neon-green/30 rounded-lg text-neon-green font-mono text-sm flex items-center gap-2">
                {mode === 'search' ? "Scanning network..." : "Analyzing complex tactical variables..."}
                <span className="animate-pulse">_</span>
             </div>
          </div>
        )}
      </div>

      {/* Input */}
      <div className="p-4 bg-black border-t border-neon-green/20">
        <form onSubmit={handleSubmit} className="flex gap-4">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={mode === 'search' ? "Ask about match scores, rosters..." : "Describe a tactical scenario for deep analysis..."}
            className="flex-1 bg-gray-900 border border-gray-700 rounded p-3 text-white font-mono focus:outline-none focus:border-neon-green transition-colors"
          />
          <button 
            type="submit"
            disabled={loading || !input.trim()}
            className="bg-neon-green hover:bg-white text-black font-bold rounded px-6 flex items-center justify-center transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Send className="w-5 h-5" />
          </button>
        </form>
      </div>
    </div>
  );
};

export default MetaChat;