import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNotification } from '../context/NotificationContext';
import { User, HeartPulse, Bell, ShieldCheck, Save } from 'lucide-react';

export const HealthProfile = () => {
  const { user, updateUserProfile } = useAuth();
  const { addToast } = useNotification();

  const [name, setName] = useState(user?.name || '');
  const [sensitivity, setSensitivity] = useState(user?.health_profile?.sensitivity_category || 'General');
  const [threshold, setThreshold] = useState(user?.health_profile?.alert_threshold || 100);
  const [enabled, setEnabled] = useState(user?.health_profile?.notification_enabled ?? true);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await updateUserProfile({
        name,
        sensitivity_category: sensitivity,
        alert_threshold: parseInt(threshold),
        notification_enabled: enabled
      });
      addToast('Profile Saved', 'Health sensitivity settings updated successfully.', 'success');
    } catch (err) {
      console.error(err);
      addToast('Update Failed', 'Could not save profile changes.', 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto py-6 space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-white tracking-tight">Health Profile & Sensitivity Settings</h2>
        <p className="text-xs text-slate-400">Configure your personal health category to customize health alerts and exposure thresholds.</p>
      </div>

      <div className="glass-panel p-8">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="text-xs font-semibold text-slate-300 block mb-1.5">User Display Name</label>
            <input
              type="text"
              value={name}
              onChange={e => setName(e.target.value)}
              className="glass-input text-xs"
            />
          </div>

          <div>
            <label className="text-xs font-semibold text-slate-300 block mb-1.5">Health Sensitivity Category</label>
            <select
              value={sensitivity}
              onChange={e => setSensitivity(e.target.value)}
              className="glass-input text-xs bg-slate-900 text-slate-200"
            >
              <option value="General">General Public (Standard Thresholds)</option>
              <option value="Asthmatic">Asthmatic / Respiratory Sensitive</option>
              <option value="Elderly">Elderly Senior Citizen</option>
              <option value="Children">Children / Youth</option>
            </select>
            <p className="text-[11px] text-slate-500 mt-1">
              Select your group to customize non-diagnostic health advisories.
            </p>
          </div>

          <div>
            <label className="text-xs font-semibold text-slate-300 block mb-1.5">Custom AQI Alert Threshold: <strong className="text-cyan-400">{threshold} AQI</strong></label>
            <input
              type="range"
              min="50"
              max="250"
              step="5"
              value={threshold}
              onChange={e => setThreshold(e.target.value)}
              className="w-full accent-cyan-500"
            />
            <div className="flex justify-between text-[10px] text-slate-500 mt-1">
              <span>50 (Very Sensitive)</span>
              <span>100 (Standard)</span>
              <span>250 (Severe Only)</span>
            </div>
          </div>

          <div className="flex items-center gap-3 pt-2">
            <input
              type="checkbox"
              id="notif_toggle"
              checked={enabled}
              onChange={e => setEnabled(e.target.checked)}
              className="w-4 h-4 accent-cyan-500 rounded"
            />
            <label htmlFor="notif_toggle" className="text-xs text-slate-300 font-medium">
              Enable Push & Travel Route Breach Notifications
            </label>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="glass-button w-full justify-center py-3 text-xs"
          >
            <Save className="w-4 h-4" /> {loading ? 'Saving Profile...' : 'Save Health Profile'}
          </button>
        </form>
      </div>
    </div>
  );
};
