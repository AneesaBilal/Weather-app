import React from 'react';
import { useWeatherStore } from '../../store/useWeatherStore';
import { Thermometer, Wind, Droplets, Compass, Sun, Moon, Eye, Activity, Sparkles, AlertTriangle } from 'lucide-react';

export const DashboardView: React.FC = () => {
  const { selectedLocation } = useWeatherStore();
  const { current, hourly, daily, aiSummary } = selectedLocation;

  return (
    <div className="space-y-6">
      <div className="glass-card p-6 rounded-2xl relative overflow-hidden border-l-4 border-l-sky-500">
        <div className="absolute top-0 right-0 p-8 opacity-10 pointer-events-none">
          <Sparkles className="w-32 h-32 text-sky-400" />
        </div>
        <div className="flex items-start gap-4">
          <div className="p-3 rounded-xl bg-sky-500/10 border border-sky-500/20 text-sky-400">
            <Sparkles className="w-6 h-6" />
          </div>
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <h3 className="font-semibold tracking-wide">AetherAI Synoptic Analysis</h3>
              <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-sky-500/20 text-sky-400 border border-sky-500/30">REAL-TIME RAG</span>
            </div>
            <p className="text-sm leading-relaxed max-w-4xl opacity-90">{aiSummary}</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="glass-card p-8 rounded-2xl lg:col-span-2 flex flex-col justify-between relative overflow-hidden">
          <div className="absolute -right-10 -bottom-10 w-64 h-64 bg-sky-500/10 rounded-full blur-3xl pointer-events-none" />
          
          <div className="flex justify-between items-start">
            <div>
              <h2 className="text-2xl font-bold">{selectedLocation.name}</h2>
              <p className="text-sm opacity-70">{selectedLocation.country} • Lat {selectedLocation.lat}, Lon {selectedLocation.lon}</p>
            </div>
            <span className="px-3 py-1 rounded-full text-xs font-medium bg-white/10 border border-white/15">
              Live Telemetry
            </span>
          </div>

          <div className="my-8 flex items-baseline gap-6">
            <span className="text-7xl font-extrabold tracking-tighter">{current.temp}°</span>
            <div className="space-y-1">
              <h3 className="text-xl font-semibold">{current.condition}</h3>
              <p className="text-sm opacity-70">Feels like {current.feelsLike}° • {current.description}</p>
            </div>
          </div>

          <div className="border-t border-white/10 pt-6">
            <p className="text-xs font-semibold uppercase tracking-wider mb-4 opacity-70">Hourly Forecast Profile</p>
            <div className="grid grid-cols-6 gap-3">
              {hourly.map((h, i) => (
                <div key={i} className="bg-slate-900/10 border border-white/10 rounded-xl p-3 text-center flex flex-col items-center justify-between">
                  <span className="text-xs font-medium opacity-70">{h.time}</span>
                  <div className="my-2">
                    <Sun className="w-5 h-5 text-amber-400" />
                  </div>
                  <span className="text-sm font-bold">{h.temp}°</span>
                  <span className="text-[10px] text-sky-500 mt-1">{h.pop}% rain</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="glass-card p-6 rounded-2xl flex flex-col justify-between">
          <h3 className="font-semibold mb-4 flex items-center justify-between">
            <span>Extended Forecast</span>
            <span className="text-xs font-normal opacity-70">5-Day Outlook</span>
          </h3>
          <div className="space-y-3 flex-1 flex flex-col justify-around">
            {daily.map((d, i) => (
              <div key={i} className="flex items-center justify-between py-2 border-b border-white/10 last:border-none">
                <span className="text-sm font-medium w-16">{d.day}</span>
                <div className="flex items-center gap-2 flex-1 mx-4">
                  <div className="h-1.5 flex-1 bg-slate-500/20 rounded-full overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-sky-400 to-indigo-500 rounded-full" style={{ width: `${Math.min(100, (d.high / 100) * 100)}%` }} />
                  </div>
                </div>
                <div className="text-right flex items-center gap-3">
                  <span className="text-sm font-bold">{d.high}°</span>
                  <span className="text-sm opacity-70">{d.low}°</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="glass-card p-5 rounded-2xl">
          <div className="flex items-center justify-between opacity-70 mb-2">
            <span className="text-xs font-semibold uppercase tracking-wider">Wind Vector</span>
            <Wind className="w-4 h-4 text-sky-400" />
          </div>
          <div className="text-2xl font-bold">{current.windSpeed} <span className="text-sm font-normal opacity-70">mph</span></div>
          <p className="text-xs opacity-75 mt-1">Direction: {current.windDirection}</p>
        </div>

        <div className="glass-card p-5 rounded-2xl">
          <div className="flex items-center justify-between opacity-70 mb-2">
            <span className="text-xs font-semibold uppercase tracking-wider">Humidity</span>
            <Droplets className="w-4 h-4 text-sky-400" />
          </div>
          <div className="text-2xl font-bold">{current.humidity}%</div>
          <p className="text-xs opacity-75 mt-1">Dew point: {current.dewPoint}°F</p>
        </div>

        <div className="glass-card p-5 rounded-2xl">
          <div className="flex items-center justify-between opacity-70 mb-2">
            <span className="text-xs font-semibold uppercase tracking-wider">Air Quality (AQI)</span>
            <Activity className="w-4 h-4 text-emerald-400" />
          </div>
          <div className="text-2xl font-bold text-emerald-400">{current.aqi} <span className="text-sm font-normal opacity-70">Good</span></div>
          <p className="text-xs opacity-75 mt-1">PM2.5 optimal levels</p>
        </div>

        <div className="glass-card p-5 rounded-2xl">
          <div className="flex items-center justify-between opacity-70 mb-2">
            <span className="text-xs font-semibold uppercase tracking-wider">UV Index</span>
            <Sun className="w-4 h-4 text-amber-400" />
          </div>
          <div className="text-2xl font-bold">{current.uvIndex} <span className="text-sm font-normal opacity-70">/ 10</span></div>
          <p className="text-xs opacity-75 mt-1">Protection recommended</p>
        </div>
      </div>
    </div>
  );
};