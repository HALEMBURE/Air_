import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useLocation } from '../context/LocationContext';
import { AQITrendChart } from '../components/AQITrendChart';
import { Cpu, Calendar, Clock, BarChart3 } from 'lucide-react';

export const AQIForecast = () => {
  const { location } = useLocation();
  const [forecasts, setForecasts] = useState([]);
  const [isDemo, setIsDemo] = useState(true);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get(`/api/forecast?lat=${location.lat}&lng=${location.lng}&location_name=${encodeURIComponent(location.name)}`)
      .then(res => {
        setForecasts(res.data.forecasts || []);
        setIsDemo(res.data.is_demo ?? true);
      })
      .catch(err => console.error(err))
      .finally(() => setLoading(false));
  }, [location.lat, location.lng]);

  return (
    <div className="space-y-6 py-4">
      <div>
        <h2 className="text-2xl font-bold text-white tracking-tight">24-Hour AI Predictive AQI Forecast</h2>
        <p className="text-xs text-slate-400">Deep Learning LSTM sequence neural network predicting hourly environmental exposure window.</p>
      </div>

      <div className="flex flex-wrap items-center gap-2 mb-2">
        <span className="text-xs uppercase tracking-[0.2em] text-slate-400">Forecast mode:</span>
        <span className={`px-3 py-1 rounded-full text-[11px] font-semibold ${isDemo ? 'bg-rose-500/10 text-rose-300 border border-rose-500/20' : 'bg-emerald-500/10 text-emerald-200 border border-emerald-500/20'}`}>
          {isDemo ? 'Demo / Simulated' : 'Live / Real-time'}
        </span>
      </div>
      <AQITrendChart forecasts={forecasts} modelName="PyTorch LSTM Time-Series Model" />

      {/* Hourly Forecast Breakdown Table */}
      <div className="glass-panel p-6">
        <h3 className="text-lg font-bold text-white mb-4">Hour-by-Hour Prediction Breakdown</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-300">
            <thead className="bg-slate-900/80 text-slate-400 font-semibold uppercase tracking-wider">
              <tr>
                <th className="p-3">Horizon</th>
                <th className="p-3">Target Time</th>
                <th className="p-3">Predicted AQI</th>
                <th className="p-3">Category</th>
                <th className="p-3">Predicted PM2.5</th>
                <th className="p-3">Model Confidence</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {forecasts.map(item => (
                <tr key={item.forecast_hour} className="hover:bg-slate-900/40">
                  <td className="p-3 font-semibold text-cyan-400">+{item.forecast_hour} hr</td>
                  <td className="p-3 font-medium text-white">
                    {new Date(item.forecast_time).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', month: 'short', day: 'numeric' })}
                  </td>
                  <td className="p-3 font-extrabold text-sm text-slate-100">{item.predicted_aqi}</td>
                  <td className="p-3">
                    <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-slate-900 border border-slate-800 text-slate-300">
                      {item.category}
                    </span>
                  </td>
                  <td className="p-3">{item.predicted_pm25} µg/m³</td>
                  <td className="p-3 text-emerald-400 font-semibold">{(item.confidence_score * 100).toFixed(0)}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
