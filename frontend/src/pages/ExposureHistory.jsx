import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { History, Activity, Calendar, ShieldCheck, PieChart } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export const ExposureHistory = () => {
  const { user } = useAuth();
  const [history, setHistory] = useState([]);
  const [summary, setSummary] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) {
      Promise.all([
        axios.get('/api/exposure/history'),
        axios.get('/api/exposure/summary')
      ]).then(([histRes, sumRes]) => {
        setHistory(histRes.data || []);
        setSummary(sumRes.data || null);
      }).catch(err => console.error(err))
        .finally(() => setLoading(false));
    }
  }, [user]);

  return (
    <div className="space-y-6 py-4">
      <div>
        <h2 className="text-2xl font-bold text-white tracking-tight">Personal Exposure History</h2>
        <p className="text-xs text-slate-400">Track historical air pollution cumulative dosage during travel and daily location stays.</p>
      </div>

      {summary && (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="glass-panel p-5 text-center">
            <span className="text-xs text-slate-400 block font-medium">Total Tracked Exposure Events</span>
            <span className="text-2xl font-extrabold text-white mt-1 block">{summary.total_trips}</span>
          </div>
          <div className="glass-panel p-5 text-center">
            <span className="text-xs text-slate-400 block font-medium">Average Encountered AQI</span>
            <span className="text-2xl font-extrabold text-cyan-400 mt-1 block">{summary.avg_aqi_exposure}</span>
          </div>
          <div className="glass-panel p-5 text-center">
            <span className="text-xs text-slate-400 block font-medium">Max Peak Exposure</span>
            <span className="text-2xl font-extrabold text-rose-400 mt-1 block">{summary.max_aqi_encountered} AQI</span>
          </div>
        </div>
      )}

      {/* Exposure History Table */}
      <div className="glass-panel p-6">
        <h3 className="text-lg font-bold text-white mb-4">Exposure Log Records</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-300">
            <thead className="bg-slate-900/80 text-slate-400 font-semibold uppercase tracking-wider">
              <tr>
                <th className="p-3">Date & Time</th>
                <th className="p-3">Location / Travel Route</th>
                <th className="p-3">Duration</th>
                <th className="p-3">Avg AQI</th>
                <th className="p-3">Peak AQI</th>
                <th className="p-3">Exposure Risk</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {history.map(item => (
                <tr key={item.id} className="hover:bg-slate-900/40">
                  <td className="p-3 text-slate-400">
                    {new Date(item.date).toLocaleDateString([], { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })}
                  </td>
                  <td className="p-3 font-semibold text-white">{item.location_name}</td>
                  <td className="p-3">{item.duration_minutes} mins</td>
                  <td className="p-3 font-bold text-cyan-300">{item.avg_aqi}</td>
                  <td className="p-3 font-bold text-rose-400">{item.max_aqi}</td>
                  <td className="p-3">
                    <span className="px-2.5 py-0.5 rounded text-[10px] font-bold bg-slate-900 border border-slate-800 text-slate-300">
                      {item.exposure_classification}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
