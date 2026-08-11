import React from 'react';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid, ReferenceLine } from 'recharts';
import { Cpu, TrendingUp } from 'lucide-react';

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    const data = payload[0].payload;
    return (
      <div className="bg-slate-900 border border-slate-700 p-3 rounded-xl shadow-xl text-xs space-y-1">
        <p className="font-bold text-cyan-400">{label}</p>
        <p className="text-white font-semibold">Predicted AQI: <span className="text-cyan-300">{data.predicted_aqi}</span></p>
        <p className="text-slate-400">Category: <span className="font-medium text-slate-200">{data.category}</span></p>
        <p className="text-slate-400">Predicted PM2.5: {data.predicted_pm25} µg/m³</p>
        <p className="text-slate-400">Model Confidence: {(data.confidence_score * 100).toFixed(0)}%</p>
      </div>
    );
  }
  return null;
};

export const AQITrendChart = ({ forecasts, modelName }) => {
  if (!forecasts || forecasts.length === 0) return null;

  const chartData = forecasts.map(item => ({
    time: new Date(item.forecast_time).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    predicted_aqi: item.predicted_aqi,
    predicted_pm25: item.predicted_pm25,
    category: item.category,
    confidence_score: item.confidence_score
  }));

  return (
    <div className="glass-panel p-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6">
        <div>
          <div className="flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-cyan-400" />
            <h3 className="text-lg font-bold text-white tracking-tight">24-Hour Predictive AQI Forecast</h3>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Engineered using <span className="text-purple-400 font-semibold">{modelName || 'PyTorch LSTM Neural Network'}</span>
          </p>
        </div>
        <div className="flex items-center gap-2 text-xs text-slate-400">
          <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 animate-pulse"></span>
          <span>Live 1–24h Ahead Horizon</span>
        </div>
      </div>

      <div className="h-72 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="colorAqi" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.4} />
                <stop offset="95%" stopColor="#06b6d4" stopOpacity={0.0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" />
            <XAxis dataKey="time" stroke="#64748b" tick={{ fontSize: 11 }} />
            <YAxis stroke="#64748b" tick={{ fontSize: 11 }} domain={[0, 'auto']} />
            <Tooltip content={<CustomTooltip />} />
            <ReferenceLine y={100} stroke="#f59e0b" strokeDasharray="3 3" label={{ value: "Alert Threshold (100)", fill: "#f59e0b", fontSize: 10, position: "top" }} />
            <Area type="monotone" dataKey="predicted_aqi" stroke="#06b6d4" strokeWidth={3} fillOpacity={1} fill="url(#colorAqi)" />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      <div className="mt-4 flex items-center justify-between text-xs text-slate-400 pt-3 border-t border-slate-800">
        <span>Min Predicted AQI: <strong className="text-emerald-400">{Math.min(...forecasts.map(f => f.predicted_aqi))}</strong></span>
        <span>Max Predicted AQI: <strong className="text-rose-400">{Math.max(...forecasts.map(f => f.predicted_aqi))}</strong></span>
        <span>Avg Predicted AQI: <strong className="text-cyan-400">{Math.round(forecasts.reduce((a, b) => a + b.predicted_aqi, 0) / forecasts.length)}</strong></span>
      </div>
    </div>
  );
};
