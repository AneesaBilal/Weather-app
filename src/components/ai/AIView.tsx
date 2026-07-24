import React, { useState } from 'react';
import { Bot, Send, Sparkles, User } from 'lucide-react';
import { useWeatherStore } from '../../store/useWeatherStore';

interface Message {
  role: 'ai' | 'user';
  text: string;
}

export const AIView: React.FC = () => {
  const { selectedLocation } = useWeatherStore();
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<Message[]>([
    { role: 'ai', text: `Hello! I am AetherAI, your enterprise weather intelligence assistant. I am currently monitoring telemetry for ${selectedLocation.name}. How can I assist your operations today?` }
  ]);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMsg = input;
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setInput('');

    setTimeout(() => {
      let reply = `Analyzing atmospheric vectors for ${selectedLocation.name} regarding your query...`;
      if (userMsg.toLowerCase().includes('flight') || userMsg.toLowerCase().includes('travel')) {
        reply = `Flight telemetry conditions in ${selectedLocation.name} are optimal. Crosswind component is under 12 knots with zero convective turbulence predicted for the next 6 hours.`;
      } else if (userMsg.toLowerCase().includes('storm') || userMsg.toLowerCase().includes('rain')) {
        reply = `Precipitation probability remains low (<15%) for the remainder of the afternoon, with barometric pressure holding stable at ${selectedLocation.current.pressure} hPa.`;
      } else {
        reply = `Based on real-time RAG ingestion from NOAA and ECMWF models, ${selectedLocation.name} maintains an AQI of ${selectedLocation.current.aqi} and stable temperature profiles.`;
      }
      setMessages(prev => [...prev, { role: 'ai', text: reply }]);
    }, 800);
  };

  return (
    <div className="glass-card rounded-2xl h-[calc(100vh-12rem)] flex flex-col overflow-hidden border border-white/10">
      <div className="p-4 border-b border-white/10 flex items-center justify-between bg-slate-900/10">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-xl bg-sky-500/10 text-sky-400 border border-sky-500/20">
            <Bot className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-bold text-sm">AetherAI Neural Assistant</h3>
            <p className="text-xs text-sky-400 font-mono">Multimodal Synoptic Model v4.5</p>
          </div>
        </div>
        <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 text-xs font-mono border border-emerald-500/20">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Vector DB Synchronized</span>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-6 space-y-4">
        {messages.map((m, idx) => (
          <div key={idx} className={`flex items-start gap-3 ${m.role === 'user' ? 'flex-row-reverse' : ''}`}>
            <div className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 ${m.role === 'user' ? 'bg-indigo-600 text-white' : 'bg-sky-500/20 text-sky-400 border border-sky-500/30'}`}>
              {m.role === 'user' ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
            </div>
            <div className={`max-w-2xl p-4 rounded-2xl text-sm leading-relaxed ${m.role === 'user' ? 'bg-indigo-600 text-white rounded-tr-none' : 'glass-panel rounded-tl-none'}`}>
              {m.text}
            </div>
          </div>
        ))}
      </div>

      <form onSubmit={handleSend} className="p-4 border-t border-white/10 bg-slate-900/10 flex items-center gap-3">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask AetherAI about flight vectors, storm trajectories, or atmospheric forecasts..."
          className="flex-1 glass-panel border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-sky-500 transition-all"
        />
        <button
          type="submit"
          className="px-5 py-3 rounded-xl bg-sky-500 text-white hover:bg-sky-400 transition-all font-medium flex items-center gap-2 shadow-lg shadow-sky-500/20"
        >
          <Send className="w-4 h-4" />
          <span className="hidden sm:inline">Send</span>
        </button>
      </form>
    </div>
  );
};