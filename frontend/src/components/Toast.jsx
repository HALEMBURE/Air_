import React from 'react';
import { Bell, X } from 'lucide-react';
import { useNotification } from '../context/NotificationContext';

export const ToastContainer = () => {
  const { toasts, removeToast } = useNotification();

  if (toasts.length === 0) return null;

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col gap-3 max-w-sm w-full">
      {toasts.map(toast => (
        <div key={toast.id} className="glass-panel p-4 border-l-4 border-l-cyan-400 flex items-start gap-3 shadow-2xl animate-fade-in">
          <Bell className="w-5 h-5 text-cyan-400 shrink-0 mt-0.5" />
          <div className="flex-1 space-y-1">
            <h5 className="text-xs font-bold text-white uppercase tracking-wider">{toast.title}</h5>
            <p className="text-xs text-slate-300 leading-snug">{toast.message}</p>
          </div>
          <button onClick={() => removeToast(toast.id)} className="text-slate-500 hover:text-white">
            <X className="w-4 h-4" />
          </button>
        </div>
      ))}
    </div>
  );
};
