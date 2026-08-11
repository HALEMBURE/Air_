import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useLocation } from '../context/LocationContext';
import { useAuth } from '../context/AuthContext';
import { AQICard } from '../components/AQICard';
import { AQITrendChart } from '../components/AQITrendChart';
import { InteractiveMap } from '../components/InteractiveMap';
import { HealthAdvisoryBadge } from '../components/HealthAdvisoryBadge';
import { Navigation, RefreshCw, AlertCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

export const Dashboard = () => {
  const { location } = useLocation();
  const { user } = useAuth();

  const [aqiData, setAqiData] = useState(null);
  const [weatherData, setWeatherData] = useState(null);
  const [forecasts, setForecasts] = useState([]);
  const [stations, setStations] = useState([]);
  const [advisory, setAdvisory] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchDashboardData = async () => {
    setLoading(true);
    setError(null);
    try {
      const [aqiRes, weatherRes, forecastRes, mapRes, healthRes] = await Promise.all([
        axios.get(`/api/aqi/current?lat=${location.lat}&lng=${location.lng}`),
        axios.get(`/api/aqi/weather?lat=${location.lat}&lng=${location.lng}`),
        axios.get(`/api/forecast?lat=${location.lat}&lng=${location.lng}&location_name=${encodeURIComponent(location.name)}`),
        axios.get('/api/aqi/map'),
        user ? axios.get(`/api/health/advisory?lat=${location.lat}&lng=${location.lng}`) : Promise.resolve(null)
      ]);

      setAqiData(aqiRes.data);
      setWeatherData(weatherRes.data);
      setForecasts(forecastRes.data.forecasts || []);
      setStations(mapRes.data || []);
      if (healthRes) setAdvisory(healthRes.data);
    } catch (err) {
      console.error('Failed to fetch dashboard data:', err);
      setError('Unable to load the latest air-quality data right now. Please retry in a moment.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, [location.lat, location.lng]);

  return (
    <div className="space-y-8 py-4">
      
      {/* Top Header & Actions */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-extrabold text-white tracking-tight font-heading">
            Environmental Intelligence Dashboard
          </h2>
          <p className="text-xs text-slate-400">Real-time localized metrics, AI 24-hour predictions & health alerts.</p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={fetchDashboardData}
            className="glass-button-secondary text-xs"
            disabled={loading}
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} /> Refresh Data
          </button>
          <Link to="/travel" className="glass-button text-xs py-2 px-4">
            <Navigation className="w-3.5 h-3.5" /> Travel Route Planner
          </Link>
        </div>
      </div>

      {/* Main AQI & Health Advisory Stack */}
      {error && (
        <div className="rounded-2xl border border-rose-500/30 bg-rose-500/10 px-4 py-3 text-sm text-rose-200">
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          {loading ? (
            <div className="glass-panel p-6 space-y-4 animate-pulse">
              <div className="h-24 rounded-2xl bg-slate-800/80" />
              <div className="h-4 w-2/3 rounded bg-slate-800/80" />
              <div className="h-4 w-1/2 rounded bg-slate-800/80" />
            </div>
          ) : (
            <AQICard aqiData={aqiData} weatherData={weatherData} />
          )}
        </div>
        <div className="lg:col-span-1">
          {loading ? (
            <div className="glass-panel p-6 h-40 animate-pulse" />
          ) : (
            <HealthAdvisoryBadge advisory={advisory} />
          )}
        </div>
      </div>

      {/* 24-Hour PyTorch LSTM AQI Trend Chart */}
      <AQITrendChart forecasts={forecasts} modelName="PyTorch LSTM Neural Network" />

      {/* Interactive Pollution Map */}
      <InteractiveMap stations={stations} userLocation={location} />

    </div>
  );
};
