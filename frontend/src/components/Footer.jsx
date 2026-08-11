import React from 'react';
import { Wind, Heart, Shield, Cpu } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="border-t border-slate-800 bg-slate-950/60 mt-16 py-8 text-slate-400 text-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-4">
        
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-lg bg-cyan-500/20 flex items-center justify-center border border-cyan-500/30">
            <Wind className="w-3.5 h-3.5 text-cyan-400" />
          </div>
          <span className="font-semibold text-slate-200">AirSense Platform</span>
          <span className="text-slate-600">|</span>
          <span className="text-xs text-slate-500">AI Environmental Intelligence</span>
        </div>

        <div className="flex items-center gap-6 text-xs">
          <span className="flex items-center gap-1 text-slate-400">
            <Cpu className="w-3.5 h-3.5 text-purple-400" /> PyTorch LSTM Forecasting
          </span>
          <span className="flex items-center gap-1 text-slate-400">
            <Shield className="w-3.5 h-3.5 text-emerald-400" /> Non-Diagnostic Health Alerts
          </span>
        </div>

        <div className="text-xs text-slate-500">
          © {new Date().getFullYear()} AirSense Internship Project. All rights reserved.
        </div>

      </div>
    </footer>
  );
};
