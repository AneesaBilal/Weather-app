import React, { useState } from 'react';
import { Play, Pause, RotateCcw, Compass } from 'lucide-react';

export const RadarView: React.FC = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [activeLayer, setActiveLayer] = useState<'precipitation' | 'wind' | 'pressure' | 'temperature'>('precipitation');

  return (
    <div className="space-y-6">
      <div className="glass-card p-6 rounded-2xl flex flex-col md:flex-row items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold">3D Immersive Radar & Satellite Telemetry</h2>
          <p className="text-sm opacity-70">Real-time Doppler mesh with predictive neural extrapolation layers.</p>
        </div>
        <div className="flex items-center gap-2 bg-slate-900/10 p-1.5 rounded-xl border border-white/10">
          {(['precipitation', 'wind', 'pressure', 'temperature'] as const).map((layer) => (
            <button
              key={layer}
              onClick={() => setActiveLayer(layer)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium capitalize transition-all ${activeLayer === layer ? 'bg-sky-500 text-white shadow' : 'opacity-70 hover:opacity-100'}`}
            >
              {layer}
            </button>
          ))}
        </div>
      </div>

      <div className="glass-card h-[600px] rounded-2xl relative overflow-hidden flex items-center justify-center border border-white/10">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(56,189,248,0.1)_0,transparent_70%)] pointer-events-none" />
        <div className="absolute inset-0 opacity-25 bg-[linear-gradient(to_right,rgba(150,150,150,0.1)_1px,transparent_1px),linear-gradient(to_bottom,rgba(150,150,150,0.1)_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none" />

        <div className="absolute w-[500px] h-[500px] rounded-full border border-sky-500/20 flex items-center justify-center pointer-events-none">
          <div className="w-[350px] h-[350px] rounded-full border border-sky-500/30 flex items-center justify-center" />
          <div className="w-[200px] h-[200px] rounded-full border border-sky-500/40 flex items-center justify-center" />
          <div className="absolute w-full h-[2px] bg-gradient-to-r from-transparent via-sky-400 to-transparent animate-spin duration-3000" />
        </div>

        <div className="absolute z-10 text-center space-y-2">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-panel border border-sky-500/30 text-sky-400 text-xs font-mono shadow-xl">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
            LIVE DOPPLER FEED — ACTIVE MESH RENDERING ({activeLayer.toUpperCase()})
          </div>
        </div>

        <div className="absolute bottom-6 left-6 right-6 glass-panel p-4 rounded-xl flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setIsPlaying(!isPlaying)}
              className="p-2.5 rounded-lg bg-sky-500 text-white hover:bg-sky-400 transition-all shadow-lg shadow-sky-500/20"
            >
              {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
            </button>
            <button className="p-2.5 rounded-lg bg-slate-500/20 hover:opacity-100 transition-all border border-white/10">
              <RotateCcw className="w-4 h-4" />
            </button>
            <div className="h-6 w-[1px] bg-white/10 mx-2" />
            <span className="text-xs font-mono opacity-80">Timestamp: 2026-03-30 14:32 UTC</span>
          </div>
          <div className="flex items-center gap-2 text-xs font-medium opacity-80">
            <Compass className="w-4 h-4 text-sky-400" />
            <span>North Up • 3D Terrain Vector</span>
          </div>
        </div>
      </div>
    </div>
  );
};