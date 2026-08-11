import React from 'react';
import { useLocation, Link, useNavigate } from 'react-router-dom';
import { RouteCard } from '../components/RouteCard';
import { InteractiveMap } from '../components/InteractiveMap';
import { Navigation, ArrowLeft, ShieldAlert, Sparkles } from 'lucide-react';

export const RouteAdvisory = () => {
  const loc = useLocation();
  const navigate = useNavigate();
  const routeAnalysis = loc.state?.routeAnalysis;

  if (!routeAnalysis) {
    return (
      <div className="max-w-md mx-auto py-16 text-center space-y-4">
        <ShieldAlert className="w-12 h-12 text-amber-400 mx-auto" />
        <h3 className="text-xl font-bold text-white">No Active Route Analysis</h3>
        <p className="text-xs text-slate-400">Please enter a travel origin and destination to calculate exposure.</p>
        <Link to="/travel" className="glass-button text-xs py-2 px-4 inline-flex">
          Go to Travel Planner
        </Link>
      </div>
    );
  }

  const { primary_route, alternative_route, recommendation_reason, health_advisory } = routeAnalysis;

  return (
    <div className="space-y-6 py-4">
      <div className="flex items-center justify-between">
        <div>
          <button onClick={() => navigate('/travel')} className="text-xs text-cyan-400 flex items-center gap-1 mb-1 hover:underline">
            <ArrowLeft className="w-3.5 h-3.5" /> Back to Planner
          </button>
          <h2 className="text-2xl font-bold text-white tracking-tight">Travel Route Pollution Advisory</h2>
        </div>
      </div>

      {/* Rationale Banner */}
      <div className="glass-panel p-5 border-l-4 border-l-emerald-500 flex items-start gap-4">
        <Sparkles className="w-6 h-6 text-emerald-400 shrink-0 mt-0.5" />
        <div className="space-y-1">
          <h4 className="text-sm font-bold text-white">Smart Eco-Route Recommendation</h4>
          <p className="text-xs text-slate-200">{recommendation_reason}</p>
          <p className="text-xs text-emerald-400 pt-1 font-medium">* {health_advisory}</p>
        </div>
      </div>

      {/* Route Cards Comparison */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <h3 className="text-xs uppercase font-bold text-slate-400 tracking-wider mb-2">Primary Route</h3>
          <RouteCard route={primary_route} />
        </div>
        {alternative_route && (
          <div>
            <h3 className="text-xs uppercase font-bold text-slate-400 tracking-wider mb-2">Lower-Pollution Alternative</h3>
            <RouteCard route={alternative_route} isAlternative={true} />
          </div>
        )}
      </div>

      {/* Interactive Polyline Map */}
      <InteractiveMap primaryRoute={primary_route} altRoute={alternative_route} />

    </div>
  );
};
