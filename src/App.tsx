import React from 'react';
import { Navbar } from './components/Navbar';
import { DashboardView } from './components/dashboard/DashboardView';
import { RadarView } from './components/radar/RadarView';
import { AIView } from './components/ai/AIView';
import { AnalyticsView } from './components/analytics/AnalyticsView';
import { useWeatherStore } from './store/useWeatherStore';
import './styles/globals.css';

export function App() {
  const { activeTab, theme } = useWeatherStore();
  const isLight = theme === 'light';

  return (
    <div className={`min-h-screen flex flex-col transition-colors duration-300 ${
      isLight 
        ? 'bg-gradient-to-br from-purple-50 via-purple-100 to-indigo-100 text-slate-900' 
        : 'bg-slate-950 text-slate-100'
    }`}>
      <Navbar />
      <main className="flex-1 max-w-7xl w-full mx-auto p-6">
        {activeTab === 'dashboard' && <DashboardView />}
        {activeTab === 'radar' && <RadarView />}
        {activeTab === 'ai' && <AIView />}
        {activeTab === 'analytics' && <AnalyticsView />}
      </main>
      <footer className="border-t border-slate-300/20 py-6 text-center text-xs opacity-60 font-mono">
        PROJECT AETHER © 2026 • ENTERPRISE WEATHER INTELLIGENCE PLATFORM • ALL RIGHTS RESERVED
      </footer>
    </div>
  );
}

export default App;