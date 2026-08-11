import React from 'react';
import { HeartPulse, ShieldAlert, Info, Activity } from 'lucide-react';

export const HealthAdvisoryBadge = ({ advisory }) => {
  if (!advisory) return null;

  const { sensitivity_category, risk_level, badge_color, personalized_advice, general_advice, disclaimer } = advisory;

  return (
    <div className="glass-panel p-6 relative overflow-hidden border-l-4 border-l-cyan-500">
      <div className="flex items-start gap-4">
        <div className="w-12 h-12 rounded-2xl bg-cyan-500/15 border border-cyan-500/30 flex items-center justify-center shrink-0">
          <HeartPulse className="w-6 h-6 text-cyan-400" />
        </div>

        <div className="space-y-2">
          <div className="flex flex-wrap items-center gap-2">
            <h4 className="text-base font-bold text-white tracking-tight">Personalized Health Advisory</h4>
            <span className="text-xs px-2.5 py-0.5 rounded-full font-bold bg-cyan-500/20 text-cyan-300 border border-cyan-500/30">
              Profile: {sensitivity_category}
            </span>
            <span className="text-xs px-2.5 py-0.5 rounded-full font-bold bg-slate-900 text-slate-300 border border-slate-800">
              {risk_level}
            </span>
          </div>

          <p className="text-sm text-slate-200 leading-relaxed font-medium">
            "{personalized_advice}"
          </p>

          <p className="text-xs text-slate-400">
            {general_advice}
          </p>

          <p className="text-[10px] text-slate-500 italic pt-1">
            * {disclaimer}
          </p>
        </div>
      </div>
    </div>
  );
};
