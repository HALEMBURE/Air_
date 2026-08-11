import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { Navigation, MapPin, Clock, ArrowRight, ShieldAlert } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useNotification } from '../context/NotificationContext';

export const TravelPlanner = () => {
  const { user } = useAuth();
  const { addToast } = useNotification();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    source_name: 'Anand Vihar (Central)',
    source_lat: 28.6469,
    source_lng: 77.3160,
    dest_name: 'Connaught Place',
    dest_lat: 28.6315,
    dest_lng: 77.2167,
    travel_time: new Date().toISOString().slice(0, 16)
  });
  const [loading, setLoading] = useState(false);

  const presets = [
    { label: 'Delhi: Anand Vihar → Connaught Place', sName: 'Anand Vihar', sLat: 28.6469, sLng: 77.3160, dName: 'Connaught Place', dLat: 28.6315, dLng: 77.2167 },
    { label: 'Mumbai: Bandra West → Nariman Point', sName: 'Bandra West', sLat: 19.0596, sLng: 72.8295, dName: 'Nariman Point', dLat: 18.9256, dLng: 72.8242 },
    { label: 'Chennai: T Nagar → Guindy', sName: 'T Nagar', sLat: 13.0418, sLng: 80.2341, dName: 'Guindy', dLat: 13.0067, dLng: 80.2020 }
  ];

  const handleSelectPreset = (p) => {
    setFormData(prev => ({
      ...prev,
      source_name: p.sName,
      source_lat: p.sLat,
      source_lng: p.sLng,
      dest_name: p.dName,
      dest_lat: p.dLat,
      dest_lng: p.dLng
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!user) {
      addToast('Authentication Required', 'Please sign in to analyze travel routes.', 'warning');
      navigate('/login');
      return;
    }

    setLoading(true);
    try {
      const res = await axios.post('/api/travel/analyze', formData);
      navigate('/route-advisory', { state: { routeAnalysis: res.data } });
    } catch (err) {
      console.error(err);
      addToast('Route Analysis Error', 'Failed to calculate route pollution exposure.', 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto py-6 space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-white tracking-tight">Smart Travel Route Planner</h2>
        <p className="text-xs text-slate-400">Enter your origin and destination to calculate cumulative AQI exposure and find lower-pollution eco-routes.</p>
      </div>

      {/* Quick Presets */}
      <div className="glass-panel p-4 space-y-2">
        <span className="text-xs font-semibold text-slate-300 block">Select Quick Demo Route:</span>
        <div className="flex flex-wrap gap-2">
          {presets.map((p, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => handleSelectPreset(p)}
              className="px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-xs text-cyan-300 hover:border-cyan-500/50 hover:bg-slate-800 transition-all"
            >
              {p.label}
            </button>
          ))}
        </div>
      </div>

      <div className="glass-panel p-8">
        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            
            {/* Source */}
            <div>
              <label className="text-xs font-semibold text-slate-300 block mb-1.5">Source Location Name</label>
              <div className="relative">
                <MapPin className="w-4 h-4 text-cyan-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  required
                  value={formData.source_name}
                  onChange={e => setFormData({ ...formData, source_name: e.target.value })}
                  className="glass-input glass-input-icon text-xs"
                />
              </div>
            </div>

            {/* Destination */}
            <div>
              <label className="text-xs font-semibold text-slate-300 block mb-1.5">Destination Name</label>
              <div className="relative">
                <Navigation className="w-4 h-4 text-emerald-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  required
                  value={formData.dest_name}
                  onChange={e => setFormData({ ...formData, dest_name: e.target.value })}
                  className="glass-input glass-input-icon text-xs"
                />
              </div>
            </div>

          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-xs">
            <div>
              <label className="text-slate-400 block mb-1">Source Lat</label>
              <input
                type="number"
                step="any"
                value={formData.source_lat}
                onChange={e => setFormData({ ...formData, source_lat: parseFloat(e.target.value) })}
                className="glass-input text-xs"
              />
            </div>
            <div>
              <label className="text-slate-400 block mb-1">Source Lng</label>
              <input
                type="number"
                step="any"
                value={formData.source_lng}
                onChange={e => setFormData({ ...formData, source_lng: parseFloat(e.target.value) })}
                className="glass-input text-xs"
              />
            </div>
            <div>
              <label className="text-slate-400 block mb-1">Dest Lat</label>
              <input
                type="number"
                step="any"
                value={formData.dest_lat}
                onChange={e => setFormData({ ...formData, dest_lat: parseFloat(e.target.value) })}
                className="glass-input text-xs"
              />
            </div>
            <div>
              <label className="text-slate-400 block mb-1">Dest Lng</label>
              <input
                type="number"
                step="any"
                value={formData.dest_lng}
                onChange={e => setFormData({ ...formData, dest_lng: parseFloat(e.target.value) })}
                className="glass-input text-xs"
              />
            </div>
          </div>

          <div>
            <label className="text-xs font-semibold text-slate-300 block mb-1.5">Planned Departure Time</label>
            <div className="relative">
              <Clock className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="datetime-local"
                required
                value={formData.travel_time}
                onChange={e => setFormData({ ...formData, travel_time: e.target.value })}
                className="glass-input glass-input-icon text-xs text-white"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="glass-button w-full justify-center py-3 text-xs"
          >
            {loading ? 'Analyzing Pollution Exposure...' : 'Analyze Pollution Exposure & Alternatives'} <ArrowRight className="w-4 h-4" />
          </button>
        </form>
      </div>
    </div>
  );
};
