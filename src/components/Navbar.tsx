import React, { useState } from 'react';
import { useWeatherStore } from '../store/useWeatherStore';
import { CloudSun, Radar, Bot, BarChart3, Search, Bell, ShieldCheck, Sun, Moon } from 'lucide-react';

export const Navbar: React.FC = () => {
  const { activeTab, setActiveTab, selectedLocation, locations, selectLocation, searchCity, theme, toggleTheme } = useWeatherStore();
  const [searchInput, setSearchInput] = useState('');

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchInput) {
      searchCity(searchInput);
      setSearchInput('');
    }
  };

  return (
    <header className="sticky top-0 z-50 glass-panel border-b border-white/10 px-6 py-4 flex items-center justify-between">
      <div className="flex items-center gap-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-sky-500 to-indigo-600 flex items-center justify-center shadow-lg shadow-sky-500/20">
            <CloudSun className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="font-bold text-lg tracking-wider bg-gradient-to-r from-white via-slate-200 to-sky-400 bg-clip-text text-transparent">
              AETHER
            </h1>
            <p className="text-[10px] tracking-widest text-sky-400 uppercase font-mono">Enterprise Intelligence</p>
          </div>
        </div>

        <div className="h-6 w-[1px] bg-white/10 hidden md:block" />

        <form onSubmit={handleSearchSubmit} className="relative hidden lg:flex items-center">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 pointer-events-none" />
          <input
            type="text"
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            placeholder="Search any city..."
            className="bg-slate-900/60 border border-white/10 text-slate-200 text-sm rounded-lg pl-9 pr-3 py-1.5 focus:outline-none focus:border-sky-500 transition-all font-medium w-48"
          />
        </form>

        <div className="relative hidden md:block">
          <select 
            value={selectedLocation.id}
            onChange={(e) => selectLocation(e.target.value)}
            className="bg-slate-900/80 border border-white/10 text-slate-200 text-sm rounded-lg px-3 py-1.5 focus:outline-none focus:border-sky-500 transition-all font-medium cursor-pointer"
          >
            {locations.map(loc => (
              <option key={loc.id} value={loc.id} className="bg-slate-900 text-slate-200">
                {loc.name}, {loc.country}
              </option>
            ))}
          </select>
        </div>
      </div>

      <nav className="flex items-center gap-1 bg-slate-900/60 p-1 rounded-xl border border-white/10">
        <button
          onClick={() => setActiveTab('dashboard')}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${activeTab === 'dashboard' ? 'bg-sky-500 text-white shadow-lg shadow-sky-500/30' : 'text-slate-400 hover:text-white hover:bg-white/5'}`}
        >
          <CloudSun className="w-4 h-4" />
          <span className="hidden sm:inline">Dashboard</span>
        </button>
        <button
          onClick={() => setActiveTab('radar')}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${activeTab === 'radar' ? 'bg-sky-500 text-white shadow-lg shadow-sky-500/30' : 'text-slate-400 hover:text-white hover:bg-white/5'}`}
        >
          <Radar className="w-4 h-4" />
          <span className="hidden sm:inline">Radar 3D</span>
        </button>
        <button
          onClick={() => setActiveTab('ai')}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${activeTab === 'ai' ? 'bg-sky-500 text-white shadow-lg shadow-sky-500/30' : 'text-slate-400 hover:text-white hover:bg-white/5'}`}
        >
          <Bot className="w-4 h-4" />
          <span className="hidden sm:inline">AetherAI</span>
        </button>
        <button
          onClick={() => setActiveTab('analytics')}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${activeTab === 'analytics' ? 'bg-sky-500 text-white shadow-lg shadow-sky-500/30' : 'text-slate-400 hover:text-white hover:bg-white/5'}`}
        >
          <BarChart3 className="w-4 h-4" />
          <span className="hidden sm:inline">Analytics</span>
        </button>
      </nav>

      <div className="flex items-center gap-3">
        <button
          onClick={toggleTheme}
          title="Toggle Theme"
          className="p-2 rounded-xl bg-slate-900/60 border border-white/10 text-slate-300 hover:text-white hover:bg-white/5 transition-all"
        >
          {theme === 'dark' ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-indigo-400" />}
        </button>

        <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-mono font-medium">
          <ShieldCheck className="w-3.5 h-3.5" />
          <span className="hidden xl:inline">SOC2 Tier-1 Active</span>
        </div>
      </div>
    </header>
  );
};