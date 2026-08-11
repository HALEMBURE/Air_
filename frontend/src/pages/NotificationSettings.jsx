import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Bell, Send, CheckCircle2, AlertTriangle, ShieldCheck } from 'lucide-react';
import { useNotification } from '../context/NotificationContext';

export const NotificationSettings = () => {
  const { addToast } = useNotification();
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchNotifications = async () => {
    try {
      const res = await axios.get('/api/notifications');
      setNotifications(res.data || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNotifications();
  }, []);

  const handleTestNotification = async () => {
    try {
      const res = await axios.post('/api/notifications/test-trigger');
      addToast(res.data.notification.title, res.data.notification.message, 'info');
      fetchNotifications();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="max-w-3xl mx-auto py-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-white tracking-tight">Notifications & Push Alert System</h2>
          <p className="text-xs text-slate-400">Firebase Cloud Messaging architecture with local dev simulator logging.</p>
        </div>
        <button onClick={handleTestNotification} className="glass-button text-xs py-2 px-4">
          <Send className="w-3.5 h-3.5" /> Trigger Test Push Alert
        </button>
      </div>

      <div className="glass-panel p-6 space-y-4">
        <h3 className="text-base font-bold text-white">Recent Alert Events</h3>
        <div className="space-y-3">
          {notifications.length === 0 ? (
            <p className="text-xs text-slate-500 italic">No notification events recorded yet.</p>
          ) : (
            notifications.map(n => (
              <div key={n.id} className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 flex items-start gap-3">
                <Bell className="w-5 h-5 text-cyan-400 shrink-0 mt-0.5" />
                <div className="flex-1 space-y-1">
                  <div className="flex items-center justify-between">
                    <h5 className="text-xs font-bold text-white">{n.title}</h5>
                    <span className="text-[10px] text-slate-500">{new Date(n.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                  </div>
                  <p className="text-xs text-slate-300">{n.message}</p>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
