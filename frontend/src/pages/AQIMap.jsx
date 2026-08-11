import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useLocation } from '../context/LocationContext';
import { InteractiveMap } from '../components/InteractiveMap';
import { MapPin, Filter, Layers } from 'lucide-react';

export const AQIMap = () => {
  const { location } = useLocation();
  const [stations, setStations] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get('/api/aqi/map')
      .then(res => setStations(res.data))
      .catch(err => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="space-y-6 py-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-white tracking-tight">Interactive Regional Pollution Map</h2>
          <p className="text-xs text-slate-400">View live AQI monitoring stations, spatial heatmaps, and geographic distribution.</p>
        </div>
      </div>

      <InteractiveMap stations={stations} userLocation={location} />

      {/* Station List Table */}
      <div className="glass-panel p-6">
        <h3 className="text-lg font-bold text-white mb-4">Active Monitoring Stations</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-300">
            <thead className="bg-slate-900/80 text-slate-400 font-semibold uppercase tracking-wider">
              <tr>
                <th className="p-3">Station Name</th>
                <th className="p-3">AQI Index</th>
                <th className="p-3">Category</th>
                <th className="p-3">PM2.5</th>
                <th className="p-3">PM10</th>
                <th className="p-3">Source Provider</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {stations.map(st => (
                <tr key={st.id} className="hover:bg-slate-900/40 transition-colors">
                  <td className="p-3 font-semibold text-white">{st.name}</td>
                  <td className="p-3 font-extrabold text-cyan-300">{st.aqi}</td>
                  <td className="p-3">
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                      st.aqi <= 50 ? 'badge-good' : st.aqi <= 100 ? 'badge-moderate' : 'badge-unhealthy'
                    }`}>
                      {st.category}
                    </span>
                  </td>
                  <td className="p-3">{st.pm25} µg/m³</td>
                  <td className="p-3">{st.pm10} µg/m³</td>
                  <td className="p-3 text-slate-400">{st.source}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
