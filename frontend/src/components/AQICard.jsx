import React from 'react';
import { Wind, Activity, CloudRain, ShieldAlert, CheckCircle2, AlertTriangle, AlertOctagon } from 'lucide-react';

const getBadgeStyle = (category) => {
  switch (category) {
    case 'Good':
      return 'badge-good';
    case 'Moderate':
      return 'badge-moderate';
    case 'Unhealthy for Sensitive Groups':
      return 'badge-unhealthy-sensitive';
    case 'Unhealthy':
      return 'badge-unhealthy';
    default:
      return 'badge-hazardous';
  }
};

const getCategoryIcon = (category) => {
  switch (category) {
    case 'Good':
      return <CheckCircle2 className="w-5 h-5 text-emerald-400" />;
    case 'Moderate':
      return <Activity className="w-5 h-5 text-amber-400" />;
    case 'Unhealthy for Sensitive Groups':
      return <AlertTriangle className="w-5 h-5 text-orange-400" />;
    case 'Unhealthy':
      return <ShieldAlert className="w-5 h-5 text-rose-400" />;
    default:
      return <AlertOctagon className="w-5 h-5 text-purple-400" />;
  }
};

export const AQICard = ({ aqiData, weatherData }) => {
  if (!aqiData) return null;

  const { aqi, category, pm25, pm10, no2, o3, co, station_name, source, timestamp } = aqiData;

  return (
    <div className="glass-panel p-6 relative overflow-hidden">
      {/* Background Glow */}
      <div className={`absolute -top-12 -right-12 w-48 h-48 rounded-full blur-3xl opacity-20 pointer-events-none ${
        aqi <= 50 ? 'bg-emerald-500' : aqi <= 100 ? 'bg-amber-500' : aqi <= 150 ? 'bg-orange-500' : 'bg-rose-500'
      }`}></div>

      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        
        {/* Main AQI Score & Status */}
        <div className="flex items-center gap-5">
          <div className={`w-24 h-24 rounded-2xl flex flex-col items-center justify-center border ${getBadgeStyle(category)} shadow-xl`}>
            <span className="text-3xl font-extrabold tracking-tight font-heading">{aqi}</span>
            <span className="text-[10px] uppercase font-bold tracking-wider opacity-80">AQI Index</span>
          </div>

          <div>
            <div className="flex items-center gap-2 mb-1">
              {getCategoryIcon(category)}
              <span className={`text-xs px-2.5 py-0.5 rounded-full font-bold uppercase tracking-wide border ${getBadgeStyle(category)}`}>
                {category}
              </span>
            </div>
            <h3 className="text-xl font-bold text-white tracking-tight">{station_name}</h3>
            <p className="text-xs text-slate-400 mt-1">
              Source: <span className="text-cyan-400 font-medium">{source}</span> • Updated {new Date(timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
            </p>
          </div>
        </div>

        {/* Live Weather Metrics (if available) */}
        {weatherData && (
          <div className="flex items-center gap-4 bg-slate-900/60 p-3 rounded-xl border border-slate-800 text-xs">
            <div>
              <span className="text-slate-400 block">Temperature</span>
              <span className="text-white font-bold text-sm">{weatherData.temperature}°C</span>
            </div>
            <div className="w-px h-8 bg-slate-800"></div>
            <div>
              <span className="text-slate-400 block">Humidity</span>
              <span className="text-white font-bold text-sm">{weatherData.humidity}%</span>
            </div>
            <div className="w-px h-8 bg-slate-800"></div>
            <div>
              <span className="text-slate-400 block">Wind Speed</span>
              <span className="text-white font-bold text-sm">{weatherData.wind_speed} km/h</span>
            </div>
          </div>
        )}
      </div>

      {/* Pollutant Breakdown Grid */}
      <div className="mt-6 pt-5 border-t border-slate-800/80 grid grid-cols-2 sm:grid-cols-5 gap-3">
        <div className="bg-slate-900/40 p-2.5 rounded-xl border border-slate-800/60 text-center">
          <span className="text-[11px] text-slate-400 block uppercase font-medium">PM2.5</span>
          <span className="text-sm font-bold text-cyan-300">{pm25} <span className="text-[9px] text-slate-500">µg/m³</span></span>
        </div>
        <div className="bg-slate-900/40 p-2.5 rounded-xl border border-slate-800/60 text-center">
          <span className="text-[11px] text-slate-400 block uppercase font-medium">PM10</span>
          <span className="text-sm font-bold text-blue-300">{pm10} <span className="text-[9px] text-slate-500">µg/m³</span></span>
        </div>
        <div className="bg-slate-900/40 p-2.5 rounded-xl border border-slate-800/60 text-center">
          <span className="text-[11px] text-slate-400 block uppercase font-medium">NO2</span>
          <span className="text-sm font-bold text-emerald-300">{no2} <span className="text-[9px] text-slate-500">ppb</span></span>
        </div>
        <div className="bg-slate-900/40 p-2.5 rounded-xl border border-slate-800/60 text-center">
          <span className="text-[11px] text-slate-400 block uppercase font-medium">O3</span>
          <span className="text-sm font-bold text-amber-300">{o3} <span className="text-[9px] text-slate-500">ppb</span></span>
        </div>
        <div className="bg-slate-900/40 p-2.5 rounded-xl border border-slate-800/60 text-center col-span-2 sm:col-span-1">
          <span className="text-[11px] text-slate-400 block uppercase font-medium">CO</span>
          <span className="text-sm font-bold text-purple-300">{co} <span className="text-[9px] text-slate-500">ppm</span></span>
        </div>
      </div>

    </div>
  );
};
