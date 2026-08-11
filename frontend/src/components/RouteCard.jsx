import React from 'react';
import { Navigation, Clock, ShieldCheck, AlertTriangle, ArrowRight, Check } from 'lucide-react';

export const RouteCard = ({ route, isAlternative = false }) => {
  if (!route) return null;

  const { name, distance_km, duration_mins, average_aqi, max_aqi, risk_classification, is_recommended } = route;

  return (
    <div className={`glass-panel p-5 relative overflow-hidden transition-all border ${
      is_recommended ? 'border-emerald-500/50 bg-emerald-950/10' : 'border-slate-800'
    }`}>
      {is_recommended && (
        <div className="absolute top-0 right-0 bg-emerald-500 text-slate-950 font-extrabold text-[10px] uppercase px-3 py-1 rounded-bl-xl tracking-wider flex items-center gap-1">
          <Check className="w-3 h-3 stroke-[3]" /> Recommended Route
        </div>
      )}

      <div className="flex items-center gap-2 mb-3">
        <Navigation className={`w-5 h-5 ${isAlternative ? 'text-emerald-400' : 'text-cyan-400'}`} />
        <h4 className="font-bold text-white text-base tracking-tight">{name}</h4>
      </div>

      <div className="grid grid-cols-3 gap-3 mb-4 text-center">
        <div className="bg-slate-900/60 p-2.5 rounded-xl border border-slate-800">
          <span className="text-[10px] text-slate-400 uppercase block font-semibold">Distance</span>
          <span className="text-sm font-bold text-white">{distance_km} km</span>
        </div>
        <div className="bg-slate-900/60 p-2.5 rounded-xl border border-slate-800">
          <span className="text-[10px] text-slate-400 uppercase block font-semibold">Duration</span>
          <span className="text-sm font-bold text-white">{duration_mins} mins</span>
        </div>
        <div className="bg-slate-900/60 p-2.5 rounded-xl border border-slate-800">
          <span className="text-[10px] text-slate-400 uppercase block font-semibold">Avg AQI</span>
          <span className={`text-sm font-bold ${average_aqi <= 100 ? 'text-emerald-400' : average_aqi <= 150 ? 'text-amber-400' : 'text-rose-400'}`}>
            {average_aqi}
          </span>
        </div>
      </div>

      <div className="flex items-center justify-between text-xs pt-3 border-t border-slate-800/80">
        <span className="text-slate-400">Peak Exposure: <strong className="text-rose-400">{max_aqi} AQI</strong></span>
        <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-slate-900 border border-slate-800 text-slate-300">
          {risk_classification}
        </span>
      </div>
    </div>
  );
};
