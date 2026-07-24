import React from 'react';
import { BarChart3, TrendingUp, ShieldCheck, Zap } from 'lucide-react';

export const AnalyticsView: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="glass-card p-6 rounded-2xl flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold">Enterprise Analytics & Telemetry Reliability</h2>
          <p className="text-sm opacity-70">System uptime, model prediction accuracy, and global API consumption metrics.</p>
        </div>
        <div className="px-3 py-1.5 rounded-lg bg-sky-500/10 border border-sky-500/20 text-sky-400 text-xs font-mono">
          99.999% SLA Uptime
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="glass-card p-6 rounded-2xl space-y-2">
          <div className="flex items-center justify-between opacity-70">
            <span className="text-xs uppercase font-semibold">Forecast Accuracy</span>
            <TrendingUp className="w-4 h-4 text-emerald-400" />
          </div>
          <div className="text-3xl font-extrabold">99.4%</div>
          <p className="text-xs opacity-70">+0.8% higher than ECMWF baseline</p>
        </div>

        <div className="glass-card p-6 rounded-2xl space-y-2">
          <div className="flex items-center justify-between opacity-70">
            <span className="text-xs uppercase font-semibold">API Request Volume</span>
            <Zap className="w-4 h-4 text-sky-400" />
          </div>
          <div className="text-3xl font-extrabold">2.4B <span className="text-sm font-normal opacity-70">req/mo</span></div>
          <p className="text-xs opacity-70">Global edge node distribution</p>
        </div>

        <div className="glass-card p-6 rounded-2xl space-y-2">
          <div className="flex items-center justify-between opacity-70">
            <span className="text-xs uppercase font-semibold">Security Auditing</span>
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
          </div>
          <div className="text-3xl font-extrabold text-emerald-400">SOC2 Type II</div>
          <p className="text-xs opacity-70">Continuous automated compliance</p>
        </div>
      </div>

      <div className="glass-card p-8 rounded-2xl flex flex-col items-center justify-center text-center space-y-4">
        <div className="w-12 h-12 rounded-2xl bg-sky-500/10 text-sky-400 border border-sky-500/20 flex items-center justify-center">
          <BarChart3 className="w-6 h-6" />
        </div>
        <div className="max-w-md">
          <h3 className="font-bold text-lg">Real-Time Data Streaming Active</h3>
          <p className="text-sm opacity-70 mt-1">TimescaleDB and ClickHouse clusters are actively indexing 15,000 meteorological observation stations worldwide.</p>
        </div>
      </div>
    </div>
  );
};