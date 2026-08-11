import React from 'react';
import { Cpu, ShieldCheck, Database, Layers, GitBranch, Terminal } from 'lucide-react';

export const ProjectAbout = () => {
  return (
    <div className="max-w-4xl mx-auto py-6 space-y-8">
      <div>
        <h2 className="text-3xl font-extrabold text-white tracking-tight font-heading">
          System Overview & Architecture
        </h2>
        <p className="text-sm text-slate-400 mt-1">
          AI-Based Environmental Pollution Forecasting System for Personalized Health Alerts and Smart Route Planning.
        </p>
      </div>

      <div className="glass-panel p-6 space-y-4">
        <h3 className="text-xl font-bold text-white flex items-center gap-2">
          <Cpu className="w-5 h-5 text-cyan-400" /> PyTorch LSTM Forecasting Engine
        </h3>
        <p className="text-xs text-slate-300 leading-relaxed">
          The core forecasting service uses a deep 2-layer Recurrent Neural Network (LSTM) implemented in PyTorch. It processes 24-step historical time-series sequences of ambient air pollutants (PM2.5, PM10, NO2, O3, CO) along with meteorological features (Temperature, Humidity, Wind Speed) to project localized 1-to-24 hour ahead AQI values.
        </p>
      </div>

      <div className="glass-panel p-6 space-y-4">
        <h3 className="text-xl font-bold text-white flex items-center gap-2">
          <Layers className="w-5 h-5 text-emerald-400" /> IDW Spatial Interpolation & Smart Eco-Routing
        </h3>
        <p className="text-xs text-slate-300 leading-relaxed">
          The system uses Inverse Distance Weighting (IDW) to estimate environmental pollution at arbitrary geographic coordinates between fixed monitoring stations. When users plan travel routes, the routing engine calculates cumulative exposure and generates lower-pollution alternative detour routes.
        </p>
      </div>

      <div className="glass-panel p-6 space-y-4">
        <h3 className="text-xl font-bold text-white flex items-center gap-2">
          <Database className="w-5 h-5 text-purple-400" /> Database & Provider Fallback Architecture
        </h3>
        <p className="text-xs text-slate-300 leading-relaxed">
          Built on FastAPI and SQLAlchemy ORM with a zero-configuration SQLite/PostgreSQL layer. Features automatic fallback demo providers (DemoAQIProvider, DemoWeatherProvider, DemoRoutingProvider, FCM Simulator) so the platform is 100% runnable out of the box without requiring external API keys.
        </p>
      </div>
    </div>
  );
};
