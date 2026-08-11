import React from 'react';
import { Link } from 'react-router-dom';
import { Wind, MapPin, Activity, Navigation, Shield, Cpu, ArrowRight, Zap } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export const Home = () => {
  const { user } = useAuth();
  const primaryTarget = user ? '/dashboard' : '/register';

  return (
    <div className="space-y-20 py-8">
      
      {/* Hero Section */}
      <section className="relative text-center max-w-4xl mx-auto space-y-6 pt-10">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-xs font-semibold">
          <Zap className="w-3.5 h-3.5" /> Next-Gen Environmental Intelligence Platform
        </div>

        <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-white leading-tight font-heading">
          Predictive Air Quality & <br />
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500">
            Smart Route Planning
          </span>
        </h1>

        <p className="text-slate-300 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
          AI-powered localized environmental forecasting, deep-learning 24-hour AQI predictions, personalized health alerts, and low-pollution travel route advisories.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
          <Link to={primaryTarget} className="glass-button text-sm py-3 px-6 shadow-cyan-500/25">
            {user ? 'Open Dashboard' : 'Launch Dashboard'} <ArrowRight className="w-4 h-4" />
          </Link>
          <Link to="/about" className="glass-button-secondary text-sm py-3 px-6">
            Explore Architecture
          </Link>
        </div>
      </section>

      {/* Core Features Grid */}
      <section className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-6">
        
        <div className="glass-panel p-6 space-y-4">
          <div className="w-12 h-12 rounded-2xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
            <Cpu className="w-6 h-6" />
          </div>
          <h3 className="text-xl font-bold text-white">LSTM AI Forecasting</h3>
          <p className="text-slate-400 text-sm leading-relaxed">
            Deep PyTorch LSTM time-series neural network accurately predicts localized AQI values for 1 to 24 hours ahead.
          </p>
        </div>

        <div className="glass-panel p-6 space-y-4">
          <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
            <Navigation className="w-6 h-6" />
          </div>
          <h3 className="text-xl font-bold text-white">Smart Eco-Routing</h3>
          <p className="text-slate-400 text-sm leading-relaxed">
            Calculates cumulative pollution exposure along travel paths and recommends lower-pollution alternative routes.
          </p>
        </div>

        <div className="glass-panel p-6 space-y-4">
          <div className="w-12 h-12 rounded-2xl bg-purple-500/10 border border-purple-500/30 flex items-center justify-center text-purple-400">
            <Shield className="w-6 h-6" />
          </div>
          <h3 className="text-xl font-bold text-white">Personalized Health Advisories</h3>
          <p className="text-slate-400 text-sm leading-relaxed">
            Custom health sensitivity profiles (Asthmatic, Elderly, Children) deliver proactive, actionable safety guidance.
          </p>
        </div>

      </section>

      {/* Tech Stack Banner */}
      <section className="glass-panel max-w-5xl mx-auto p-8 text-center space-y-6">
        <h2 className="text-2xl font-bold text-white tracking-tight">Full-Stack Technology Stack</h2>
        <div className="flex flex-wrap items-center justify-center gap-3 text-xs font-semibold">
          <span className="px-3.5 py-1.5 rounded-full bg-slate-900 border border-slate-800 text-cyan-300">FastAPI</span>
          <span className="px-3.5 py-1.5 rounded-full bg-slate-900 border border-slate-800 text-purple-300">PyTorch LSTM</span>
          <span className="px-3.5 py-1.5 rounded-full bg-slate-900 border border-slate-800 text-blue-300">React + Vite</span>
          <span className="px-3.5 py-1.5 rounded-full bg-slate-900 border border-slate-800 text-emerald-300">Leaflet Maps</span>
          <span className="px-3.5 py-1.5 rounded-full bg-slate-900 border border-slate-800 text-amber-300">Recharts</span>
          <span className="px-3.5 py-1.5 rounded-full bg-slate-900 border border-slate-800 text-rose-300">SQLAlchemy ORM</span>
          <span className="px-3.5 py-1.5 rounded-full bg-slate-900 border border-slate-800 text-slate-300">PWA Support</span>
        </div>
      </section>

    </div>
  );
};
